"""Draws the kids and what they wear, and puts them into the app.

Run `python3 scripts/avatar/kid/pack.py` after changing anything in this folder;
never edit what it writes by hand. Needs Pillow and NumPy.

It runs export.mjs, cuts each sheet down to what is drawn, and writes
assets/avatar/kids/<kid or things>/*.webp, src/avatar/kid-art.json (where every
sheet sits and what is in it) and src/avatar/kid-sheets.ts (their imports).
"""

import json
import re
import shutil
import subprocess
import sys
import tempfile
from multiprocessing import Pool
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from patterns import CLOTH_PATTERNS, SHOE_PATTERNS, pattern  # noqa: E402

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
ASSETS = ROOT / 'assets/avatar/kids'
# The size of a picker's picture of a thing, in pixels, and the room around it.
THUMB = (200, 164)


def ink_box(alpha):
    ys, xs = np.nonzero(alpha > 3)
    return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if len(xs) else (0, 0, 1, 1)


def save(image, file, quality):
    path = ASSETS / f'{file}.webp'
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, quality=quality, alpha_quality=88, method=6)


def pack(job):
    tmp, sheet = job
    x, y, _, _ = sheet['box']
    s = sheet['scale']
    frames = [
        np.fromfile(Path(tmp) / f['name'], np.uint8).reshape(f['h'], f['w'], 4)
        for f in sheet['frames']
    ]
    x0, y0, x1, y1 = ink_box(np.max([f[..., 3] for f in frames], 0))
    # Whole units, so frames meet whole pixels and nothing of the next one shows.
    x0, y0 = int(max(0, x0 / s - 2)), int(max(0, y0 / s - 2))
    x1 = min(int(x1 / s + 3), int(frames[0].shape[1] / s))
    y1 = min(int(y1 / s + 3), int(frames[0].shape[0] / s))
    a, b, c, d = (round(v * s) for v in (x0, y0, x1, y1))
    cut = [f[b:d, a:c] for f in frames]
    save(Image.fromarray(np.vstack(cut)), sheet['file'], 82)
    box = [round(a / s + x, 2), round(b / s + y, 2), round((c - a) / s, 2), round((d - b) / s, 2)]
    w, h = round(box[2]), round(box[3])
    for garment, index in sheet.get('patterns', {}).items():
        mask = Image.fromarray(cut[index][..., 3]).resize((w, h), Image.LANCZOS)
        mask = np.asarray(mask, np.float32) / 255
        names, unit = (SHOE_PATTERNS, 7) if garment == 'shoes' else (CLOTH_PATTERNS, 11)
        tiles = [
            np.dstack([np.full((h, w, 3), 255, np.float32), pattern(n, w, h, unit) * mask * 255])
            for n in names[1:]
        ]
        file = f'{sheet["file"]}-{"pattern" if garment == "shoes" else garment}'
        save(Image.fromarray(np.vstack(tiles).astype(np.uint8)), file, 60)
    return sheet['file'], {'box': box, 'count': len(frames)}


def thumbs(things):
    """A sheet with a picture of each thing on its own, for the picker."""
    tw, th = THUMB
    out = Image.new('RGBA', (tw, th * len(things)))
    for i, thing in enumerate(things.values()):
        sheet = Image.open(ASSETS / f'{thing["sheet"]}.webp').convert('RGBA')
        h = sheet.height // len(thing['layers'])
        picture = Image.new('RGBA', (sheet.width, h))
        for j, layer in enumerate(thing['layers']):
            if layer not in ('skin', 'over') or thing['on'] != 'hand':
                picture.alpha_composite(sheet.crop((0, j * h, sheet.width, j * h + h)))
        # Soft shadows don't count towards its size.
        picture = picture.crop(ink_box((np.asarray(picture)[..., 3] > 150) * 255))
        s = min(tw * 0.84 / picture.width, th * 0.82 / picture.height)
        picture = picture.resize(
            (max(1, round(picture.width * s)), max(1, round(picture.height * s))), Image.LANCZOS
        )
        at = ((tw - picture.width) // 2, i * th + (th - picture.height) // 2)
        out.alpha_composite(picture, at)
    save(out, 'things/thumbs', 86)


def main():
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['node', HERE / 'export.mjs', tmp], check=True)
        made = json.loads((Path(tmp) / 'sheets.json').read_text())
        shutil.rmtree(ASSETS, ignore_errors=True)
        with Pool() as pool:
            sheets = dict(pool.imap(pack, [(tmp, s) for s in made['sheets']]))
    thumbs(made['things'])
    art = {key: made[key] for key in ('kids', 'things', 'smiles')}
    art = {**art, 'thumb': [n // 2 for n in THUMB], 'sheets': sheets}
    (ROOT / 'src/avatar/kid-art.json').write_text(json.dumps(art, indent=2) + '\n')

    files = sorted(str(p.relative_to(ASSETS).with_suffix('')) for p in ASSETS.rglob('*.webp'))
    name = lambda f: re.sub(r'[/-](\w)', lambda m: m[1].upper(), f)  # noqa: E731
    lines = ['/** The kids\' layer sheets by name. Written by scripts/avatar/kid/pack.py. */']
    lines += [f"import {name(f)} from '@/assets/avatar/kids/{f}.webp';" for f in files]
    lines += ['', 'export const kidSheets: Readonly<Record<string, number>> = {']
    lines += [f"  '{f}': {name(f)}," for f in files] + ['};', '']
    (ROOT / 'src/avatar/kid-sheets.ts').write_text('\n'.join(lines))


if __name__ == '__main__':
    main()
