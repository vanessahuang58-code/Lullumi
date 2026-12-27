#!/usr/bin/env python3
"""Cuts the companions into the sticker pictures of assets/stickers/, plain and gold.

Their white edge, shadow and glow are painted in: Safari on iPhone smears a CSS
`filter` shadow behind a picture that is dragged. Needs Pillow. Run it after a
companion in assets/crew/cutout/ changes, with the names to redo (all if none).
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageFilter

root = Path(__file__).resolve().parent.parent
friends = re.findall(r"^  (\w+): \[", (root / "src/stickers/art.ts").read_text(), re.M)
drawn, pad, saved = 380, 44, 400


def layer(mask, color, blur, strength=1.0, down=0):
    """A soft shape of `mask` in one color."""
    shape = Image.new("L", mask.size)
    shape.paste(mask, (0, down))
    if blur:
        shape = shape.filter(ImageFilter.GaussianBlur(blur))
    painted = Image.new("RGBA", mask.size, (*color, 0))
    painted.putalpha(shape.point(lambda v: min(255, int(v * strength))))
    return painted


def stack(*layers):
    out = Image.new("RGBA", layers[0].size, (*layers[0].getpixel((0, 0))[:3], 0))
    for one in layers:
        out = Image.alpha_composite(out, one)
    return out


def make(name):
    art = Image.open(root / f"assets/crew/cutout/{name}.webp").convert("RGBA")
    art = art.crop(art.getchannel("A").point(lambda v: 255 * (v > 40)).getbbox())
    art.thumbnail((drawn, drawn), Image.LANCZOS)
    on = Image.new("RGBA", (art.width + 2 * pad, art.height + 2 * pad))
    on.paste(art, (pad, pad))
    solid = on.getchannel("A").point(lambda v: 255 if v > 90 else 0)
    # A rounded edge about as wide as a real sticker's.
    edge = solid.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(9))
    edge = edge.point(lambda v: max(0, min(255, (v - 22) * 12))).filter(ImageFilter.GaussianBlur(0.8))
    white = layer(edge, (255, 255, 255), 0)
    rim = layer(edge.filter(ImageFilter.MaxFilter(9)), (255, 179, 0), 2.5)
    for picture, end in (
        (stack(layer(edge, (43, 35, 80), 6, 0.34, 6), white, on), ""),
        (stack(layer(edge, (255, 205, 80), 10, 0.95), rim, white, on), "-gold"),
    ):
        picture.thumbnail((saved, saved), Image.LANCZOS)
        picture.save(root / f"assets/stickers/{name}{end}.webp", quality=82, method=6)


for name in sys.argv[1:] or friends:
    make(name)
