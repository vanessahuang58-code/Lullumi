"""Paints the prizes and the Lumi shop's things: the builder's own pieces in new colours (prize-colors.json).

    python3 scripts/avatar/prize-colors.py          # needs pillow and numpy

Only the cloth, fur or metal changes; gold stars, gems and the ink stay as painted.
A colour is a hex value, "galaxy" (a starry night sky) or "rainbow". Fire hair, neon
strands and the energy crown are light, not cloth, so `glows` gives them new hues.
Writes assets/avatar/prizes/, assets/avatar/glows/, src/avatar/prizeArt.ts and
src/avatar/glowArt.ts. Look at every picture after
a change: a hue range that is a little off leaves a patch of the old colour.
"""

import json
import os
import re
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")  # One picture per process is faster.

import numpy as np
from PIL import Image, ImageFilter
from witch_hat import shape

root = Path(__file__).resolve().parents[2]
pieces = root / "assets/avatar/pieces"
kids = root / "assets/avatar/kids"
out = root / "assets/avatar/prizes"
recipes = json.loads((Path(__file__).parent / "prize-colors.json").read_text())

to_lms = np.array(
    [
        [0.4122214708, 0.5363325363, 0.0514459929],
        [0.2119034982, 0.6806995451, 0.1073969566],
        [0.0883024619, 0.2817188376, 0.6299787005],
    ]
)
to_lab = np.array(
    [
        [0.2104542553, 0.7936177850, -0.0040720468],
        [1.9779984951, -2.4285922050, 0.4505937099],
        [0.0259040371, 0.7827717662, -0.8086757660],
    ]
)


def oklab(rgb):
    linear = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    return np.cbrt(linear @ to_lms.T) @ to_lab.T


def srgb(lab):
    linear = np.clip((lab @ np.linalg.inv(to_lab).T) ** 3 @ np.linalg.inv(to_lms).T, 0, 1)
    return np.where(linear <= 0.0031308, linear * 12.92, 1.055 * linear ** (1 / 2.4) - 0.055)


def smooth(x, low, high):
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def hsv(rgb):
    high, low = rgb.max(-1), rgb.min(-1)
    spread = np.maximum(high - low, 1e-6)
    r, g, b = np.moveaxis(rgb, -1, 0)
    hue = np.where(
        high == r,
        ((g - b) / spread) % 6,
        np.where(high == g, (b - r) / spread + 2, (r - g) / spread + 4),
    )
    return hue * 60, (high - low) / np.maximum(high, 1e-6), high


def cover(rgb, recipe):
    """How much of each pixel takes the new colour, from 0 to 1."""
    if "mask" in recipe:
        return recipe["mask"]
    hue, saturation, value = hsv(rgb)
    hues = recipe["hues"]
    if hues == "all":
        part = np.ones_like(hue)
    elif hues == "dark":  # Black leather, but not its gold.
        part = 1 - smooth(saturation, 0.3, 0.45) * smooth(value, 0.3, 0.45)
    else:
        start, end = hues
        span = (end - start) % 360
        into = (hue - start) % 360
        edge = np.minimum(into, span - into)
        part = np.where(into <= span, smooth(edge, 0, 12), 0)
        if recipe.get("held"):  # A drink: its clear cup, dark pearls and ink stay as painted.
            return part * smooth(value, 0.45, 0.65) * smooth(saturation, 0.05, 0.2)
        # Near-grey and near-black pixels have no real hue: ink and shadow go with the cloth.
        # `inkOnly` keeps pale grey as painted, for a garment beside another colour.
        grey = 1 - smooth(saturation * value, 0.03, 0.09)
        part = np.maximum(part, grey * (value < 0.25) if recipe.get("inkOnly") else grey)
    if recipe.get("keepPink"):
        pink = smooth(np.minimum((hue + 40) % 360, 70 - (hue + 40) % 360), 0, 10)
        part = part * (1 - pink * smooth(saturation, 0.16, 0.3) * smooth(value, 0.55, 0.7))
    return part


def noise(shape, cells, seed):
    """Soft clouds from 0 to 1."""
    small = np.random.default_rng(seed).random((cells, cells))
    cloud = Image.fromarray((small * 255).astype("uint8")).resize(shape[::-1], Image.BICUBIC)
    return np.asarray(cloud) / 255


def ramp(at, colors):
    """The colour at each place from 0 to 1 along a row of colours, in OKLab."""
    stops = oklab(np.array([[int(c[i : i + 2], 16) / 255 for i in (1, 3, 5)] for c in colors]))
    places = np.linspace(0, 1, len(colors))
    return np.stack([np.interp(at, places, stops[:, i]) for i in range(3)], -1)


rainbow = ("#F2788F", "#F7A15A", "#F8D35E", "#86D68C", "#67B9F0", "#9B8BEE", "#E58AD6")
night = ("#232A6B", "#3A2F86", "#6A3FA6", "#A8519F", "#3B4AA0")


def target_colors(color, shape):
    if color == "rainbow":
        x = np.broadcast_to(np.linspace(0, 1, shape[1]), shape)
        return ramp(x, rainbow)
    if color == "galaxy":
        cloud = 0.65 * noise(shape, 5, 7) + 0.35 * noise(shape, 11, 8)
        return ramp(smooth(cloud, 0.15, 0.85), night)
    return ramp(np.zeros(shape), (color, color))


def stars(shape):
    """Little stars, a few of them with four points, as light from 0 to 1."""
    y, x = np.mgrid[: shape[0], : shape[1]]
    light = np.zeros(shape)
    random = np.random.default_rng(3)
    for i in range(shape[0] * shape[1] // 1100):
        cy, cx = random.random(2) * shape
        r = random.uniform(1, 2)
        dy, dx = np.abs(y - cy), np.abs(x - cx)
        spot = np.exp(-(dx**2 + dy**2) / r**2)
        if i % 5 == 0:
            spot = np.maximum(spot, np.clip(1.1 - np.sqrt(dx / 9) - np.sqrt(dy / 9), 0, 1) * 1.4)
        light = np.maximum(light, spot)
    return np.clip(light, 0, 1)


def dye_held(sheet, recipe, color):
    """A thing in a hand: only the last of its four frames shows it, with the hand's shade."""
    height = sheet.height // 4
    skin, thing = (
        sheet.crop((0, i * height, sheet.width, (i + 1) * height)) for i in (2, 3)
    )
    dyed = dye(thing, recipe, color)
    dyed.paste(thing, (0, 0), skin.getchannel("A"))
    sheet = sheet.copy()
    sheet.paste(dyed, (0, 3 * height))
    return sheet


def dye(image, recipe, color):
    pixels = np.asarray(image).astype(float) / 255
    rgb, alpha = pixels[..., :3], pixels[..., 3]
    part = cover(rgb, recipe)
    lab = oklab(rgb)
    light = lab[..., 0]
    solid = (alpha > 0.9) & (part > 0.8)
    middle = np.median(light[solid & (light > 0.22)])
    target = np.moveaxis(target_colors(color, light.shape), -1, 0)
    # Shadows darken with the painting's; highlights keep their share of the way to white.
    shade = light / middle
    new_light = np.where(
        light <= middle,
        target[0] * shade ** 0.9,
        target[0] + (0.985 - target[0]) * np.clip((light - middle) / (1 - middle), 0, 1),
    )
    strength = np.clip(new_light / target[0], 0, 1) * np.clip(
        1 - (new_light - target[0]) / (1.02 - target[0]), 0, 1
    )
    new = np.stack([new_light, target[1] * strength, target[2] * strength], -1)
    mixed = lab + (new - lab) * part[..., None]
    if color == "galaxy":
        shine = (stars(light.shape) * part * smooth(light, middle * 0.5, middle * 0.8))[..., None]
        mixed = mixed + (oklab(np.array([1, 0.96, 0.82])) - mixed) * shine
    painted = np.concatenate([np.clip(srgb(mixed), 0, 1), alpha[..., None]], -1)
    return Image.fromarray((painted * 255 + 0.5).astype("uint8"), "RGBA")


# How each material takes the light when a prize is shown large: how round it looks, how
# bright it shines and how much the glow warms it from below. Cloth and fur are the rest.
cloth = (0.55, 0.12, 0.5)
materials = {
    **dict.fromkeys(["crown", "royal", "tiara", "star", "heart", "starNecklace"], (1, 1, 0.8)),
    **dict.fromkeys(["handbag", "headphones", "butterfly"], (0.8, 0.5, 0.55)),
    "purse": (0.6, 0.15, 0.4),
    **dict.fromkeys(["bow", "bowtie", "velvet", "topHat", "knot"], (0.65, 0.28, 0.5)),
}


def polish(image, material):
    """Light from the top left, night-violet shadows and a warm edge, over the painting."""
    depth, shine, warmth = material
    # The light spreads a little past the edge while it is worked out.
    room = 40
    big = Image.new("RGBA", (image.width + 2 * room, image.height + 2 * room))
    big.paste(image, (room, room))
    pixels = np.asarray(big).astype(float) / 255
    rgb, alpha = pixels[..., :3], pixels[..., 3]
    solid = Image.fromarray((alpha * 255).astype("uint8"))

    def soft(picture, reach):
        return np.asarray(picture.filter(ImageFilter.GaussianBlur(reach))).astype(float) / 255

    # A blurred cut-out slopes like a rounded thing: which way it slopes catches the light.
    lit = np.zeros_like(alpha)
    for reach, part in ((5, 0.3), (12, 0.35), (28, 0.35)):
        down, across = np.gradient(soft(solid, reach) * reach)
        lit += part * (across * 0.6 + down * 0.8) * 2.5
    light = rgb @ (0.3, 0.59, 0.11)
    # Ink stays ink, and a soft shadow stays a shadow.
    ink = 0.28 if shine == 1 else 0.1
    fill = smooth(light, ink, ink + 0.22) * smooth(alpha, 0.6, 0.95)
    violet, cream, gold = np.array([(74, 48, 130), (255, 248, 226), (255, 190, 92)]) / 255
    shade = (np.clip(-lit, 0, 0.8) * depth * fill)[..., None]
    rgb = rgb * (1 - shade) + rgb * (violet * 0.75 + 0.1) * shade
    raised = (np.clip(lit, 0, 0.7) * depth * 0.55 * fill)[..., None]
    rgb = 1 - (1 - rgb) * (1 - cream * raised)
    # The painting's own light places shine out.
    own = Image.fromarray((np.clip(light, 0, 1) * alpha * 255).astype("uint8"))
    around = soft(own, 22) / np.maximum(soft(solid, 22), 0.05)
    gleam = smooth(light - around, 0.04, 0.26) * smooth(lit, -0.25, 0.25) * shine * fill
    rgb = 1 - (1 - rgb) * (1 - cream * gleam[..., None] * 0.75)
    if shine == 1:
        # Metal mirrors what is round it: a dark band, then a bright one next to it.
        down, across = np.gradient(soft(solid, 7) * 7 + soft(own, 4) * 5)
        turned = (across * 0.6 + down * 0.8) * 2.5

        def band(middle, wide):
            return np.exp(-(((turned - middle) / wide) ** 2)) * fill

        rgb = rgb * (1 - (1 - violet * 0.9) * (band(-0.3, 0.16) * 0.55)[..., None])
        rgb = 1 - (1 - rgb) * (1 - cream * (band(0.42, 0.2) * 0.8)[..., None])
    # The gold glow behind it comes round the lower right edge.
    edge = np.clip(1 - soft(solid, 7), 0, 0.5) * 2 * np.clip(-lit * 3, 0, 1) * fill * warmth
    rgb = 1 - (1 - rgb) * (1 - gold * edge[..., None] * 0.8)
    done = np.concatenate([np.clip(rgb, 0, 1), alpha[..., None]], -1)
    whole = Image.fromarray((done * 255 + 0.5).astype("uint8"), "RGBA")
    return whole.crop((room, room, room + image.width, room + image.height))


def paint(job):
    source, kid, recipe, color, file = job
    image = Image.open(source).convert("RGBA")
    if source.name == file.name:  # alone.py painted it in this colour already.
        image.save(file, quality=90, method=6)
        return
    if kid == "alone":
        material = materials.get(file.name.split("-")[1], cloth)
        polish(dye(image, recipe, color), material).save(file, quality=88, method=6)
        return
    if "-witch-" in file.name:
        image, _ = shape(kid, image)
    (dye_held if source.stem.startswith("held-") else dye)(image, recipe, color).save(file, quality=88, method=4)


# Each new light: hues in degrees, from its brightest part to its darkest, how much
# lighter it gets, and how much more vivid.
glows = {
    "fire": {"Blue": ((215, 262), 0.02, 1), "Rainbow": ("rainbow", 0.07, 1.1)},
    "neon": {"Pink": ((350, 350), 0.12, 1), "Gold": ((88, 70), 0.24, 1)},
    "energy": {"Violet": ((325, 295), -0.12, 2.6)},
}


def glow(job):
    source, (hues, lift, vivid), file, frames = job
    image = Image.open(source).convert("RGBA")
    pixels = np.asarray(image).astype(float) / 255
    lab = oklab(pixels[..., :3])
    light = np.clip(lab[..., 0] + lift, 0, 1)
    chroma = np.hypot(lab[..., 1], lab[..., 2])
    if hues == "rainbow":
        height, width = light.shape
        x = np.linspace(0, 1, width)[None, :]
        y = (np.arange(height) % (height / frames) / (height / frames))[:, None]
        colors = ramp(np.clip(0.75 * x + 0.25 * y, 0, 1), rainbow)
        hue = np.arctan2(colors[..., 2], colors[..., 1])
    else:
        bright, dark = hues
        hue = np.radians(dark + (bright - dark) * smooth(light, 0.5, 0.9))
    # Few blues and violets are as vivid as fire: easing it keeps the shading instead of clipping it.
    chroma = np.minimum(chroma * vivid, 0.17)
    new = srgb(np.stack([light, chroma * np.cos(hue), chroma * np.sin(hue)], -1))
    painted = np.concatenate([np.clip(new, 0, 1), pixels[..., 3:]], -1)
    Image.fromarray((painted * 255 + 0.5).astype("uint8"), "RGBA").save(file, quality=82, method=4)


def glow_art(pool):
    """New colours for fire hair, for every hairstyle, and for neon strands and the energy crown."""
    folder = root / "assets/avatar/glows"
    folder.mkdir(parents=True, exist_ok=True)
    layers = json.loads((root / "src/avatar/kid-layers.json").read_text())
    jobs, imports, art = [], [], {}

    def add(source, light, color, frames=1):
        file = f"{source.parent.name}-{source.stem}-{slug(color)}.webp"
        jobs.append((source, glows[light][color], folder / file, frames))
        words = file[:-5].split("-")
        variable = words[0] + "".join(w[0].upper() + w[1:] for w in words[1:])
        imports.append(f"import {variable} from '@/assets/avatar/glows/{file}';")
        return variable

    for light, sheets in (("fire", ("",)), ("neon", ("", "-hat"))):
        for color in glows[light]:
            for sheet in sheets:
                key = f"{light}{'UnderHat' if sheet else ''}:{color}"
                art[key] = {}
                for kid in ("girl", "boy"):
                    styles = [
                        root / f"assets/avatar/kids/{kid}/{light}-{slug(hair)}{sheet}.webp"
                        for hair in layers[kid]["hair"]
                    ]
                    art[key][kid] = [
                        add(f, light, color, 7) if f.exists() else "undefined" for f in styles
                    ]
    crown = {
        color: (
            add(pieces / "energyStar.webp", "energy", color),
            add(pieces / "energy.webp", "energy", color),
        )
        for color in glows["energy"]
    }
    list(pool.map(glow, jobs))
    lines = [
        f"  '{key}': {{\n"
        + "".join(f"    {kid}: [{', '.join(names)}],\n" for kid, names in kids.items())
        + "  },"
        for key, kids in art.items()
    ]
    crowns = [
        f"  'energy:{color}': {star},\n  'energyBehind:{color}': {behind},"
        for color, (star, behind) in crown.items()
    ]
    (root / "src/avatar/glowArt.ts").write_text(
        "// Made by scripts/avatar/prize-colors.py. Do not edit by hand.\n"
        + "\n".join(sorted(imports))
        + "\n\nimport type { Kid } from './options';\n\n"
        + "/** Fire and neon in new colours: a sheet for each hairstyle, in the order of `kidLayers`. */\n"
        + "export const glowHair: Readonly<\n  Record<string, Readonly<Record<Kid, readonly (number | undefined)[]>>>\n> = {\n"
        + "\n".join(lines)
        + "\n};\n\n/** The energy crown in new colours. Both kids wear the same picture. */\n"
        + "export const glowPieces: Readonly<Record<string, number>> = {\n"
        + "\n".join(crowns)
        + "\n};\n"
    )


def slug(name):
    return re.sub(r"[^a-z]+", "-", name.lower())


def main():
    out.mkdir(parents=True, exist_ok=True)
    art, alone, jobs = {}, {}, []
    for frame, recipe in recipes.items():
        # The witch's hat is the Midnight hat with a new point.
        base = "midnight" if frame == "witch" else frame
        for name, color in recipe["colors"].items():
            for piece in [frame, *([recipe["with"]] if "with" in recipe else [])]:
                painted = base if piece == frame else piece
                if recipe.get("held"):
                    sources = {kid: kids / kid / f"held-{frame}.webp" for kid in ("girl", "boy")}
                else:
                    sources = {
                        kid: pieces / f"{kid}-{painted}.webp"
                        for kid in ("girl", "boy")
                        if (pieces / f"{kid}-{painted}.webp").exists()
                    } or {"both": pieces / f"{piece}.webp"}
                    # The boy's bags hang from his closed fist, painted into the sheet.
                    if (fist := kids / "boy" / f"held-{frame}.webp").exists():
                        sources = {"girl": pieces / f"{piece}.webp", "boy": fist}
                for kid, source in sources.items():
                    file = f"{kid}-{piece}-{slug(name)}.webp"
                    jobs.append((source, kid, recipe, color, out / file))
                    art.setdefault(f"{piece}:{name}", {})[kid] = file
            # Its picture off the child, where it has one of its own (alone.py).
            if (source := pieces / f"alone-{frame}.webp").exists():
                file = f"alone-{frame}-{slug(name)}.webp"
                source = pieces / file if (pieces / file).exists() else source
                jobs.append((source, "alone", recipe, color, out / file))
                alone[f"{frame}:{name}"] = file
    with ProcessPoolExecutor() as pool:
        list(pool.map(paint, jobs))
        glow_art(pool)
    imports, entries = [], []

    def imported(file):
        words = file[:-5].split("-")
        variable = words[0] + "".join(w[0].upper() + w[1:] for w in words[1:])
        imports.append(f"import {variable} from '@/assets/avatar/prizes/{file}';")
        return variable

    for key, files in art.items():
        named = {kid: imported(file) for kid, file in files.items()}
        if "both" in named:
            named = {"girl": named["both"], "boy": named["both"]}
        entries.append(f"  '{key}': {{ {', '.join(f'{k}: {v}' for k, v in named.items())} }},")
    alones = [f"  '{key}': {imported(file)},\n" for key, file in alone.items()]
    fits = json.loads((root / "src/avatar/pieces.json").read_text())["midnight"]
    boxes = []
    for kid, (x, y, w, h) in fits.items():
        hat = Image.open(pieces / f"{kid}-midnight.webp").convert("RGBA")
        added = shape(kid, hat)[1] * h / hat.height
        boxes.append(f"  {kid}: [{x}, {round(y - added, 1)}, {w}, {round(h + added, 1)}],\n")
    (root / "src/avatar/prizeArt.ts").write_text(
        "// Made by scripts/avatar/prize-colors.py. Do not edit by hand.\n"
        + "\n".join(sorted(imports))
        + "\n\nimport type { Kid } from './options';\n\n"
        + "/** Each prize accessory's picture, by the piece it recolours and the colour. */\n"
        + "export const prizeArt: Readonly<Record<string, Readonly<Partial<Record<Kid, number>>>>> = {\n"
        + "\n".join(entries)
        + "\n};\n\n"
        + "/** The ones with a picture of their own for showing off the child. */\n"
        + "export const alonePrizeArt: Readonly<Record<string, number>> = {\n"
        + "".join(alones)
        + "};\n\n"
        + "/** Where the witch's hat sits on each kid. */\n"
        + "export const witchFit: Readonly<Record<Kid, readonly [number, number, number, number]>> = {\n"
        + "".join(boxes)
        + "};\n"
    )
    print(len(art), "pictures by colour")


if __name__ == "__main__":
    main()
