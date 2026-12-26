"""Shapes the painted Midnight hat into a witch's hat: its own cloth drawn up into a soft,
bent point, with its own brim, band and bow. prize-colors.py calls it, then dyes the cloth."""

import numpy as np
from PIL import Image, ImageFilter

# Where each kid's hat has the top edge of its band: left end, then right end.
bands = {"girl": ((99, 218), (398, 77)), "boy": ((117, 231), (456, 91))}
# How much taller than wide the point is, and the room it needs above the hat.
tall = 0.92
room = 170
fine = 2


def shape(kid, hat):
    """The hat with its new point, and how many pixels were added above it."""
    (lx, ly), (rx, ry) = [(x * fine, (y + room) * fine) for x, y in bands[kid]]
    size = (hat.width * fine, (hat.height + room) * fine)
    big = Image.new("RGBA", size)
    big.paste(hat.resize((hat.width * fine, hat.height * fine), Image.LANCZOS), (0, room * fine))
    source = np.asarray(big).astype(float)
    middle = np.array([(lx + rx) / 2, (ly + ry) / 2])
    along = np.array([rx - lx, ry - ly], float)
    half = np.linalg.norm(along) / 2
    along /= 2 * half
    up = np.array([along[1], -along[0]])

    ys, xs = np.mgrid[0 : size[1], 0 : size[0]]
    dx, dy = xs - middle[0], ys - middle[1]
    u, v = dx * along[0] + dy * along[1], dx * up[0] + dy * up[1]
    height = 2 * half * tall
    # The band bows down a little in the middle, so the point starts below its edge.
    t = np.clip(v / height, 0, 1)
    # Straighter up than the band's tilt, then the tip flops over to the right.
    lean = height * (-0.10 * t + 0.34 * np.clip(t - 0.52, 0, 1) ** 1.6 * 2.2)
    width = half * (0.985 * (1 - t) ** 0.92 + 0.035)
    # Soft dents where the cloth folds at the bend.
    dent = np.exp(-(((t - 0.52) / 0.07) ** 2))
    bulge = np.exp(-(((t - 0.4) / 0.08) ** 2))
    width = width * (1 - 0.10 * dent + 0.05 * bulge)
    side = (u - lean) / width
    inside = (np.abs(side) <= 1) & (v > -26 * fine) & (v < height)

    # The cloth: the painted crown between its bow and its rounded top.
    crown = np.where(v[:, :, None] > 0, source, 0)[..., 3] > 200
    rows = np.linspace(0.30, 0.56, 60) * half
    edges = []
    for row in rows:
        near = crown & (np.abs(v - row) < 1.2)
        edges.append((u[near].min(), u[near].max()))
    edges = np.array(edges)
    level = t * (len(rows) - 1)
    left = np.interp(level, np.arange(len(rows)), edges[:, 0])
    right = np.interp(level, np.arange(len(rows)), edges[:, 1])
    inset = 9 * fine
    at = (left + right) / 2 + side * ((right - left) / 2 - inset)
    high = np.interp(level, np.arange(len(rows)), rows)
    sx = np.clip(middle[0] + at * along[0] + high * up[0], 0, size[0] - 1).astype(int)
    sy = np.clip(middle[1] + at * along[1] + high * up[1], 0, size[1] - 1).astype(int)
    cloth = source[sy, sx]
    # Round: light on the right third, dark on the left, and a shadow under the bend.
    light = 1.0 + 0.22 * np.exp(-(((side - 0.42) / 0.3) ** 2)) - 0.28 * np.clip(-side - 0.1, 0, 1)

    def fold(mid, wide, curve):
        return np.exp(-(((t - mid - curve * side + 0.05 * side**2) / wide) ** 2))

    light -= 0.34 * fold(0.50, 0.022, 0.05) * np.clip(1 - side, 0, 1.2) / 1.2
    light += 0.16 * fold(0.56, 0.035, 0.05)
    light -= 0.24 * fold(0.30, 0.016, -0.07) * np.clip(side + 0.1, 0, 1)
    light -= 0.22 * fold(0.69, 0.018, 0.06) * np.clip(0.6 - side, 0, 1)
    cloth[..., :3] = np.clip(cloth[..., :3] * light[..., None], 0, 255)
    cloth[..., 3] = 255
    point = np.where(inside[..., None], cloth, 0)

    # The hat below its band's edge, with the band and bow over the point.
    r, g, b, a = np.moveaxis(source, -1, 0)
    gold = (r > b + 18) & (r > 70) & (a > 0) & (v < 40 * fine)
    bow = Image.fromarray(((gold & (v > -4 * fine)) * 255).astype("uint8"))
    grown = bow.filter(ImageFilter.MaxFilter(4 * fine + 1))
    bow = np.asarray(grown.filter(ImageFilter.MinFilter(2 * fine + 1)))
    keep = (v <= 0) | (bow > 127)

    mask = Image.fromarray((inside * 255).astype("uint8"))
    outer = np.asarray(mask.filter(ImageFilter.MaxFilter(2 * fine + 1)))
    ink = Image.fromarray(outer - np.asarray(mask.filter(ImageFilter.MinFilter(4 * fine + 1))))
    point = Image.fromarray(point.astype("uint8"), "RGBA")
    line = Image.new("RGBA", size, (14, 13, 32, 255))
    point.paste(line, (0, 0), ink)
    rest = source.copy()
    rest[..., 3] = np.where(keep, rest[..., 3], 0)
    point.alpha_composite(Image.fromarray(rest.astype("uint8"), "RGBA"))
    full = point.resize((hat.width, hat.height + room), Image.LANCZOS)
    top = full.getbbox()[1]
    return full.crop((0, top, full.width, full.height)), room - top
