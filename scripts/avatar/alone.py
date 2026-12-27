"""Makes the accessory pictures shown off the child, such as when a present opens.

    python3 scripts/avatar/alone.py RealESRGAN_x4plus_anime_6B.pth

The pieces worn on the child, whole and crisp enough to show large. The head or the back
hides part of the headphones and the backpack, so those are made whole here, and the worn
chain is too plain, so it is painted anew in each metal.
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
from scipy.spatial import cKDTree
from spandrel import ModelLoader
from witch_hat import shape

root = Path(__file__).resolve().parents[2]
pieces = root / "assets/avatar/pieces"
fits = json.loads((root / "src/avatar/pieces.json").read_text())
plain = ["star", "heart", "bowtie", "butterfly", "bow", "hibiscus", "starNecklace", "cap"]
plain += ["beanie", "crown", "royal", "tiara", "topHat", "velvet", "knot", "bunny", "kitty"]
plain += ["bearEars", "foxEars", "scarf"]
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


def backed(name, behind, front=None, box=None):
    """A piece with the part of it that goes behind the head."""
    front, box = front or piece("girl", name), box or fits[name]["girl"]
    back, place = piece("girl", behind), fits[behind]["girl"]
    left, top = min(box[0], place[0]), min(box[1], place[1])
    right = max(box[0] + box[2], place[0] + place[2])
    bottom = max(box[1] + box[3], place[1] + place[3])
    scale = front.width / box[2]
    whole = Image.new("RGBA", (round((right - left) * scale), round((bottom - top) * scale)))
    for image, (x, y, w, h) in ((back, place), (front, box)):
        layer = Image.new("RGBA", whole.size)
        layer.paste(
            image.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS),
            (round((x - left) * scale), round((y - top) * scale)),
        )
        whole.alpha_composite(layer)
    return whole


def witch():
    x, y, w, h = fits["midnight"]["girl"]
    hat = piece("girl", "midnight")
    pointed, added = shape("girl", hat)
    added *= h / hat.height
    return backed("midnight", "midnightBehind", pointed, (x, y - added, w, h + added))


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


# Each metal from its deepest shadow to its brightest shine, with the ink round it. The
# shadows lean to the violet of the night sky and the light to the gold of the glow.
metals = {
    "": ("#3b1a2e", "#7a3f2a", "#c07a2c", "#eab04a", "#ffdd8a", "#fffbe6"),
    "-silver": ("#2b2447", "#56517a", "#9497b3", "#c8ccda", "#edeff6", "#ffffff"),
    "-rose-gold": ("#42204a", "#8c4a62", "#cb7c7c", "#eeab9d", "#ffd6c6", "#fff6ee"),
}


def link(metal, way, scale, rng):
    """One oval link lying along `way`, lit from the top left like the rest of the art."""
    width, height, tube = 78, 102, 24
    side = int((height + tube) * scale)
    y, x = (np.mgrid[0:side, 0:side] + 0.5) / scale - side / scale / 2
    spots = np.stack([x.ravel(), y.ravel()], 1)
    turn = np.linspace(0, 2 * np.pi, 720, endpoint=False)
    middle = np.outer(np.sin(turn) * (height - tube) / 2, way)
    middle += np.outer(np.cos(turn) * (width - tube) / 2, (-way[1], way[0]))
    far, near = cKDTree(middle).query(spots)
    out = (spots - middle[near]) / (tube / 2)
    edge = (far / (tube / 2)).reshape(side, side)
    up = np.sqrt(np.clip(1 - edge**2, 0, 1))
    lit = (out @ (-0.5, -0.65)).reshape(side, side) + 0.57 * up
    # The brush: the bands of light waver a little.
    lit += 0.045 * ndimage.gaussian_filter(rng.standard_normal((side, side)), 3 * scale) * 10 * scale
    # Light coming back up from the glow below, as on real metal.
    back = (out @ (0.45, 0.75)).reshape(side, side)
    tone = np.interp(lit, (-0.4, -0.1, 0.22, 0.48, 0.63, 0.77, 0.84), (0.7, 1, 1.5, 2.7, 3.2, 3.7, 5))
    tone += 1.5 * np.exp(-(((back - 0.62) / 0.13) ** 2))
    ink, *_ = palette = np.array([[int(c[i : i + 2], 16) for i in (1, 3, 5)] for c in metals[metal]])
    colour = np.stack([np.interp(tone, range(6), palette[:, c]) for c in range(3)], -1)
    line = np.clip((edge - 0.8) / 0.1, 0, 1)[..., None]
    colour += (ink - colour) * line
    alpha = np.clip((1 - edge) * tube / 2 * scale, 0, 1)[..., None] * 255
    return Image.fromarray(np.concatenate([colour, alpha], 2).astype("uint8"), "RGBA")


def lay(whole, piece, scale, skip=0):
    """Puts a piece on top, with its soft shadow on what is under it, but not on `skip`."""
    under = np.asarray(whole.getchannel("A")).astype(float) / 255 * (1 - skip)
    shade = ndimage.gaussian_filter(np.asarray(piece.getchannel("A")).astype(float), 3.2 * scale)
    shadow = np.zeros((*under.shape, 4), "uint8")
    shadow[..., :3] = (38, 22, 66)
    shadow[..., 3] = np.clip(shade * 0.8, 0, 255) * under
    whole.alpha_composite(Image.fromarray(shadow, "RGBA"))
    whole.alpha_composite(piece)


def chain(metal):
    """A chain hanging in a full U, each link hooked through the next."""
    scale, size, apart = 2, (540, 580), 63
    rng = np.random.default_rng(7)
    t = np.linspace(-1, 1, 4000)
    path = np.stack([270 + 192 * np.sin(t * np.pi / 2), 64 + 430 * np.cos(t * np.pi / 2) ** 0.85], 1)
    along = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(path, axis=0).T))])
    at = np.linspace(0, along[-1], int(along[-1] // apart) + 1)
    places = np.stack([np.interp(at, along, path[:, i]) for i in (0, 1)], 1)
    ways = np.gradient(places, axis=0)
    ways /= np.hypot(*ways.T)[:, None]
    canvas = tuple(side * scale for side in size)
    whole, links = Image.new("RGBA", canvas), []
    for place, way in zip(places, ways):
        layer = Image.new("RGBA", canvas)
        one = link(metal, way, scale, rng)
        layer.paste(one, tuple(int(c * scale - one.width / 2) for c in place))
        links.append(layer)
        lay(whole, layer, scale)
    # On one side of the path each link goes back over the next, so they hook together.
    y, x = np.mgrid[0 : canvas[1], 0 : canvas[0]] / scale
    for i in range(len(links) - 1):
        middle, way = (places[i] + places[i + 1]) / 2, ways[i] + ways[i + 1]
        way = way / np.hypot(*way)
        side = (y - middle[1]) * way[0] - (x - middle[0]) * way[1]
        ahead = (x - middle[0]) * way[0] + (y - middle[1]) * way[1]
        patch = np.asarray(links[i]).copy()
        own = patch[..., 3] / 255
        # Fades out where nothing crosses, so no seam shows.
        part = np.clip(side / 6 + 0.5, 0, 1) * np.clip((apart * 0.62 - np.abs(ahead)) / 7, 0, 1)
        patch[..., 3] = patch[..., 3] * part
        lay(whole, Image.fromarray(patch, "RGBA"), scale, skip=own)
    return whole.resize(size, Image.Resampling.LANCZOS)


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
    made |= {name: backed(name, f"{name}Behind") for name in ("straw", "midnight")}
    made["witch"] = witch()
    made |= {name: Image.open(pieces / f"{name}.webp").convert("RGBA") for name in ("handbag", "purse")}
    made |= {name: piece("girl", name) for name in plain}
    for name, image in made.items():
        if max(image.size) > longest:
            image.thumbnail((longest, longest), Image.Resampling.LANCZOS)
        image = grow(model, image)
        if name in rims:
            image = trim(image, rims[name])
        image = image.crop(image.getchannel("A").point(lambda a: 255 * (a > 12)).getbbox())
        image.thumbnail((longest, longest), Image.Resampling.LANCZOS)
        image.save(pieces / f"alone-{name}.webp", quality=88, method=6)
        print(name, image.size)
    for metal in metals:
        image = chain(metal)
        file = pieces / f"alone-goldChain{metal}.webp"
        image.crop(image.getbbox()).save(file, quality=90, method=6)


if __name__ == "__main__":
    main()
