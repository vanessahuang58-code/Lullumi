"""Makes the accessory pictures shown off the child, such as when a present opens.

    python3 scripts/avatar/alone.py RealESRGAN_x4plus_anime_6B.pth

Most accessories look right alone just as they are worn. These don't: the head or the
back hides part of the headphones and the backpack, and the small clips blur when large.
Needs pillow, numpy, scipy, torch and spandrel. The model is a release file of
github.com/xinntao/Real-ESRGAN (v0.2.2.4). Writes assets/avatar/pieces/alone-*.webp;
run prize-colors.py next, for the prizes' colours.
"""

import json
import sys
from pathlib import Path

import numpy as np
import torch
from PIL import Image
from scipy import ndimage
from spandrel import ModelLoader

root = Path(__file__).resolve().parents[2]
pieces = root / "assets/avatar/pieces"
fits = json.loads((root / "src/avatar/pieces.json").read_text())
small = ["star", "heart", "bowtie", "butterfly", "bow", "hibiscus", "starNecklace", "goldChain"]
# These were cut with a rough dark rim, taken in by this many pixels of the grown picture.
rims = {"star": 5, "heart": 9, "bowtie": 7, "bow": 6, "butterfly": 5, "hibiscus": 5}
longest = 560


def piece(kid, name):
    """The plain frame, the first of its picture."""
    image = Image.open(pieces / f"{kid}-{name}.webp").convert("RGBA")
    return image.crop((0, 0, image.width, image.height // (len(fits[name].get("under") or []) + 1)))


def fold(image, x):
    """The left part up to x, and the same turned round for the right."""
    left = image.crop((0, 0, x, image.height))
    whole = Image.new("RGBA", (2 * x, image.height))
    whole.paste(left, (0, 0))
    whole.paste(left.transpose(Image.Transpose.FLIP_LEFT_RIGHT), (x, 0))
    return whole


def headphones():
    image = piece("girl", "headphones")
    solid = np.asarray(image)[..., 3] > 128
    top = np.nonzero(solid.any(1))[0][0]
    return fold(image, int(np.nonzero(solid[top + 1])[0].mean()))


def backpack():
    bag, strap = piece("boy", "backpackBehind"), piece("boy", "backpack")
    strap = strap.crop((0, 0, strap.width // 2, strap.height))
    bag.alpha_composite(strap, (28, 42))
    return fold(bag, 112)


def grow(model, image):
    """Four times the size, with crisp lines."""
    pixels = np.asarray(image).astype(np.float32) / 255
    pixels = np.pad(pixels, ((8, 8), (8, 8), (0, 0)))
    solid = pixels[..., 3] > 0.6
    # Colour runs on past the edge, so nothing dark bleeds in.
    near = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    colour = pixels[..., :3][tuple(near)]
    alpha = np.repeat(pixels[..., 3:], 3, 2)
    with torch.no_grad():
        big = [
            model(torch.from_numpy(p.transpose(2, 0, 1).copy())[None])[0].clamp(0, 1).numpy()
            for p in (colour, alpha)
        ]
    whole = np.concatenate([big[0], big[1].mean(0, keepdims=True)]).transpose(1, 2, 0)
    return Image.fromarray((whole * 255 + 0.5).astype("uint8"), "RGBA")


def trim(image, rim):
    """The same with its edge taken in and smoothed."""
    pixels = np.asarray(image).copy()
    inside = ndimage.distance_transform_edt(pixels[..., 3] > 128)
    smooth = ndimage.gaussian_filter(inside, 4)
    pixels[..., 3] = (np.clip(smooth - rim + 0.5, 0, 1) * 255).astype("uint8")
    return Image.fromarray(pixels, "RGBA")


def main():
    model = ModelLoader().load_from_file(sys.argv[1]).eval()
    made = {"headphones": headphones(), "backpack": backpack()}
    made |= {name: piece("girl", name) for name in small}
    for name, image in made.items():
        image = grow(model, image)
        if name in rims:
            image = trim(image, rims[name])
        image = image.crop(image.getchannel("A").point(lambda a: 255 * (a > 12)).getbbox())
        image.thumbnail((longest, longest), Image.Resampling.LANCZOS)
        image.save(pieces / f"alone-{name}.webp", quality=88, method=6)
        print(name, image.size)


if __name__ == "__main__":
    main()
