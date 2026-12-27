"""Paints the ten test pages, always the same ones, so changes to FLUX can be compared.

python score.py --out scores/before
python score.py --lora crayon.safetensors --trigger --out scores/after
python score.py --layouts layouts/ --out scores/layouts

It paints each page twice, and a person judges the pictures by the checks in test-pages.json.
"""

import argparse
import json
import time
from pathlib import Path

from painter import Painter
from PIL import Image

HERE = Path(__file__).parent
REDRAW = (
    'Redraw this layout as one finished {style} picture. Keep every character and every thing '
    'exactly as shown, each one only once, in the same place and size.'
)


def main() -> None:
    parser = argparse.ArgumentParser(description='Paint the ten test pages.')
    parser.add_argument('--style', default='crayon', help='a style in teaching-pictures.json')
    parser.add_argument('--seeds', type=int, nargs='+', default=[1, 2])
    parser.add_argument('--model-path')
    parser.add_argument('--lora', nargs='*', help='trained style files')
    parser.add_argument('--trigger', action='store_true', help="start with the style's trigger")
    parser.add_argument(
        '--say-must-not', action='store_true', help='also tell FLUX what must not be there'
    )
    parser.add_argument(
        '--layouts', type=Path, help='a folder with a rough layout per page: page-01.png and so on'
    )
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()

    style = json.loads((HERE / 'teaching-pictures.json').read_text())['styles'][args.style]
    pages = json.loads((HERE / 'test-pages.json').read_text())['pages']
    look, layouts = style['look'], {}
    if args.layouts:
        if 'lookOverLayout' not in style:
            parser.error(f'{args.style} has no lookOverLayout in teaching-pictures.json.')
        look = style['lookOverLayout']
        layouts = {n: args.layouts / f'page-{n:02}.png' for n in range(1, len(pages) + 1)}
        if missing := [str(path) for path in layouts.values() if not path.exists()]:
            parser.error(f'No layout: {", ".join(missing)}.')
    painter = Painter.load(quantize=8, model_path=args.model_path, lora_paths=args.lora)
    args.out.mkdir(parents=True, exist_ok=True)
    for seed in args.seeds:
        for number, page in enumerate(pages, 1):
            path = args.out / f'page-{number:02}-seed-{seed}.png'
            if path.exists():
                continue
            parts = [f'{page["scene"]}.', look]
            if layouts:
                parts.insert(0, REDRAW.format(style=args.style))
            if args.trigger:
                parts.insert(0, f'{style["trigger"]}.')
            if args.say_must_not:
                parts.insert(-1, ' '.join(f'No {thing}.' for thing in page['mustNot']))
            began = time.monotonic()
            references = [Image.open(layouts[number])] if layouts else None
            painting = painter.paint(
                ' '.join(parts), seed=seed, size=(1024, 1024), references=references
            )
            unfinished = path.with_suffix('.part.png')
            painting.save(unfinished)
            unfinished.rename(path)
            print(f'{path}  {time.monotonic() - began:.0f} s', flush=True)


if __name__ == '__main__':
    main()
