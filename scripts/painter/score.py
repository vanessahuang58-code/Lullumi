"""Paints the ten test pages, always the same ones, so changes to FLUX can be compared.

python score.py --out scores/before
python score.py --lora crayon.safetensors --trigger --out scores/after

A page is clean when every check in test-pages.json holds. The score is clean first tries out of ten.
"""

import argparse
import json
import time
from pathlib import Path

from painter import Painter

HERE = Path(__file__).parent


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
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()

    style = json.loads((HERE / 'teaching-pictures.json').read_text())['styles'][args.style]
    pages = json.loads((HERE / 'test-pages.json').read_text())['pages']
    painter = Painter.load(quantize=8, model_path=args.model_path, lora_paths=args.lora)
    args.out.mkdir(parents=True, exist_ok=True)
    for seed in args.seeds:
        for number, page in enumerate(pages, 1):
            path = args.out / f'page-{number:02}-seed-{seed}.png'
            if path.exists():
                continue
            parts = [f'{page["scene"]}.', style['look']]
            if args.trigger:
                parts.insert(0, f'{style["trigger"]}.')
            if args.say_must_not:
                parts.insert(-1, ' '.join(f'No {thing}.' for thing in page['mustNot']))
            began = time.monotonic()
            painting = painter.paint(' '.join(parts), seed=seed, size=(1024, 1024))
            unfinished = path.with_suffix('.part.png')
            painting.save(unfinished)
            unfinished.rename(path)
            print(f'{path}  {time.monotonic() - began:.0f} s', flush=True)


if __name__ == '__main__':
    main()
