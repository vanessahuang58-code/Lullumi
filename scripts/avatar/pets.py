"""Cuts each companion's painting into layers the app can recolour.

Run `python3 scripts/avatar/pets.py` after changing a companion's cut-out in
assets/avatar/pets/cut/; never edit the generated files by hand. Needs Pillow
and NumPy.

For each companion it writes one sprite sheet, assets/avatar/pets/layers/<pet>-body.png,
the cut-out's size, frames stacked top to bottom:

  frame 0  the fur's shape in white, tinted to the picked fur colour in the app
  frame 1  the painting's light and shade, laid over the colour
  frame 2  the irises in white, tinted to the picked eye colour (pupils stay dark)
  frame 3  the eyes' shine, laid over the iris colour
  frame 4  eyelashes, in ink
  frame 5+ one white marking per entry of MARKINGS[pet], clipped to the fur

assets/avatar/pets/layers/<pet>-markings.png, a 64 × 64 swatch of each of its
markings in white, top to bottom; and src/avatar/pet-layers.json with each pet's natural fur colour and where
its eyes are.
"""

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
PETS = ROOT / 'assets/avatar/pets'
OUT = PETS / 'layers'

# Which pixels are fur: a hue range in degrees (or None for any hue), the
# lightness range, and the most saturation (for grey fur). Natural bits that
# stay as painted (cream bellies, pink ears, noses, scarves) fall outside.
FUR = {
    'fox': dict(hues=[(4, 44)], light=(0.3, 0.8), sat=(0.45, 1.0)),
    'wolf': dict(hues=[(230, 300)], light=(0.25, 0.9), sat=(0.06, 1.0)),
    'firefly': dict(hues=[(38, 62)], light=(0.45, 0.85), sat=(0.45, 1.0)),
    'bunny': dict(hues=[(330, 360), (0, 30)], light=(0.72, 0.97), sat=(0.0, 1.0)),
    'cat': dict(hues=[(250, 305)], light=(0.2, 0.75), sat=(0.15, 1.0)),
    'bear': dict(hues=[(12, 38)], light=(0.25, 0.72), sat=(0.25, 1.0)),
    'mouse': dict(hues=[(24, 44)], light=(0.4, 0.8), sat=(0.55, 1.0)),
    'panda': dict(hues=[(250, 360), (0, 10)], light=(0.08, 0.42), sat=(0.08, 1.0)),
    'hedgehog': dict(hues=[(8, 32)], light=(0.22, 0.58), sat=(0.25, 1.0)),
}

# Markings each friend can wear, by the pattern that draws them.
MARKINGS = {
    'fox': ['Patches', 'Freckles', 'Stripes'],
    'wolf': ['Patches', 'Stripes', 'Freckles'],
    'firefly': ['Stripes', 'Spots', 'Freckles'],
    'bunny': ['Patches', 'Freckles', 'Spots'],
    'cat': ['Tabby stripes', 'Patches', 'Spots'],
    'bear': ['Patches', 'Spots', 'Freckles'],
    'mouse': ['Spots', 'Patches', 'Stripes'],
    'panda': ['Patches', 'Spots', 'Freckles'],
    'hedgehog': ['Patches', 'Freckles', 'Spots'],
}

# Each eye as (centre x, centre y, half width, half height) in the part with the
# face, left to right. Barnaby's eyes are shut, so his only get lashes.
EYES = {
    'fox': [(250, 145, 20, 19), (309, 122, 9, 14)],
    'wolf': [(249, 147, 21, 19), (310, 125, 8, 13)],
    'firefly': [(252, 182, 22, 22), (337, 165, 8, 18)],
    'bunny': [(198, 128, 34, 24), (280, 102, 12, 20)],
    'cat': [(235, 157, 27, 20), (310, 135, 10, 14)],
    'bear': [(217, 108, 22, 22), (280, 72, 10, 12)],
    'mouse': [(165, 110, 26, 22), (260, 90, 12, 18)],
    'panda': [(160, 140, 18, 18), (240, 116, 14, 15)],
    'hedgehog': [(235, 145, 25, 22), (315, 118, 8, 14)],
}
SHUT_EYES: set[str] = set()

# Where worn things go, in the part's pixels: the middle of the top of the head
# and the head's width, the middle of the neck and its width, and each one's
# turn in degrees. Head things go on the head (it nods), body things on the body.
ANCHORS = {
    'fox': dict(head=(228, 84, 150, -8), neck=(262, 222, 110, -6)),
    'wolf': dict(head=(205, 80, 150, -10), neck=(240, 212, 110, -6)),
    'firefly': dict(head=(258, 128, 170, 6), neck=(212, 268, 110, 15)),
    'bunny': dict(head=(205, 80, 180, -4), neck=(212, 196, 130, -2)),
    'cat': dict(head=(232, 95, 150, -10), neck=(242, 216, 110, -6)),
    'bear': dict(head=(205, 58, 200, -8), neck=(212, 196, 170, -4)),
    'mouse': dict(head=(190, 55, 200, -6), neck=(168, 202, 150, -4)),
    'panda': dict(head=(160, 92, 190, 6), neck=(165, 232, 170, 4)),
    'hedgehog': dict(head=(240, 88, 150, -8), neck=(237, 216, 110, -4)),
}

# Every dress-up friend is painted in the final style (12-25): one cut-out each in assets/avatar/pets/cut/.
CUT = {
    'fox': 'lumi',
    'wolf': 'luna',
    'firefly': 'lulu',
    'bunny': 'dream',
    'cat': 'nova',
    'bear': 'barnaby',
    'mouse': 'cheddar',
    'panda': 'mochi',
    'hedgehog': 'bramble',
}
INK = (58, 42, 30)


def hsl(rgb):
    mx, mn = rgb.max(-1), rgb.min(-1)
    L = (mx + mn) / 2
    d = mx - mn
    S = np.where(d == 0, 0, d / (1 - np.abs(2 * L - 1) + 1e-6))
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    H = np.where(
        mx == r,
        ((g - b) / (d + 1e-6)) % 6,
        np.where(mx == g, (b - r) / (d + 1e-6) + 2, (r - g) / (d + 1e-6) + 4),
    ) * 60
    return H, S, L


def band(x, lo, hi, soft):
    """1 inside [lo, hi], fading to 0 over `soft` outside it."""
    return np.clip(np.minimum(x - lo, hi - x) / soft + 1, 0, 1)


def fur_mask(rgba, rule):
    rgb, a = rgba[..., :3], rgba[..., 3]
    H, S, L = hsl(rgb)
    hue = np.zeros_like(H)
    for lo, hi in rule['hues']:
        hue = np.maximum(hue, band(H, lo, hi, 8))
    hue = hue * np.clip((S - 0.06) / 0.08, 0, 1)
    if 'grey' in rule:
        hue = np.maximum(hue, band(S, 0, rule['grey'], 0.06))
    m = hue * band(L, *rule['light'], 0.05)
    if 'sat' in rule:
        m = m * band(S, *rule['sat'], 0.08)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)))
    return m / 255 * a


def shade(rgb, mask):
    """The painting's light and dark over the fur, as black and white with see-through."""
    lum = rgb[..., 0] * 0.3 + rgb[..., 1] * 0.59 + rgb[..., 2] * 0.11
    inside = lum[mask > 0.5]
    lo, mid, hi = np.percentile(inside, [3, 55, 99])
    dark = np.clip((mid - lum) / max(mid - lo, 1e-3), 0, 1) ** 0.9 * 0.7
    light = np.clip((lum - mid) / max(hi - mid, 1e-3), 0, 1) * 0.35
    out = np.zeros(rgb.shape[:2] + (4,), np.float32)
    out[..., :3] = np.where((light > dark)[..., None], 1, 0)
    out[..., 3] = np.maximum(dark, light) * mask
    return out


def iris_layers(rgba, eyes, pupil, dark=0.42):
    """The iris (dark eye pixels away from the pupil's middle) and the eye's shine."""
    rgb = rgba[..., :3]
    _, _, L = hsl(rgb)
    H, W = L.shape
    yy, xx = np.mgrid[0:H, 0:W]
    iris = np.zeros((H, W), np.float32)
    shine = np.zeros((H, W, 4), np.float32)
    for cx, cy, rx, ry in eyes:
        d = np.sqrt(((xx - cx) / (rx * 1.15)) ** 2 + ((yy - cy) / (ry * 1.15)) ** 2)
        inside = d < 1
        ring = np.clip((d - pupil) / 0.22, 0, 1) * np.clip((1 - d) / 0.12, 0, 1)
        darkness = np.clip((dark - L) / 0.2, 0, 1)
        iris = np.maximum(iris, ring * darkness * inside * 0.6)
        lit = inside & (L > 0.55)
        shine[lit, :3] = rgb[lit]
        shine[lit, 3] = rgba[lit, 3]
    return iris, shine


def lashes(shape, eyes, scale=4):
    """Three curled lashes on the outer top of each eye, drawn big and shrunk for soft edges."""
    H, W = shape
    img = Image.new('RGBA', (W * scale, H * scale), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for i, (cx, cy, rx, ry) in enumerate(eyes):
        side = -1 if i == 0 and len(eyes) > 1 else 1
        r = max(rx, ry)
        for k, ang in enumerate((-62, -38, -14)):
            a = math.radians(ang)
            # The lash starts on the eye's rim, outer top, and flicks up and out.
            sx = cx + side * rx * math.cos(a) * 1.02
            sy = cy + ry * math.sin(a) * 1.02
            length = r * (0.42 + 0.08 * k)
            ex = sx + side * length * math.cos(a - math.radians(18))
            ey = sy + length * math.sin(a - math.radians(18)) - length * 0.12
            pts = [(sx * scale, sy * scale), (((sx + ex) / 2 + side * 1.2) * scale, ((sy + ey) / 2 - 1.2) * scale), (ex * scale, ey * scale)]
            d.line(pts, fill=INK + (255,), width=max(2, int(r * 0.13 * scale)), joint='curve')
            d.ellipse([ex * scale - 2, ey * scale - 2, ex * scale + 2, ey * scale + 2], fill=INK + (255,))
    return np.asarray(img.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255


def pattern(name, W, H, seed):
    """A marking pattern in white over the whole frame, before it is clipped to the fur."""
    rng = np.random.default_rng(seed)
    s = 4
    img = Image.new('L', (W * s, H * s), 0)
    d = ImageDraw.Draw(img)
    kind = name.split()[-1].lower()
    if name in ('Tabby stripes', 'Flame stripes', 'Stripes', 'Ring stripes'):
        gap = {'Ring stripes': 30, 'Flame stripes': 26}.get(name, 22)
        for y in range(-H, 2 * H, gap):
            pts = []
            for x in range(0, W + 8, 6):
                wob = math.sin(x / 17 + y) * 5 + (x * 0.25 if name == 'Flame stripes' else 0)
                pts.append((x * s, (y + wob) * s))
            d.line(pts, fill=255, width=int((9 if name != 'Stripes' else 7) * s), joint='curve')
    elif name in ('Patches', 'Moon patches'):
        for _ in range(9):
            x, y = rng.uniform(0, W), rng.uniform(0, H)
            r = rng.uniform(14, 26)
            d.ellipse([(x - r) * s, (y - r * 0.8) * s, (x + r) * s, (y + r * 0.8) * s], fill=255)
        img = img.filter(ImageFilter.GaussianBlur(3 * s))
        img = img.point(lambda v: 255 if v > 110 else int(v * 2.3))
    elif name in ('Spots', 'Freckles'):
        n, rr = (70, (3, 6)) if name == 'Spots' else (110, (1.6, 2.8))
        for _ in range(n):
            x, y, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(*rr)
            d.ellipse([(x - r) * s, (y - r) * s, (x + r) * s, (y + r) * s], fill=255)
    elif kind in ('spots', 'hearts', 'sparkles'):
        n = {'spots': 34, 'hearts': 28, 'sparkles': 70}[kind]
        for _ in range(n):
            x, y = rng.uniform(0, W), rng.uniform(0, H)
            if kind == 'spots':  # little stars
                r = rng.uniform(4, 6.5)
                pts = []
                for i in range(10):
                    a = math.pi / 5 * i - math.pi / 2 + rng.uniform(-0.1, 0.1)
                    rad = r if i % 2 == 0 else r * 0.45
                    pts.append(((x + rad * math.cos(a)) * s, (y + rad * math.sin(a)) * s))
                d.polygon(pts, fill=255)
            elif kind == 'hearts':
                r = rng.uniform(3.5, 5.5)
                d.ellipse([(x - r) * s, (y - r * 0.9) * s, x * s, (y + r * 0.1) * s], fill=255)
                d.ellipse([x * s, (y - r * 0.9) * s, (x + r) * s, (y + r * 0.1) * s], fill=255)
                d.polygon([((x - r * 0.97) * s, (y - r * 0.25) * s), ((x + r * 0.97) * s, (y - r * 0.25) * s), (x * s, (y + r * 1.1) * s)], fill=255)
            else:
                r = rng.uniform(1.2, 2.6)
                d.ellipse([(x - r) * s, (y - r) * s, (x + r) * s, (y + r) * s], fill=255)
    else:
        raise ValueError(name)
    return np.asarray(img.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255


def white(mask):
    out = np.ones(mask.shape + (4,), np.float32)
    out[..., 3] = mask
    return out


def parts(pet):
    """The pet's one part, as name -> RGBA float array."""
    return {'body': load(PETS / 'cut' / f'{CUT[pet]}.png')}


def load(path):
    return np.asarray(Image.open(path).convert('RGBA')).astype(np.float32) / 255


def save(frames, path):
    stack = np.concatenate(frames, 0)
    Image.fromarray((np.clip(stack, 0, 1) * 255).round().astype(np.uint8)).save(path, optimize=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    info = {}
    for pet in CUT:
        ps = parts(pet)
        face = 'head' if 'head' in ps else 'body'
        H, W = ps[face].shape[:2]
        eyes = EYES[pet]
        marks = [pattern(m, W, H, seed=sum(map(ord, m))) for m in MARKINGS[pet]]
        all_fur = []
        for name, rgba in ps.items():
            fur = fur_mask(rgba, FUR[pet])
            all_fur.append((rgba[..., :3], fur))
            frames = [white(fur), shade(rgba[..., :3], fur)]
            if name == face:
                iris, shine = iris_layers(rgba, [] if pet in SHUT_EYES else eyes, pupil=0.5, dark=0.62)
                frames += [white(iris), shine, lashes((H, W), eyes)]
            else:
                blank = np.zeros((H, W, 4), np.float32)
                frames += [blank, blank, blank]
            frames += [white(m * fur) for m in marks]
            save(frames, OUT / f'{pet}-{name}.png')
        swatches = []
        for m in MARKINGS[pet]:
            # The pattern at the size it has on the friend, cut from its middle.
            big = pattern(m, W, H, seed=sum(map(ord, m)))
            y0, x0 = (H - 64) // 2, (W - 64) // 2
            swatches.append(white(big[y0:y0 + 64, x0:x0 + 64]))
        save(swatches, OUT / f'{pet}-markings.png')
        rgb = np.concatenate([r[f > 0.6] for r, f in all_fur])
        c = np.median(rgb, 0) * 255
        info[pet] = {
            'w': W,
            'h': H,
            'parts': list(ps),
            'fur': '#%02X%02X%02X' % tuple(int(v) for v in c),
            'markings': MARKINGS[pet],
            'eyes': [list(e) for e in eyes],
            'eyeColor': pet not in SHUT_EYES,
            'head': list(ANCHORS[pet]['head']),
            'neck': list(ANCHORS[pet]['neck']),
        }
        print(pet, info[pet]['fur'], 'eyes', info[pet]['eyes'])
    (ROOT / 'src/avatar/pet-layers.json').write_text(json.dumps(info, indent=2) + '\n')


if __name__ == '__main__':
    main()
