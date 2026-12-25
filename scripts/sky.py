"""Repaints the galaxy behind the app in sunrise and daytime colors.

Needs Pillow and NumPy. Reads assets/brand/sky/night.webp and writes sunrise.webp and
day.webp beside it: the same painting, line for line, so src/ui/Sky.tsx can fade from
one to the next. Never edit those two by hand.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SKY = Path(__file__).resolve().parent.parent / "assets/brand/sky"


def ramp(x, stops):
    """Colors for brightness `x`, from (brightness, hex) stops, dark to light."""
    colors = np.array([[int(c[i : i + 2], 16) / 255 for i in (1, 3, 5)] for _, c in stops])
    return np.stack([np.interp(x, [p for p, _ in stops], colors[:, i]) for i in range(3)], -1)


night = np.asarray(Image.open(SKY / "night.webp").convert("RGB")).astype(float) / 255
red, green, blue = night[..., 0], night[..., 1], night[..., 2]
light = night @ [0.2126, 0.7152, 0.0722]
# The night painting is dark, so its shades are stretched over the whole ramp.
shade = np.clip(light / 0.55, 0, 1) ** 0.62
# How much of each spot is gold (stars, moon, the galaxy's heart) or violet (the nebula).
gold = np.clip((red - blue) * 3.2 + 0.15, 0, 1)
gold = Image.fromarray((gold * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1))
gold = (np.asarray(gold).astype(float) / 255)[..., None]
violet = (np.clip((red - green) * 2.6, 0, 1) * 0.6)[..., None]
height = np.linspace(0, 1, night.shape[0])[:, None, None]


def repaint(name, high, middle, low, nebula, stars):
    down = np.clip(height * 2, 0, 1)
    below = np.clip(height * 2 - 1, 0, 1)
    sky = ramp(shade, high) * (1 - down) + ramp(shade, middle) * (down - below)
    sky = sky + ramp(shade, low) * below
    sky = sky * (1 - violet) + ramp(shade, nebula) * violet
    sky = sky * (1 - gold) + ramp(np.clip(light / 0.9, 0, 1), stars) * gold
    image = Image.fromarray((np.clip(sky, 0, 1) * 255).astype("uint8"))
    image.save(SKY / f"{name}.webp", quality=78, method=6)


repaint(
    "sunrise",
    high=[(0, "#3b2a5e"), (0.25, "#6a4a96"), (0.6, "#b377b4"), (1, "#ffd9d2")],
    middle=[(0, "#4a2c5d"), (0.25, "#a0599a"), (0.6, "#dd8ba0"), (1, "#ffdec5")],
    low=[(0, "#5a2f5c"), (0.25, "#d0708a"), (0.6, "#f79f84"), (1, "#ffe3b8")],
    nebula=[(0, "#4a2a5e"), (0.25, "#b0609c"), (0.6, "#f093a0"), (1, "#ffe0d0")],
    stars=[(0, "#5a2f3c"), (0.4, "#f08a4b"), (0.8, "#ffd27a"), (1, "#fff3cf")],
)
repaint(
    "day",
    high=[(0, "#4c6a9c"), (0.22, "#79b1e6"), (0.6, "#aed6f5"), (1, "#ffffff")],
    middle=[(0, "#6f6a9c"), (0.22, "#c3bdea"), (0.6, "#e6d3f0"), (1, "#fffaff")],
    low=[(0, "#8a6a86"), (0.22, "#fbb9a0"), (0.6, "#ffd9b4"), (1, "#fffaf0")],
    nebula=[(0, "#7a6a98"), (0.22, "#efaecb"), (0.6, "#fdd0d8"), (1, "#fffafa")],
    stars=[(0, "#8a5a3c"), (0.4, "#f4a64a"), (0.8, "#ffd666"), (1, "#fff6d2")],
)
