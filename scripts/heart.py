"""Paints the red heart on books a child loves.

Needs Pillow and NumPy. Writes assets/stickers/heart.webp, a puffy red heart with a
shine, so it looks the same on every device. Never edit the picture by hand.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "assets/stickers/heart.webp"
SIZE = 192
BIG = SIZE * 4

turn = np.linspace(0, 2 * np.pi, 720)
across = 16 * np.sin(turn) ** 3
up = 13 * np.cos(turn) - 5 * np.cos(2 * turn) - 2 * np.cos(3 * turn) - np.cos(4 * turn)
step = BIG * 0.92 / 34
points = [(BIG / 2 + a * step, BIG * 0.475 - u * step) for a, u in zip(across, up)]


def soft(values, by):
    """A Gaussian blur as wide as `by` of the picture, in full precision so the red has no steps in it."""
    f = np.fft.fftfreq(BIG)
    fade = np.exp(-2 * (np.pi * by * BIG) ** 2 * (f[:, None] ** 2 + f[None, :] ** 2))
    return np.fft.ifft2(np.fft.fft2(values) * fade).real


def drawn(draw):
    picture = Image.new("L", (BIG, BIG))
    draw(ImageDraw.Draw(picture))
    return np.asarray(picture) / 255.0


# Blurred and cut again, which rounds the point at the bottom.
heart = soft(drawn(lambda pen: pen.polygon(points, fill=255)), 0.018)
inside = np.clip((heart - 0.5) * 40 + 0.5, 0, 1)

# A height that is flat in the middle and falls off at the edge, lit from the top left.
down, right = np.gradient(soft(inside, 0.07) * BIG * 0.16)
rim = np.clip(1.1 - soft(inside, 0.02), 0, 0.5)
light = np.clip(0.55 + (right * 0.7 + down) * 0.45 - rim * 0.9, 0, 1)[..., None]

shade, red, bright = (np.array(c, float) for c in ((150, 14, 44), (236, 47, 72), (255, 158, 158)))
low, high = np.clip(light * 2, 0, 1), np.clip(light * 2 - 1, 0, 1)
color = shade * (1 - low) + red * low
color = color * (1 - high) + bright * high

spot = np.stack(np.meshgrid(np.arange(BIG), np.arange(BIG))) / BIG - np.array([0.29, 0.27])[:, None, None]
along, beside = spot[0] * 0.88 - spot[1] * 0.47, spot[0] * 0.47 + spot[1] * 0.88
gleam = 0.9 * soft((along / 0.085) ** 2 + (beside / 0.045) ** 2 < 1, 0.01)[..., None]
color = color * (1 - gleam) + 255 * gleam

picture = np.dstack([color, inside * 255]).clip(0, 255).astype(np.uint8)
Image.fromarray(picture, "RGBA").resize((SIZE, SIZE), Image.LANCZOS).save(OUT, quality=92, method=6)
