"""Paints a book page with FLUX.2 klein on a Mac. See README.md.

python paint.py --plan plan.json --style 14 --ref hero.png --seeds 1 2 3 4 --out out/
"""

import argparse
import json
import time
from pathlib import Path

from page_prompt import build, read_recipe
from painter import Painter, save_whole
from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser(description='Paint a book page with FLUX.2 klein.')
    parser.add_argument('--plan', type=Path, required=True)
    parser.add_argument(
        '--style', type=int, required=True, help='number in data/art-styles/styles.json'
    )
    parser.add_argument('--ref', type=Path, nargs='*', default=[])
    parser.add_argument('--start', type=Path, help='a small sketch to paint over')
    parser.add_argument(
        '--strength', type=float, help='how much of the sketch to repaint: 0.6 if not given'
    )
    parser.add_argument('--seeds', type=int, nargs='+', default=[1])
    parser.add_argument('--steps', type=int, default=4)
    parser.add_argument('--width', type=int, default=1024)
    parser.add_argument('--height', type=int, default=1024)
    parser.add_argument('--model-path')
    parser.add_argument('--lora', nargs='*', help='trained style files')
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    if args.strength is not None and not args.start:
        parser.error('--strength needs a sketch: add --start.')
    paths = {seed: args.out / f'seed-{seed}.png' for seed in args.seeds}
    if taken := [str(path) for path in paths.values() if path.exists()]:
        parser.error(f'Already painted: {", ".join(taken)}. Pick another --out folder or seed.')
    plan, recipe = json.loads(args.plan.read_text()), read_recipe(args.style)

    painter = Painter.load(quantize=8, model_path=args.model_path, lora_paths=args.lora)
    prompt = build(plan, recipe, painter.count_tokens)
    if prompt.left_out:
        print('Style lines that did not fit:', ', '.join(prompt.left_out))
    options = {
        'size': (args.width, args.height),
        'steps': args.steps,
        'references': [Image.open(path) for path in args.ref],
    }
    if args.start:
        sketch = Image.open(args.start).convert('RGB')
        options |= {'start': sketch, 'strength': 0.6 if args.strength is None else args.strength}
    args.out.mkdir(parents=True, exist_ok=True)

    for seed, path in paths.items():
        began = time.monotonic()
        save_whole(painter.paint(prompt.text, seed=seed, **options), path)
        print(f'{path}  {time.monotonic() - began:.0f} s')


if __name__ == '__main__':
    main()
