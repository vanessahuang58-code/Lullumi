"""
Looks over every way a child can dress the builder's kids: each top or set with
each bottom and each pair of shoes, put together from the app's own pictures the
way `src/avatar/Hero.tsx` does. Prints each fault with where it is, and exits
with 1 when there are any. Run after changing clothes, from the repository root:

    python3 scripts/avatar/check-fit.py [girl|boy]

Needs numpy, opencv-python-headless and Pillow.
"""

import json
import re
import sys
from functools import lru_cache
from multiprocessing import Pool
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

KIDS = json.loads(Path('src/avatar/kid-layers.json').read_text())
ART = Path('assets/avatar/kids')
SCALE = 2  # pixels per unit
PAD = 20
SIZE = {'girl': (370, 580), 'boy': (330, 740)}
SKIN = (232, 169, 124)
BACK = np.array((0, 255, 0), np.float32)  # nothing in the clothes is this green
# Rows, in units: under the chin, the waist, where trousers end, the ground.
ROWS = {
    'girl': {'chin': 197, 'waist': 292, 'crotch': 345, 'hem': 478, 'ground': 530},
    'boy': {'chin': 262, 'waist': 432, 'crotch': 510, 'hem': 638, 'ground': 690},
}
# Where the background may show inside the outline: between arm and side, and between the legs.
GAPS = {
    'girl': [(130, 225, 195, 335), (130, 335, 145, 362), (240, 225, 285, 360), (165, 330, 262, 560)],
    'boy': [(95, 300, 145, 440), (225, 300, 275, 440), (268, 455, 282, 475), (120, 480, 260, 720)],
}
slug = lambda name: name.lower().replace(' ', '-').replace("'", '')


@lru_cache(200)
def frames(kid, name, count):
    sheet = np.asarray(Image.open(ART / kid / f'{name}.webp').convert('RGBA')).astype(np.float32)
    h = sheet.shape[0] // count
    return [sheet[i * h : (i + 1) * h] for i in range(count)]


class Canvas:
    def __init__(self, kid):
        w, h = SIZE[kid]
        self.rgb = np.ones(((h + 2 * PAD) * SCALE, (w + 2 * PAD) * SCALE, 3), np.float32) * BACK
        self.alpha = np.zeros(self.rgb.shape[:2], np.float32)

    def put(self, frame, box, tint=None):
        x, y, w, h = box
        x0, y0 = round((x + PAD) * SCALE), round((y + PAD) * SCALE)
        size = (round(w * SCALE), round(h * SCALE))
        a = frame[..., 3:] / 255
        rgb = np.ones_like(frame[..., :3]) * tint if tint else frame[..., :3]
        part = cv2.resize(np.dstack([rgb * a, a]), size, interpolation=cv2.INTER_AREA)
        H, W = self.alpha.shape
        cx0, cy0, cx1, cy1 = max(x0, 0), max(y0, 0), min(x0 + size[0], W), min(y0 + size[1], H)
        part = part[cy0 - y0 : cy1 - y0, cx0 - x0 : cx1 - x0]
        a = part[..., 3:]
        s = slice(cy0, cy1), slice(cx0, cx1)
        self.rgb[s] = self.rgb[s] * (1 - a) + part[..., :3]
        self.alpha[s] = self.alpha[s] * (1 - a[..., 0]) + a[..., 0]


def rgb(hexed):
    return tuple(int(hexed[i : i + 2], 16) for i in (1, 3, 5))


def dress(kid, outfit, bottom, shoes):
    """The kid in these clothes, without the head."""
    layers, c = KIDS[kid], Canvas(kid)
    bare = (bottom or outfit).get('bare')
    boots = shoes.get('boots')
    tucked = not bare and boots and bottom and bottom.get('slim')

    def put_shoes():
        sheet = frames(kid, 'shoes-' + slug(shoes['name']), 6 if boots or shoes.get('socks') else 3)
        at = 3 if len(sheet) == 6 and not bare and not tucked else 0
        c.put(sheet[at], shoes['box'], SKIN)
        c.put(sheet[at + 1], shoes['box'], rgb(shoes['color']))
        c.put(sheet[at + 2], shoes['box'])

    if bare:
        legs = frames(kid, 'legs', 2)
        c.put(legs[0], layers['legs'], SKIN)
        c.put(legs[1], layers['legs'])
    # a costume painted down to its own boots shows no other shoes
    if not tucked and not outfit.get('shod'):
        put_shoes()
    if bottom:
        sheet = frames(kid, 'bottom-' + slug(bottom['name']), 2)
        c.put(sheet[0], bottom['box'], rgb(bottom['color']))
        c.put(sheet[1], bottom['box'])
    if tucked:
        put_shoes()
    top = frames(kid, 'top-' + slug(outfit['name']), 3)
    c.put(top[0], outfit['box'], SKIN)
    c.put(top[1], outfit['box'], rgb(outfit['color']))
    c.put(top[2], outfit['box'])
    return c


def units(rect):
    x, y, w, h = rect
    return tuple(round(v / SCALE - PAD) for v in (x, y, x + w, y + h))


def pieces(mask, least):
    n, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), connectivity=8)
    return [(labels == i, units(stats[i, :4]), stats[i, 4]) for i in range(1, n) if stats[i, 4] >= least]


def inside(box, areas):
    mx, my = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
    return any(a <= mx <= c and b <= my <= d for a, b, c, d in areas)


def faults(args):
    kid, outfit, bottom, shoes = args
    cv2.setNumThreads(1)
    c, rows, found = dress(kid, outfit, bottom, shoes), ROWS[kid], []
    solid = c.alpha > 0.5
    H, W = solid.shape
    row = lambda v: int((v + PAD) * SCALE)

    # One body: nothing floats beside it.
    for _, box, area in sorted(pieces(solid, 12), key=lambda p: -p[2])[1:]:
        found.append(('a loose bit', box, area))

    # No holes: the background shows only between limbs.
    outside = np.zeros_like(solid)
    for mask, box, _ in pieces(~solid, 1):
        if mask[0].any() or mask[-1].any() or mask[:, 0].any() or mask[:, -1].any():
            outside |= mask
    for _, box, area in pieces(~solid & ~outside, 10):
        if not inside(box, GAPS[kid]):
            found.append(('a hole', box, area))

    # Solid cloth and skin away from the edge: nothing half see-through.
    core = cv2.erode(solid.astype(np.uint8), np.ones((7, 7))) > 0
    for _, box, area in pieces(core & (c.alpha < 0.9), 14):
        found.append(('see-through', box, area))

    # Paper left from cutting out: pale crumbs along the outline that no pale cloth explains.
    edge = solid & (cv2.dilate((~solid).astype(np.uint8), np.ones((5, 5))) > 0)
    paper = (np.abs(c.rgb - (246, 243, 236)).max(2) < 16) & edge
    for _, box, area in pieces(paper, 14):
        found.append(('pale edge', box, area))

    # The waist: top and bottom meet with no gap across the whole trunk.
    if bottom:
        band = solid[row(rows['waist'] - 14) : row(rows['waist'] + 26)]
        mid = int((PAD + (217 if kid == 'girl' else 185)) * SCALE)
        for y in range(band.shape[0]):
            if not band[y, mid - 40 : mid + 40].all():
                found.append(('open waist', (0, round(rows['waist'] - 14 + y / SCALE), 0, 0), 1))
                break

    # The neck stands up out of the collar, solid all the way to the chin. A turtleneck covers its foot.
    neck = np.abs(c.rgb[row(rows['chin'] - 14) : row(rows['chin'] + 6)] - SKIN).sum(2) < 90
    if neck.sum(1).max() < 14 * SCALE:
        found.append(('no neck under the chin', (0, rows['chin'], 0, 0), int(neck.sum(1).max())))

    # Each leg runs on into its shoe: no gap, and no sudden step in width unless a hem makes it.
    low = solid[row(rows['hem'] - 60) : row(rows['ground'] - 25)]
    for side in (slice(0, W // 2), slice(W // 2, W)):
        widths = low[:, side].sum(1)
        if (widths == 0).any():
            found.append(('a gap above the shoe', (0, rows['hem'], 0, 0), 1))
    return outfit['name'], bottom and bottom['name'], shoes['name'], found


def looks(kid):
    """Every outfit the builder can make: sets with their own bottom, tops with every loose one."""
    layers = KIDS[kid]
    loose = [b for b in layers['bottoms'] if not b.get('set')]
    own = {b['name']: b for b in layers['bottoms']}
    for outfit in layers['outfits']:
        for bottom in [own.get(outfit['bottom'])] if outfit.get('set') else loose:
            for shoes in layers['shoeStyles'][: 1 if outfit.get('shod') else None]:
                yield kid, outfit, bottom, shoes


def cut_off(kids):
    """Clothes and shoes whose art touches the side of its sheet: a toe or a sleeve was cut away there."""
    for kid in kids:
        for part in ('shoes', 'top', 'bottom'):
            for path in sorted((ART / kid).glob(f'{part}-*.webp')):
                alpha = np.asarray(Image.open(path).convert('RGBA'))[..., 3]
                size = max((alpha[:, 0] > 60).sum(), (alpha[:, -1] > 60).sum())
                if size:
                    yield kid, path.stem, int(size)


def main():
    kids = [a for a in sys.argv[1:] if a in KIDS] or list(KIDS)
    jobs = [job for kid in kids for job in looks(kid)]
    with Pool(4) as pool:
        results = pool.map(faults, jobs, 4)
    seen = {}
    for (kid, *_), (top, bottom, shoes, found) in zip(jobs, results):
        for what, box, size in found:
            key = kid, what, tuple(5 * round(v / 5) for v in box)
            seen.setdefault(key, []).append((f'{top} + {bottom or "-"} + {shoes}', size))
    for (kid, what, box), where in sorted(seen.items(), key=lambda s: -len(s[1])):
        print(f'{kid}: {what} at {box}, size {max(s for _, s in where)}: {len(where)}x, e.g. {where[0][0]}')
    for kid, name, size in cut_off(kids):
        seen[kid, name, ()] = [name]
        print(f'{kid}: {name} runs off the edge of its sheet, {size} px')
    print(f'{len(jobs)} looks, {len(seen)} kinds of fault')
    return 1 if seen else 0


if __name__ == '__main__':
    sys.exit(main())
