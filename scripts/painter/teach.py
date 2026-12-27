"""Paints candidate pictures for teaching FLUX a style. A person picks the 15 to 40 best.

python teach.py crayon --out teaching/crayon

Run it again to go on after a stop: finished pictures are skipped. Give it words only, never a
reference picture from Gemini, Flow or ChatGPT, since their terms limit training on their pictures.
"""

import argparse
import json
from pathlib import Path

from painter import Painter


def main() -> None:
    plan = json.loads(Path(__file__).with_name('teaching-pictures.json').read_text())
    parser = argparse.ArgumentParser(description='Paint candidate pictures for teaching a style.')
    parser.add_argument('style', choices=plan['styles'])
    parser.add_argument('--seeds', type=int, nargs='+', default=[1, 2])
    parser.add_argument('--size', type=int, default=1024)
    parser.add_argument('--model-path')
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()

    style = plan['styles'][args.style]
    painter = Painter.load(quantize=8, model_path=args.model_path)
    args.out.mkdir(parents=True, exist_ok=True)
    for seed in args.seeds:
        for number, scene in enumerate(plan['scenes'], 1):
            path = args.out / f'{args.style}-{number:02}-seed-{seed}.png'
            if path.exists():
                continue
            painting = painter.paint(
                f'{scene}. {style["look"]}', seed=seed, size=(args.size, args.size)
            )
            unfinished = path.with_suffix('.part.png')
            painting.save(unfinished)
            # The caption names what is in the picture and leaves the look to the trigger word.
            path.with_suffix('.txt').write_text(f'{style["trigger"]}. {scene}.')
            unfinished.rename(path)
            print(path, flush=True)


if __name__ == '__main__':
    main()
