"""Cut out the friends' painted outfits and fit them to their dress-up frames.

Vanessa's friends wearing whole outfits were repainted in Gemini from each
friend's own cut-out (assets/avatar/pets/cut/<name>.png), on plain white. This
script takes the white away and places each picture in a 360px frame matched
to the friend's plain cut-out (same width, bottom-centre), so switching outfits
doesn't make the friend jump.

Usage: python3 scripts/avatar/outfits.py RAW_DIR
RAW_DIR holds <name>-<n>-<words>.jpg, such as lumi-1-beanie-scarf.jpg.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[2]
CUT = ROOT / 'assets/avatar/pets/cut'
OUT = ROOT / 'assets/avatar/pets/outfits'
SIZE = 360


def cut_out(path: Path) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert('RGB')).astype(int)
    lo, hi = rgb.min(2), rgb.max(2)
    white = (lo > 232) & (hi - lo < 18)
    labels, _ = ndimage.label(white)
    edge = set(np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]])))
    edge.discard(0)
    background = np.isin(labels, list(edge))
    subject, n = ndimage.label(~background)
    sizes = ndimage.sum(np.ones_like(subject), subject, range(1, n + 1))
    keep = subject == (1 + int(np.argmax(sizes)))
    keep = ndimage.binary_fill_holes(keep)
    alpha = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    img = Image.fromarray(rgb.astype(np.uint8)).convert('RGBA')
    img.putalpha(alpha)
    return img.crop(img.getbbox())


def fit(img: Image.Image, plain: Image.Image) -> Image.Image:
    box = plain.getbbox()
    width, bottom = box[2] - box[0], box[3]
    s = width / img.width
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    if img.height > bottom:  # a tall hat: shrink to fit the frame
        k = bottom / img.height
        img = img.resize((round(img.width * k), bottom), Image.LANCZOS)
    frame = Image.new('RGBA', (SIZE, SIZE))
    cx = (box[0] + box[2]) // 2
    frame.alpha_composite(img, (max(0, min(SIZE - img.width, cx - img.width // 2)), bottom - img.height))
    return frame


def main(raw: Path) -> None:
    for path in sorted(raw.glob('*.jpg')):
        name, n = path.stem.split('-')[:2]
        plain = Image.open(CUT / f'{name}.png')
        fit(cut_out(path), plain).save(OUT / f'{name}-{n}.png', optimize=True)
        print(f'{name}-{n}')


if __name__ == '__main__':
    main(Path(sys.argv[1]))
