"""Cuts each painted kid's clothes into layers the app can recolour and pattern.

Run `python3 scripts/avatar/garments.py` after changing a kid's painting in
assets/avatar/<kid>.webp; never edit the generated files by hand. Needs Pillow
and NumPy.

For each kid and each garment (top, bottom, shoes) it writes one sprite sheet,
assets/avatar/garments/<kid>-<garment>.png, made of equal frames stacked top to
bottom:

  frame 0  the garment's shape in white, tinted to the picked colour in the app
  frame 1  the painting's light and shade, laid over the colour
  frame 2+ one white pattern per entry of its pattern list after "plain",
           clipped to the shape and tinted in the app

src/avatar/garments.json with where each sheet sits on its kid, and
assets/avatar/garments/patterns.png with a swatch tile per pattern.
"""

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
SOURCES = json.loads((Path(__file__).parent / 'garment-sources.json').read_text())
SIZES = {'girl': (332, 562), 'boy': (356, 718), 'boy2': (376, 736)}

# Patterns kids can pick, in picker order. Keep in step with src/avatar/options.ts.
CLOTH_PATTERNS = [
    'plain', 'stripes', 'pinstripes', 'dots', 'big-dots', 'stars', 'tiny-stars', 'hearts',
    'moons', 'gingham', 'plaid', 'zigzag', 'clouds', 'flowers', 'sparkles',
]
SHOE_PATTERNS = [
    'plain', 'stars', 'stripes', 'dots', 'hearts', 'sparkles', 'zigzag', 'moons', 'gingham',
    'flowers',
]

# Where a boy's top ends and his trousers start: the hem in the middle, lower
# out at the sides where his sleeves hang over the trousers.
HEM = {
    'boy': {'center': 418, 'sides': 446, 'left': 112, 'right': 262},
    'boy2': {'center': 424, 'sides': 448, 'left': 118, 'right': 268},
}


def load(kid):
    return np.array(Image.open(ROOT / f'assets/avatar/{kid}.webp').convert('RGBA')).astype(np.float32)


def row_alpha(sheet, kid, layer):
    """A part's shape: where the painter's recoloured row for it has paint."""
    src = SOURCES[kid][layer]
    x, y, w, h = src['box']
    rx, ry = src['row']
    W, H = SIZES[kid]
    full = np.zeros((H, W), np.float32)
    full[y:y + h, x:x + w] = sheet[ry:ry + h, rx:rx + w, 3] / 255
    return full


def blouse_alpha(base, skin_hair):
    """The girl's cream blouse, found by its colour in the chest and arms."""
    rgb = base[..., :3]
    mx, mn = rgb.max(-1), rgb.min(-1)
    cream = (rgb[..., 0] > 175) & (rgb[..., 1] > 145) & (rgb[..., 2] > 115) & (mx - mn < 105)
    cream &= skin_hair < 0.5
    region = np.zeros(cream.shape, bool)
    region[188:330, 112:300] = True
    m = Image.fromarray(((cream & region) * 255).astype(np.uint8))
    # Close the small gaps the fold lines leave, then soften the edge by a pixel.
    m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    a = np.array(m).astype(np.float32) / 255
    # Leave the gold star and her skin and hair showing through.
    gold = (rgb[..., 0] > 190) & (rgb[..., 2] < 115) & (rgb[..., 0] - rgb[..., 2] > 110)
    a[gold | (skin_hair > 0.5)] = 0
    a *= base[..., 3] / 255
    return np.array(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32) / 255


def split_top(outfit, kid):
    hem = HEM[kid]
    H, W = outfit.shape
    ys, xs = np.mgrid[0:H, 0:W]
    sides = (xs < hem['left']) | (xs > hem['right'])
    top = (ys < hem['center']) | ((ys < hem['sides']) & sides)
    return outfit * top, outfit * ~top


def shade(base, alpha):
    """The painting's light and dark, as black and white with see-through."""
    lum = (base[..., 0] * 0.3 + base[..., 1] * 0.59 + base[..., 2] * 0.11) / 255
    inside = lum[alpha > 0.5]
    lo, mid, hi = np.percentile(inside, [3, 55, 99])
    dark = np.clip((mid - lum) / max(mid - lo, 1e-3), 0, 1) ** 0.9 * 0.82
    light = np.clip((lum - mid) / max(hi - mid, 1e-3), 0, 1) * 0.32
    out = np.zeros(base.shape, np.float32)
    out[..., :3] = np.where((light > dark)[..., None], 255, 0)
    out[..., 3] = np.maximum(dark, light) * alpha * 255
    return out


def star_points(cx, cy, r, inner=0.48, turn=0.0):
    pts = []
    for i in range(10):
        a = math.pi / 5 * i - math.pi / 2 + turn
        rr = r if i % 2 == 0 else r * inner
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


def heart(d, cx, cy, r):
    d.ellipse([cx - r, cy - r * 0.8, cx, cy + r * 0.2], fill=255)
    d.ellipse([cx, cy - r * 0.8, cx + r, cy + r * 0.2], fill=255)
    d.polygon([(cx - r * 0.97, cy - r * 0.15), (cx + r * 0.97, cy - r * 0.15), (cx, cy + r * 1.05)], fill=255)


def pattern(name, w, h, unit):
    """A white pattern on a see-through tile, drawn 4x large and shrunk smooth."""
    k = 4
    img = Image.new('L', (w * k, h * k), 0)
    d = ImageDraw.Draw(img)
    u = unit * k
    W, H = w * k, h * k
    if name == 'stripes':
        for y in range(0, H, int(u * 1.2)):
            d.rectangle([0, y, W, y + u * 0.45], fill=255)
    elif name == 'pinstripes':
        for x in range(0, W, int(u * 0.7)):
            d.rectangle([x, 0, x + u * 0.12, H], fill=255)
    elif name in ('dots', 'big-dots'):
        step = u * (1.0 if name == 'dots' else 1.8)
        r = u * (0.18 if name == 'dots' else 0.42)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                d.ellipse([x - r, y - r, x + r, y + r], fill=255)
    elif name in ('stars', 'tiny-stars'):
        step = u * (1.7 if name == 'stars' else 0.95)
        r = u * (0.5 if name == 'stars' else 0.22)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for i, x in enumerate(np.arange((j % 2) * step / 2, W + step, step)):
                d.polygon(star_points(x, y, r, turn=((i + j) % 3 - 1) * 0.25), fill=255)
    elif name == 'hearts':
        step = u * 1.5
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                heart(d, x, y, u * 0.38)
    elif name == 'moons':
        step = u * 1.7
        r = u * 0.42
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                d.ellipse([x - r, y - r, x + r, y + r], fill=255)
                d.ellipse([x - r * 0.45, y - r * 1.05, x + r * 1.25, y + r * 0.7], fill=0)
    elif name in ('gingham', 'plaid'):
        layer = Image.new('L', (W, H), 0)
        ld = ImageDraw.Draw(layer)
        band = u * (0.5 if name == 'gingham' else 0.3)
        step = u * (1.0 if name == 'gingham' else 1.6)
        for x in np.arange(0, W, step):
            ld.rectangle([x, 0, x + band, H], fill=110)
        cols = np.array(layer, np.float32)
        layer = Image.new('L', (W, H), 0)
        ld = ImageDraw.Draw(layer)
        for y in np.arange(0, H, step):
            ld.rectangle([0, y, W, y + band], fill=110)
        rows = np.array(layer, np.float32)
        both = np.clip(cols + rows, 0, 220)
        if name == 'plaid':
            fine = Image.new('L', (W, H), 0)
            fd = ImageDraw.Draw(fine)
            for x in np.arange(step / 2, W, step):
                fd.rectangle([x, 0, x + u * 0.06, H], fill=230)
            for y in np.arange(step / 2, H, step):
                fd.rectangle([0, y, W, y + u * 0.06], fill=230)
            both = np.maximum(both, np.array(fine, np.float32))
        img = Image.fromarray(both.astype(np.uint8))
    elif name == 'zigzag':
        amp, period = u * 0.35, u * 0.9
        for y in np.arange(0, H + u, u * 1.3):
            pts = [(x, y + (amp if (x // period) % 2 else -amp)) for x in np.arange(-period, W + period, period)]
            d.line(pts, fill=255, width=int(u * 0.22), joint='curve')
    elif name == 'clouds':
        step = u * 2.2
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                r = u * 0.32
                for dx, dy, s in ((-0.55, 0.1, 0.8), (0, -0.2, 1.0), (0.55, 0.1, 0.8)):
                    rr = r * s
                    d.ellipse([x + dx * u - rr, y + dy * u - rr, x + dx * u + rr, y + dy * u + rr], fill=255)
                d.rectangle([x - u * 0.55, y, x + u * 0.55, y + r * 0.8], fill=255)
    elif name == 'flowers':
        step = u * 1.7
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                for p in range(5):
                    a = p * 2 * math.pi / 5
                    px, py = x + math.cos(a) * u * 0.3, y + math.sin(a) * u * 0.3
                    r = u * 0.2
                    d.ellipse([px - r, py - r, px + r, py + r], fill=255)
                r = u * 0.12
                d.ellipse([x - r, y - r, x + r, y + r], fill=0)
    elif name == 'sparkles':
        step = u * 1.5
        rng = np.random.default_rng(7)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                ox, oy = rng.uniform(-0.3, 0.3, 2) * u
                r = u * rng.uniform(0.2, 0.42)
                cx, cy = x + ox, y + oy
                t = r * 0.22
                d.polygon([(cx, cy - r), (cx + t, cy - t), (cx + r, cy), (cx + t, cy + t), (cx, cy + r),
                           (cx - t, cy + t), (cx - r, cy), (cx - t, cy - t)], fill=255)
    return np.array(img.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255


def bbox(alpha, pad=2):
    ys, xs = np.nonzero(alpha > 0.02)
    H, W = alpha.shape
    return (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad + 1, W), min(ys.max() + pad + 1, H))


def sheet(base, alpha, names, unit):
    x0, y0, x1, y1 = bbox(alpha)
    w, h = x1 - x0, y1 - y0
    a = alpha[y0:y1, x0:x1]
    frames = []
    white = np.zeros((h, w, 4), np.float32)
    white[..., :3] = 255
    white[..., 3] = a * 255
    frames.append(white)
    frames.append(shade(base[y0:y1, x0:x1], a))
    for name in names[1:]:
        p = pattern(name, w, h, unit)
        f = np.zeros((h, w, 4), np.float32)
        f[..., :3] = 255
        # Keep the pattern off the ink outline at the garment's edge.
        inner = np.array(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))).astype(np.float32) / 255
        f[..., 3] = p * inner * 255
        frames.append(f)
    return np.concatenate(frames, 0), [int(x0), int(y0), int(w), int(h)]


def main():
    out_dir = ROOT / 'assets/avatar/garments'
    out_dir.mkdir(parents=True, exist_ok=True)
    boxes = {}
    for kid, (W, H) in SIZES.items():
        sprite = load(kid)
        base = sprite[0:H, 0:W]
        outfit = row_alpha(sprite, kid, 'outfit')
        if kid == 'girl':
            skin_hair = np.maximum(row_alpha(sprite, kid, 'skin'), row_alpha(sprite, kid, 'hair'))
            top, bottom = blouse_alpha(base, skin_hair), outfit
        else:
            top, bottom = split_top(outfit, kid)
        garments = {
            'top': (top, CLOTH_PATTERNS, 11),
            'bottom': (bottom, CLOTH_PATTERNS, 11),
            'shoes': (row_alpha(sprite, kid, 'shoe'), SHOE_PATTERNS, 7),
        }
        boxes[kid] = {}
        for name, (alpha, names, unit) in garments.items():
            img, box = sheet(base, alpha, names, unit)
            Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(out_dir / f'{kid}-{name}.png', optimize=True)
            boxes[kid][name] = box
    (ROOT / 'src/avatar/garments.json').write_text(json.dumps(boxes, indent=2) + '\n')

    # Swatches for the pickers: every pattern on a 64-pixel tile, stacked.
    names = list(dict.fromkeys(CLOTH_PATTERNS + SHOE_PATTERNS))
    tiles = np.zeros((64 * len(names), 64, 4), np.float32)
    tiles[..., :3] = 255
    for i, name in enumerate(names):
        if name != 'plain':
            tiles[i * 64:(i + 1) * 64, :, 3] = pattern(name, 64, 64, 15) * 255
    Image.fromarray(tiles.astype(np.uint8)).save(out_dir / 'patterns.png', optimize=True)
    print('pattern tiles, in order:', names)


if __name__ == '__main__':
    main()
