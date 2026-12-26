"""Paints with FLUX.2 klein, plus four habits that make Stable Diffusion's tools good.

Built on mflux (https://github.com/filipstrand/mflux, MIT), which has none of these for klein:

- masked painting: the page outside the mask is put back after every step, so the new part is
  painted to fit what surrounds it (idea: Stable Diffusion inpainting);
- zoomed repair: a small spot is cut out, painted at full size and shrunk back, so a hand gets as
  much detail as a whole page (idea: "Only masked" in the Stable Diffusion web UI);
- places: each character gets a prompt of their own, used only in their part of the page while the
  layout forms (idea: MultiDiffusion / Latent Couple);
- redraw: start from a small sketch instead of from noise (idea: "Hires. fix").

Written from those ideas; no Stable Diffusion code or model is used.
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from itertools import pairwise

import mlx.core as mx
import numpy as np
from mflux.models.common.config.model_config import ModelConfig
from mflux.models.common.schedulers.flow_match_euler_discrete_scheduler import (
    FlowMatchEulerDiscreteScheduler,
)
from mflux.models.common.vae.vae_util import VAEUtil
from mflux.models.flux2.latent_creator.flux2_latent_creator import Flux2LatentCreator
from mflux.models.flux2.variants import Flux2KleinEdit
from mflux.models.flux2.variants.edit.flux2_klein_edit_helpers import _Flux2KleinEditHelpers
from mflux.utils.image_util import ImageUtil
from PIL import Image, ImageFilter

TOKEN = 16  # one latent token covers 16 x 16 pixels
TOKEN_LIMIT = 512  # klein reads this much of a prompt and silently drops the rest
WORK_AREA = 1024 * 1024  # the picture size klein paints best

Box = tuple[float, float, float, float]  # left, top, right, bottom, each from 0 to 1


@dataclass(frozen=True)
class Place:
    """What to paint in one part of the page."""

    box: Box
    prompt: str


class Painter:
    def __init__(self, model: Flux2KleinEdit):
        self.model = model

    @classmethod
    def load(cls, **options) -> Painter:
        options.setdefault('model_config', ModelConfig.flux2_klein_4b())
        return cls(Flux2KleinEdit(**options))

    def count_tokens(self, prompt: str) -> int:
        """Counts every token of a prompt, including those past the limit."""
        tokens = self.model.tokenizers['qwen3'].tokenize(prompt=prompt, max_length=8 * TOKEN_LIMIT)
        return int(tokens.attention_mask.sum())

    def paint(
        self,
        prompt: str,
        *,
        seed: int,
        size: tuple[int, int] = (1024, 1024),
        steps: int = 4,
        references: list[Image.Image] | None = None,
        places: list[Place] | None = None,
        place_steps: int = 2,
        place_weight: float = 0.7,
        start: Image.Image | None = None,
        strength: float = 1.0,
        mask: Image.Image | None = None,
    ) -> Image.Image:
        """Paints one picture.

        `start` is a picture to begin from: `strength` 1 repaints it completely, lower keeps more.
        With `mask` only its white area changes. `places` steer the first `place_steps` steps, each
        costing one extra pass per place; the later steps paint the page as a whole.
        """
        if mask is not None and start is None:
            raise ValueError('A mask needs a start picture to keep.')
        if not 0 < strength <= 1:
            raise ValueError('Strength goes from just above 0 to 1.')
        if strength < 1 and start is None:
            raise ValueError('A strength below 1 needs a start picture.')
        width, height = size
        if width % TOKEN or height % TOKEN:
            raise ValueError(f'Width and height must be multiples of {TOKEN}.')
        rows, columns = height // TOKEN, width // TOKEN

        page_text = self._read(prompt)
        place_texts = [
            (_box_weights(p.box, rows, columns), self._read(p.prompt)) for p in places or []
        ]
        reference = self._references(references)

        noise, ids, _, _ = Flux2LatentCreator.prepare_packed_latents(
            seed=seed, height=height, width=width, batch_size=1
        )
        sigmas = schedule(steps, rows * columns, strength)
        clean = None if start is None else self._encode(_fit(start, size))
        latents = noise if clean is None else _noised(clean, noise, sigmas[0])
        free = None if mask is None else _token_mask(_fit(mask.convert('L'), size))

        for step, (now, then) in enumerate(pairwise(sigmas)):
            direction = self._direction(latents, ids, page_text, now, reference)
            if place_texts and step < place_steps:
                direction = blend(
                    direction,
                    [(w, self._direction(latents, ids, t, now, reference)) for w, t in place_texts],
                    place_weight,
                )
            latents = latents + (then - now) * direction
            if free is not None:
                latents = free * latents + (1 - free) * _noised(clean, noise, then)
            latents = latents.astype(noise.dtype)
            mx.eval(latents)

        packed = latents.reshape(1, rows, columns, -1).transpose(0, 3, 1, 2)
        return ImageUtil.to_pil(self.model.vae.decode_packed_latents(packed))

    def repair(
        self,
        page: Image.Image,
        mask: Image.Image,
        prompt: str,
        *,
        seed: int,
        references: list[Image.Image] | None = None,
        steps: int = 4,
        strength: float = 1.0,
        margin: float = 0.5,
        feather: int = 12,
    ) -> Image.Image:
        """Repaints the white area of `mask` zoomed in, and leaves every other pixel as it was.

        `margin` is how much of the page around the spot the painter sees, as a share of the spot's
        longest side. The cut-out goes in as image 1, before `references`.
        """
        page = page.convert('RGB')
        mask = _fit(mask.convert('L'), page.size)
        soft = _feathered(mask, feather)
        box = zoom_box(mask, margin, feather)
        cutout = page.crop(box)
        size = work_size(cutout.size)
        large = cutout.resize(size, Image.LANCZOS)
        painted = self.paint(
            prompt,
            seed=seed,
            size=size,
            steps=steps,
            references=[large, *(references or [])],
            start=large,
            strength=strength,
            mask=soft.crop(box),
        )
        result = page.copy()
        result.paste(painted.resize(cutout.size, Image.LANCZOS), box[:2], soft.crop(box))
        return result

    def _read(self, prompt: str) -> tuple[mx.array, mx.array]:
        count = self.count_tokens(prompt)
        if count > TOKEN_LIMIT:
            raise ValueError(
                f'The prompt is {count} tokens and klein reads {TOKEN_LIMIT}: shorten it.'
            )
        text = _Flux2KleinEditHelpers.encode_text(
            prompt, tokenizer=self.model.tokenizers['qwen3'], text_encoder=self.model.text_encoder
        )
        mx.eval(*text)
        return text

    def _references(self, pictures: list[Image.Image] | None) -> tuple[mx.array, mx.array] | None:
        if not pictures:
            return None
        reference = _Flux2KleinEditHelpers.prepare_reference_image_conditioning(
            vae=self.model.vae, tiling_config=None, image_paths=pictures
        )
        mx.eval(*reference)
        return reference

    def _encode(self, picture: Image.Image) -> mx.array:
        vae = self.model.vae
        encoded = VAEUtil.encode(vae=vae, image=ImageUtil.to_array(picture), tiling_config=None)
        encoded = Flux2LatentCreator.patchify_latents(
            _Flux2KleinEditHelpers.ensure_4d_latents(encoded)
        )
        encoded = _Flux2KleinEditHelpers.bn_normalize_vae_encoded_latents(encoded, vae=vae)
        return Flux2LatentCreator.pack_latents(encoded)

    def _direction(self, latents, ids, text, sigma: float, reference) -> mx.array:
        """Asks the model which way leads from noise to the picture."""
        words, word_ids = text
        seen, seen_ids = latents, ids
        if reference is not None:
            seen = mx.concatenate([latents, reference[0].astype(latents.dtype)], axis=1)
            seen_ids = mx.concatenate([ids, reference[1]], axis=1)
        direction = self.model.transformer(
            hidden_states=seen,
            encoder_hidden_states=words,
            timestep=mx.array(sigma * 1000, dtype=mx.float32),
            img_ids=seen_ids,
            txt_ids=word_ids,
            guidance=None,
        )
        return direction[:, : latents.shape[1]]


def schedule(steps: int, tokens: int, strength: float) -> list[float]:
    """Klein's own noise levels, begun at `strength` instead of at pure noise."""
    if strength == 1:
        _, sigmas = FlowMatchEulerDiscreteScheduler.get_timesteps_and_sigmas(tokens, steps)
        return sigmas.tolist()
    # Undo klein's shift on the first level, space the rest evenly, then shift them all again.
    shift = math.exp(FlowMatchEulerDiscreteScheduler._compute_empirical_mu(tokens, steps))
    first = strength / (strength + shift * (1 - strength))
    evenly = [first * (1 - i / steps) for i in range(steps)]
    return [shift * t / (shift * t + 1 - t) for t in evenly] + [0.0]


def blend(page: mx.array, places: list[tuple[mx.array, mx.array]], weight: float) -> mx.array:
    """Mixes each place's direction into the page's, sharing evenly where places overlap."""
    cover = sum(area for area, _ in places)
    mixed = sum(area * direction for area, direction in places) / mx.maximum(cover, 1)
    share = weight * mx.minimum(cover, 1)
    return (1 - share) * page + weight * mixed


def zoom_box(
    mask: Image.Image, margin: float, feather: int = 0, smallest: int = 256
) -> tuple[int, int, int, int]:
    """The part of the page to zoom in on: the spot, some surroundings, and at least `smallest`."""
    spot = mask.getbbox()
    if spot is None:
        raise ValueError('The mask is empty: paint the spot to repair in white.')
    # At least the whole soft edge, which grows and then blurs by `feather`.
    extra = max(2 * feather, margin * max(spot[2] - spot[0], spot[3] - spot[1]))

    def side(low: int, high: int, limit: int) -> tuple[int, int]:
        length = min(limit, max(smallest, round(high - low + 2 * extra)))
        begin = min(max(0, (low + high - length) // 2), limit - length)
        return begin, begin + length

    left, right = side(spot[0], spot[2], mask.width)
    top, bottom = side(spot[1], spot[3], mask.height)
    return left, top, right, bottom


def work_size(size: tuple[int, int]) -> tuple[int, int]:
    """The same shape at the size klein paints best."""
    scale = math.sqrt(WORK_AREA / (size[0] * size[1]))
    width, height = (max(TOKEN, round(side * scale / TOKEN) * TOKEN) for side in size)
    return width, height


def _noised(clean: mx.array, noise: mx.array, sigma: float) -> mx.array:
    return (1 - sigma) * clean + sigma * noise


def _fit(picture: Image.Image, size: tuple[int, int]) -> Image.Image:
    return picture if picture.size == size else picture.resize(size, Image.LANCZOS)


def _feathered(mask: Image.Image, feather: int) -> Image.Image:
    """Softens the edge outward, so the whole marked spot is still fully repainted."""
    if feather <= 0:
        return mask
    grown = mask.filter(ImageFilter.MaxFilter(2 * feather + 1))
    # A box blur reaches exactly `feather` pixels, so the marked spot stays white.
    return grown.filter(ImageFilter.BoxBlur(feather))


def _token_mask(mask: Image.Image) -> mx.array:
    """1 for every token the mask touches, so no old paint is left under the soft edge."""
    pixels = np.asarray(mask)
    rows, columns = pixels.shape[0] // TOKEN, pixels.shape[1] // TOKEN
    touched = pixels.reshape(rows, TOKEN, columns, TOKEN).max(axis=(1, 3)) > 0
    return mx.array(touched.reshape(1, -1, 1).astype(np.float32))


def _box_weights(box: Box, rows: int, columns: int) -> mx.array:
    left, top, right, bottom = box
    if not (0 <= left < right <= 1 and 0 <= top < bottom <= 1):
        raise ValueError(f'A place goes from 0 to 1, left to right and top to bottom, not {box}.')
    down = (np.arange(rows) + 0.5) / rows
    across = (np.arange(columns) + 0.5) / columns
    inside = np.outer((down >= top) & (down < bottom), (across >= left) & (across < right))
    if not inside.any():
        raise ValueError(f'The place {box} is too small to paint.')
    return mx.array(inside.reshape(1, -1, 1).astype(np.float32))
