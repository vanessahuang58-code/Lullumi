"""Paints or repairs a book page with FLUX.2 klein on a Mac. See README.md.

python paint.py page --plan plan.json --style 14 --ref hero.png --seeds 1 2 3 4 --out out/
python paint.py redraw --plan plan.json --style 14 --start out/seed-3.png --seeds 1 --out out/
python paint.py repair --page page.png --mask hand.png --prompt "..." --seeds 1 2 3 --out out/
"""

import argparse
import json
import time
from pathlib import Path

from page_prompt import build, read_recipe
from painter import Painter
from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser(description='Paint or repair a book page with FLUX.2 klein.')
    commands = parser.add_subparsers(dest='command', required=True)

    page = commands.add_parser('page', help='paint a page from its plan')
    redraw = commands.add_parser('redraw', help='paint a small sketch again, larger and finer')
    for command in (page, redraw):
        command.add_argument('--plan', type=Path, required=True)
        command.add_argument(
            '--style', type=int, required=True, help='number in data/art-styles/styles.json'
        )
        command.add_argument('--width', type=int, default=1024)
        command.add_argument('--height', type=int, default=1024)
    page.add_argument('--no-places', action='store_true', help='ignore the boxes in the plan')
    redraw.add_argument('--start', type=Path, required=True)

    repair = commands.add_parser('repair', help='repaint one spot, zoomed in')
    repair.add_argument('--page', type=Path, required=True)
    repair.add_argument('--mask', type=Path, required=True, help='white where to repaint')
    repair.add_argument('--prompt', required=True)
    repair.add_argument('--margin', type=float, default=0.5)

    for command in (page, redraw, repair):
        command.add_argument('--ref', type=Path, nargs='*', default=[])
        command.add_argument('--seeds', type=int, nargs='+', default=[1])
        command.add_argument('--steps', type=int, default=4)
        command.add_argument('--model-path')
        command.add_argument('--lora', nargs='*', help='trained style files')
        command.add_argument('--out', type=Path, required=True)
    for command, strength in ((redraw, 0.6), (repair, 1.0)):
        command.add_argument('--strength', type=float, default=strength)

    args = parser.parse_args()
    painter = Painter.load(quantize=8, model_path=args.model_path, lora_paths=args.lora)
    references = [Image.open(path).convert('RGB') for path in args.ref]
    args.out.mkdir(parents=True, exist_ok=True)

    if args.command == 'repair':
        picture, mask = Image.open(args.page), Image.open(args.mask)

        def paint(seed):
            return painter.repair(
                picture,
                mask,
                args.prompt,
                seed=seed,
                references=references,
                steps=args.steps,
                strength=args.strength,
                margin=args.margin,
            )
    else:
        prompt = build(
            json.loads(args.plan.read_text()), read_recipe(args.style), painter.count_tokens
        )
        if prompt.left_out:
            print('Style lines that did not fit:', ', '.join(prompt.left_out))
        extra = {}
        if args.command == 'redraw':
            extra = {'start': Image.open(args.start).convert('RGB'), 'strength': args.strength}
        elif not args.no_places:
            extra = {'places': prompt.places}

        def paint(seed):
            return painter.paint(
                prompt.page,
                seed=seed,
                size=(args.width, args.height),
                steps=args.steps,
                references=references,
                **extra,
            )

    for seed in args.seeds:
        began = time.monotonic()
        path = args.out / f'{args.command}-seed-{seed}.png'
        paint(seed).save(path)
        print(f'{path}  {time.monotonic() - began:.0f} s')


if __name__ == '__main__':
    main()
