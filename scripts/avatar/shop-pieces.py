"""Paints the Lumi shop's own accessories in all their colours (shop-pieces-colors.json).

    python3 scripts/avatar/shop-pieces.py          # needs pillow and numpy

Each accessory is painted once, in shop-pieces/. Both kids wear the same picture;
src/avatar/shop-pieces.json says where it sits on each. A recipe names the hues that change,
part by part, with a colour for each part. Where hues alone leave blotches, a part is a letter:
the red (r) or green (g) of shop-pieces/<name>.parts.webp says which pixels it has (all of them
where that file is missing). A null colour
is the one it was painted in.
Writes assets/avatar/shop/, assets/starring/shop/, src/avatar/shopArt.ts and
src/reader/shopStickers.ts. Look at every picture after a change.
"""

import importlib.util
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

here = Path(__file__).resolve().parent
root = here.parents[1]
painted = here / "shop-pieces"
out = root / "assets/avatar/shop"
stickers = root / "assets/starring/shop"
recipes = json.loads((here / "shop-pieces-colors.json").read_text())

spec = importlib.util.spec_from_file_location("prize_colors", here / "prize-colors.py")
prizes = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prizes)


def area_of(image, points):
    """A soft mask of the part that may change, from corners given as shares of the picture."""
    mask = Image.new("L", image.size)
    ImageDraw.Draw(mask).polygon([(x * image.width, y * image.height) for x, y in points], fill=255)
    return np.asarray(mask.filter(ImageFilter.GaussianBlur(1.5))) / 255


def dyed(image, recipe, colors, parts=None):
    """Each part takes its colour from the painting itself, so one never bleeds into the next."""
    start = np.asarray(image).astype(float)
    done = start.copy()
    area = area_of(image, recipe["area"])[..., None] if "area" in recipe else 1
    if "except" in recipe:
        area = area * (1 - area_of(image, recipe["except"])[..., None])
    for hues, color in zip(recipe["parts"], colors):
        if hues in ("r", "g"):
            part = {"hues": "all", "inkOnly": recipe.get("inkOnly", False)}
            if parts is not None:
                part = {"mask": parts["rg".index(hues)]}
        else:
            part = {"hues": hues, "inkOnly": recipe.get("inkOnly", False)}
        if not (prizes.cover(start[..., :3] / 255, part)[start[..., 3] > 230] > 0.8).any():
            continue
        done += (np.asarray(prizes.dye(image, part, color)).astype(float) - start) * area
    return Image.fromarray(np.clip(done + 0.5, 0, 255).astype("uint8"), "RGBA")


def tiled(image, colors):
    """Square tiles that follow the crown's curve, lit as the plain cloth is."""
    pixels = np.asarray(image).astype(float) / 255
    height, width = pixels.shape[:2]
    y, x = np.mgrid[:height, :width] / width
    # Rings and spokes round a point under the beret bend the rows the way the cloth bends.
    reach = np.hypot(x - 0.62, (y - 1.02) * 1.04)
    turn = np.arctan2(y - 1.02, x - 0.62)
    across, down = turn * 8.2, reach * 11
    first = (np.floor(across) + np.floor(down)) % 2 == 0
    seam = np.clip((0.5 - np.maximum(np.abs(across % 1 - 0.5), np.abs(down % 1 - 0.5))) * 22, 0, 1)
    whole = [np.asarray(prizes.dye(image, {"hues": "all"}, c)).astype(float) for c in colors]
    done = np.where(first[..., None], whole[0], whole[1])
    done[..., :3] *= (0.86 + 0.14 * seam)[..., None]
    return Image.fromarray(np.clip(done + 0.5, 0, 255).astype("uint8"), "RGBA")


def lining(image, ends):
    """The inside of a hat, seen past the head: what lies between its rim's two ends, in shade."""
    pixels = np.asarray(image).astype(float)
    height, width = pixels.shape[:2]
    solid = Image.fromarray((pixels[..., 3] > 200).astype("uint8") * 255)
    for thin in (ImageFilter.MinFilter(9), ImageFilter.MaxFilter(9)):  # Whiskers and ribbons are no rim.
        solid = solid.filter(thin)
    mask = np.asarray(solid) > 0
    lowest = np.where(mask.any(0), height - 1 - mask[::-1].argmax(0), -1)
    lowest[: int(ends[0] * width)] = lowest[int(ends[1] * width) :] = -1
    # The line under the hat, from end to end, like a string pulled tight below it.
    string = []
    for point in ((x, y) for x, y in enumerate(lowest) if y >= 0):
        while len(string) > 1 and turns_up(string[-2], string[-1], point):
            string.pop()
        string.append(point)
    xs, ys = zip(*string)
    line = np.interp(np.arange(width), xs, ys)
    y = np.arange(height)[:, None]
    rim = (y > lowest - 0.06 * width) & (y <= lowest) & (pixels[..., 3] > 200)
    shade = np.median(pixels[rim][:, :3], 0) * 0.5
    inside = (line - lowest > 3) & (lowest >= 0) & (y > lowest - 0.05 * width) & (y < line - 1)
    alpha = Image.fromarray((inside * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1))
    done = np.empty((height, width, 4), "uint8")
    done[..., :3] = shade + 0.5
    done[..., 3] = alpha
    return Image.fromarray(done, "RGBA")


def turns_up(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) >= (b[1] - a[1]) * (c[0] - a[0])


def paint(job):
    source, recipe, colors, file, lined = job
    image = Image.open(source).convert("RGBA")
    if "tiles" in recipe:
        image = tiled(image, colors)
    elif colors:
        letters = source.with_suffix(".parts.webp")
        parts = None
        if letters.exists():
            parts = np.moveaxis(np.asarray(Image.open(letters).convert("RGB")) / 255, -1, 0)
        image = dyed(image, recipe, colors, parts)
    if lined:
        lining(image, recipe["lined"]).save(lined, quality=80, alpha_quality=90, method=6)
    image.save(file, quality=88, alpha_quality=90, method=6)


# On a sticker the head faces us, so what sits on the girl's turned head is set upright.
sticker_size = (540, 588)
sticker_scale = 1.5


def upright(files, places, shrink):
    drawing = Image.new("RGBA", sticker_size)
    for name, (x, y, w, h, turn) in zip(files, places):
        art = Image.open(name).convert("RGBA")
        size = sticker_scale * shrink
        scale = w * size / art.width
        angle = np.radians(turn + 18)
        # From the girl's head to the sticker's: the middle of one goes to the middle of the other.
        cos, sin = np.cos(np.radians(18)), np.sin(np.radians(18))
        dx, dy = (x + w / 2 - 190) * size, (y + h / 2 - 60) * size
        # A shrunk one still sits as low on the head.
        cx = 277 + dx * cos - dy * sin
        cy = 235 + 60 * (1 - shrink) + dx * sin + dy * cos
        a, b = np.cos(angle) / scale, np.sin(angle) / scale
        back = (a, b, art.width / 2 - a * cx - b * cy, -b, a, art.height / 2 + b * cx - a * cy)
        drawing.alpha_composite(art.transform(sticker_size, Image.AFFINE, back, Image.BICUBIC))
    return drawing


def sticker(job):
    """The accessory for the books where the child is a sticker: its white paper, then the drawing."""
    files, places, file = job
    width, height = sticker_size
    for shrink in np.arange(1, 0.6, -0.04):  # A tall one shrinks until it fits.
        drawing = upright(files, places, shrink)
        left, top, right, bottom = drawing.getbbox()
        if left > 24 and top > 24 and right < width - 24 and bottom < height - 24:
            break
    solid = drawing.getchannel("A").point(lambda a: 255 if a > 90 else 0)
    paper = solid.filter(ImageFilter.MaxFilter(33)).filter(ImageFilter.GaussianBlur(5))
    paper = paper.point(lambda a: max(0, min(255, (a - 118) * 16)))
    sheet = Image.new("RGBA", (width, height * 2))
    shade = Image.new("RGBA", sticker_size, (60, 50, 90, 0))
    shade.putalpha(paper.filter(ImageFilter.GaussianBlur(4)).point(lambda a: a * 28 // 100))
    sheet.alpha_composite(shade, (0, 4))
    white = Image.new("RGBA", sticker_size, "white")
    white.putalpha(paper)
    sheet.alpha_composite(white)
    sheet.alpha_composite(drawing, (0, height))
    sheet.save(file, quality=82, alpha_quality=88, method=6)


def main():
    out.mkdir(parents=True, exist_ok=True)
    jobs, art = [], {}
    places = json.loads((root / "src/avatar/shop-pieces.json").read_text())
    stickers.mkdir(parents=True, exist_ok=True)
    pages, worn = [], {}
    for name, recipe in recipes.items():
        frames = recipe.get("frames", [name, *recipe.get("with", [])])
        for color, colors in recipe["colors"].items():
            for frame in frames:
                words = [prizes.slug(frame), prizes.slug(color)]
                file = out / f"{'-'.join(words)}.webp"
                lined = out / f"{prizes.slug(frame)}behind-{prizes.slug(color)}.webp"
                if recipe.get("lined") and frame == name:
                    art[f"{frame}Behind:{color}"] = lined.name
                else:
                    lined = None
                source = painted / f"{recipe.get('tiles', frame)}.webp"
                jobs.append((source, recipe, colors, file, lined))
                art[f"{frame}:{color}"] = file.name
            parts = [f"{frames[0]}Behind", *frames] if f"{frames[0]}Behind" in places else frames
            parts = list(dict.fromkeys(parts))
            page = stickers / f"{prizes.slug(name)}-{prizes.slug(color)}.webp"
            pages.append(
                (
                    [out / art[f"{part}:{color}"] for part in parts],
                    [places[recipe.get("tiles", part)]["girl"] for part in parts],
                    page,
                )
            )
            worn[f"{frames[0]}:{color}"] = page.name
    for old in {f.name for f in out.glob("*.webp")} - set(art.values()):
        (out / old).unlink()
    with ProcessPoolExecutor() as pool:
        list(pool.map(paint, jobs))
        list(pool.map(sticker, pages))
    for old in {f.name for f in stickers.glob("*.webp")} - set(worn.values()):
        (stickers / old).unlink()

    def variable(file):
        first, *rest = file[:-5].split("-")
        return first + "".join(word.capitalize() for word in rest)

    (root / "src/reader/shopStickers.ts").write_text(
        "// Made by scripts/avatar/shop-pieces.py. Do not edit by hand.\n"
        + "".join(
            f"import {variable(f)} from '@/assets/starring/shop/{f}';\n" for f in sorted(worn.values())
        )
        + "\n/** Each of the shop's own accessories as a sticker drawing, by its frame and colour. */\n"
        + "export const shopStickers: Readonly<Record<string, number>> = {\n"
        + "".join(f"  '{key}': {variable(f)},\n" for key, f in worn.items())
        + "};\n"
    )
    (root / "src/avatar/shopArt.ts").write_text(
        "// Made by scripts/avatar/shop-pieces.py. Do not edit by hand.\n"
        + "".join(f"import {variable(f)} from '@/assets/avatar/shop/{f}';\n" for f in sorted(art.values()))
        + "\n/** Each picture of the shop's own accessories, by its frame and colour. */\n"
        + "export const shopArt: Readonly<Record<string, number>> = {\n"
        + "".join(f"  '{key}': {variable(f)},\n" for key, f in art.items())
        + "};\n"
    )
    print(len(art), "pictures")


if __name__ == "__main__":
    main()
