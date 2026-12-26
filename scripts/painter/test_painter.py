"""Checks the painter without the model's files: a stand-in model that knows the perfect answer.

python -m unittest test_painter
"""

import unittest

import mlx.core as mx
import numpy as np
from page_prompt import build, positive, read_recipe, style_lines
from painter import Painter, fill, schedule, work_size, zoom_box
from PIL import Image

RED, GREEN, BLUE = (255, 0, 0), (0, 255, 0), (0, 0, 255)


class Tokens:
    def __init__(self, count):
        self.input_ids = mx.zeros((1, count), dtype=mx.int32)
        self.attention_mask = mx.ones((1, count), dtype=mx.int32)


class WordTokenizer:
    def tokenize(self, prompt, max_length=None):
        return Tokens(min(len(prompt.split()), max_length))


class ColorVae:
    """Shows each latent token as a 16 x 16 square of its color."""

    def decode_packed_latents(self, packed):
        return mx.repeat(mx.repeat(packed[:, :3], 16, axis=2), 16, axis=3)


class PerfectModel:
    """Always points straight at the color its prompt asks for."""

    def __init__(self):
        self.tokenizers = {'qwen3': WordTokenizer()}
        self.vae = ColorVae()

    def transformer(
        self, hidden_states, encoder_hidden_states, timestep, img_ids, txt_ids, guidance
    ):
        sigma = timestep / 1000
        return (hidden_states - encoder_hidden_states) / sigma


class ColorPainter(Painter):
    """Reads a prompt as a color. The noise has as many channels as the stand-in stores."""

    def _read(self, prompt):
        color = np.array({'red': RED, 'green': GREEN, 'blue': BLUE}[prompt]) / 127.5 - 1
        return mx.array(color.astype(np.float32)).reshape(1, 1, 3), None

    def _encode(self, picture):
        pixels = np.asarray(picture.convert('RGB'))[8::16, 8::16] / 127.5 - 1
        return mx.array(pixels.reshape(1, -1, 3).astype(np.float32))

    def _references(self, pictures):
        if not pictures:
            return None
        self.shown = pictures
        count = sum(p.width * p.height // 256 for p in pictures)
        return mx.zeros((1, count, 3)), mx.zeros((1, count, 4), dtype=mx.int32)


def color_painter():
    return ColorPainter(PerfectModel())


def noise(seed, height, width, batch_size):
    rows, columns = height // 16, width // 16
    latents = mx.random.normal((1, rows * columns, 3), key=mx.random.key(seed))
    return latents, mx.zeros((1, rows * columns, 4), dtype=mx.int32), rows, columns


class PainterTest(unittest.TestCase):
    def setUp(self):
        import painter

        original = painter.Flux2LatentCreator.prepare_packed_latents
        painter.Flux2LatentCreator.prepare_packed_latents = staticmethod(noise)
        self.addCleanup(
            setattr, painter.Flux2LatentCreator, 'prepare_packed_latents', staticmethod(original)
        )

    def assert_color(self, picture, at, color):
        self.assertLess(np.abs(np.subtract(picture.getpixel(at), color)).max(), 4, f'{at}')

    def test_paints_the_prompt(self):
        picture = color_painter().paint('red', seed=1, size=(64, 32))
        self.assertEqual(picture.size, (64, 32))
        self.assert_color(picture, (30, 20), RED)

    def test_changes_only_the_masked_part(self):
        mask = Image.new('L', (64, 64))
        mask.paste(255, (0, 0, 32, 64))
        picture = color_painter().paint(
            'red', seed=1, size=(64, 64), start=Image.new('RGB', (64, 64), BLUE), mask=mask
        )
        self.assert_color(picture, (8, 40), RED)
        self.assert_color(picture, (40, 40), BLUE)

    def test_repair_zooms_in_and_leaves_the_rest_untouched(self):
        pixels = np.random.default_rng(0).integers(0, 255, (800, 1200, 3), dtype=np.uint8)
        page = Image.fromarray(pixels)
        mask = Image.new('L', page.size)
        mask.paste(255, (1100, 700, 1160, 760))
        painter = color_painter()
        fixed = painter.repair(page, mask, 'green', seed=1, references=[Image.new('RGB', (64, 64))])
        self.assert_color(fixed, (1130, 730), GREEN)
        self.assert_color(fixed, (1100, 700), GREEN)
        changed = np.argwhere((np.asarray(fixed) != pixels).any(axis=2))
        # The soft edge reaches 24 pixels (twice the feather) past the marked spot.
        self.assertEqual(changed.min(axis=0).tolist(), [676, 1076])
        self.assertEqual(changed.max(axis=0).tolist(), [783, 1183])
        self.assertEqual(painter.shown[0].size, (1024, 1024))
        self.assertEqual(len(painter.shown), 2)

    def test_repair_hides_the_old_mistake_from_the_painter(self):
        page = Image.new('RGB', (512, 512), BLUE)
        page.paste(RED, (200, 200, 260, 260))
        mask = Image.new('L', page.size)
        mask.paste(255, (200, 200, 260, 260))
        painter = color_painter()
        painter.repair(page, mask, 'green', seed=1)
        self.assertEqual(np.asarray(painter.shown[0])[..., 0].max(), 0)

    def test_refuses_what_it_cannot_paint(self):
        painter = color_painter()
        with self.assertRaises(ValueError):
            painter.paint('red', seed=1, size=(60, 64))
        with self.assertRaises(ValueError):
            painter.paint('red', seed=1, strength=0.5)
        with self.assertRaises(ValueError):
            painter.repair(Image.new('RGB', (64, 64)), Image.new('L', (64, 64)), 'red', seed=1)

    def test_refuses_a_prompt_that_would_be_cut(self):
        with self.assertRaisesRegex(ValueError, '600 tokens'):
            Painter(PerfectModel())._read('word ' * 600)


class HelpersTest(unittest.TestCase):
    def test_schedule_starts_at_the_strength_and_ends_clean(self):
        full = schedule(4, 4096, 1)
        self.assertEqual((len(full), full[0], full[-1]), (5, 1, 0))
        part = schedule(4, 4096, 0.6)
        self.assertAlmostEqual(part[0], 0.6)
        self.assertEqual(part, sorted(part, reverse=True))
        almost = schedule(4, 4096, 0.999999)
        for a, b in zip(almost, full):
            self.assertAlmostEqual(a, b, places=3)

    def test_fills_a_hole_from_its_surroundings(self):
        picture = Image.new('RGB', (96, 96), BLUE)
        picture.paste(GREEN, (48, 0, 96, 96))
        picture.paste(RED, (30, 30, 66, 66))
        hole = Image.new('L', picture.size)
        hole.paste(255, (30, 30, 66, 66))
        filled = np.asarray(fill(picture, hole)).astype(int)
        self.assertEqual(filled[..., 0].max(), 0)
        self.assertGreater(filled[48, 32, 2], filled[48, 63, 2])
        self.assertEqual(filled[5, 5].tolist(), list(BLUE))
        with self.assertRaisesRegex(ValueError, 'bigger margin'):
            fill(picture, Image.new('L', picture.size, 255))

    def test_zoom_box_stays_on_the_page(self):
        mask = Image.new('L', (1000, 600))
        mask.paste(255, (980, 10, 1000, 40))
        self.assertEqual(zoom_box(mask, 0.5), (744, 0, 1000, 256))
        self.assertEqual(work_size((256, 256)), (1024, 1024))


class PagePromptTest(unittest.TestCase):
    recipe = (
        "Children's picture-book illustration of [SCENE].\n"
        'Art style "Felt": stitched felt. No glossy shapes. Warm (never neon) wool.\n'
        'Mood: sleepy.\n'
        'Characters: tiny sailors\n'
        'Light: sunny\n'
        'Line: thick thread, never ink; soft edges\n'
        'Avoid: gore; text in the picture'
    )
    plan = {
        'scene': 'Leo waves at the moon',
        'cast': [
            {'who': 'one boy, Leo', 'look': 'red coat'},
            {'who': 'a fox'},
        ],
        'mustNot': ['extra moons'],
    }

    def test_keeps_only_what_to_paint(self):
        self.assertEqual(
            style_lines(self.recipe),
            [
                'Art style: stitched felt. Warm wool.',
                'Line: thick thread; soft edges',
                'Characters: tiny sailors',
                'Light: sunny',
            ],
        )
        self.assertEqual(
            positive('No fur. Not shiny. Colours rich but never neon; bright'),
            'Colours rich; bright',
        )

    def test_scene_comes_first_and_must_nots_stay_out(self):
        prompt = build(self.plan, self.recipe, lambda text: len(text.split()))
        self.assertTrue(
            prompt.text.startswith('Leo waves at the moon. One boy, Leo, red coat. A fox.')
        )
        self.assertNotIn('extra moons', prompt.text)
        self.assertIn('tiny sailors', prompt.text)

    def test_the_page_s_own_light_wins(self):
        prompt = build({**self.plan, 'light': 'moonlight'}, self.recipe, lambda text: 10)
        self.assertIn('Moonlight.', prompt.text)
        self.assertNotIn('sunny', prompt.text)

    def test_skips_empty_fields(self):
        prompt = build({'scene': 'A hill', 'mood': ''}, '', lambda text: 10)
        self.assertEqual(prompt.text, 'A hill.')

    def test_reads_a_style_by_number(self):
        self.assertIn('Art style: digital comic art', read_recipe(1))
        with self.assertRaisesRegex(ValueError, 'no recipe'):
            read_recipe(75)

    def test_says_which_style_lines_did_not_fit(self):
        prompt = build(self.plan, self.recipe, lambda text: 600 if 'thread' in text else 10)
        self.assertEqual(prompt.left_out, ['Line'])


if __name__ == '__main__':
    unittest.main()
