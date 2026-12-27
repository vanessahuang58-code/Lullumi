"""Fixes one small mistake on a painted page without repainting it, and without AI.

Cover an extra star, tail or button with a clean part of the same page, 130 pixels to its left:
python tweak.py page.png --spot 180,600 310,600 310,780 180,780 --move -140 0 --out fixed.png

Or bring the good version of the spot over from another try of the same page:
python tweak.py seed-1.png --spot ... --take-from seed-3.png --out fixed.png

--spot lists the corners around the mistake. The patch keeps its own brush strokes and takes on the
colors around the spot, so give the mistake a few pixels to spare.
"""

import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

Point = tuple[int, int]


def tweak(page: Image.Image, spot: list[Point], source: Image.Image, move: Point = (0, 0)):
    """The page with `spot` covered by the same shape of `source`, `move` pixels away."""
    if source.size != page.size:
        raise ValueError(f'The pages differ in size: {page.size} and {source.size}.')
    target = np.array(page.convert('RGB'))
    mask = np.zeros(target.shape[:2], np.uint8)
    cv2.fillPoly(mask, [np.array(spot, np.int32)], 255)
    left, top, width, height = cv2.boundingRect(mask)
    if left < 1 or top < 1 or left + width >= page.width or top + height >= page.height:
        raise ValueError(
            'The spot touches the edge of the page: the colors there have no neighbor.'
        )
    x, y = left + move[0], top + move[1]
    if x < 0 or y < 0 or x + width > page.width or y + height > page.height:
        raise ValueError('The clean part lies partly outside the page: choose another --move.')
    if source is page:
        clean_part = np.roll(mask, (move[1], move[0]), axis=(0, 1))
        if (mask & clean_part).any():
            raise ValueError('The clean part overlaps the spot: use a longer --move.')
    patch = target.copy()
    patch[top : top + height, left : left + width] = np.array(source.convert('RGB'))[
        y : y + height, x : x + width
    ]
    center = (left + width // 2, top + height // 2)
    # seamlessClone writes to the mask it is given.
    blended = cv2.seamlessClone(patch, target, mask.copy(), center, cv2.NORMAL_CLONE)
    return Image.fromarray(np.where(mask[..., None] > 0, blended, target))


def _point(text: str) -> Point:
    x, y = text.split(',')
    return int(x), int(y)


def main() -> None:
    parser = argparse.ArgumentParser(description='Fix one small mistake on a painted page.')
    parser.add_argument('page', type=Path)
    parser.add_argument('--spot', type=_point, nargs='+', required=True, metavar='X,Y')
    parser.add_argument('--move', type=int, nargs=2, default=(0, 0), metavar=('RIGHT', 'DOWN'))
    parser.add_argument('--take-from', type=Path, help='another try of the same page')
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    if len(args.spot) < 3:
        parser.error('--spot needs at least three corners.')
    if not args.take_from and not any(args.move):
        parser.error('Say where the clean part is: --move, --take-from, or both.')
    if args.out.exists():
        parser.error(f'{args.out} exists already.')
    page = Image.open(args.page)
    source = Image.open(args.take_from) if args.take_from else page
    tweak(page, args.spot, source, tuple(args.move)).save(args.out)


if __name__ == '__main__':
    main()
