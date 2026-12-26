"""Paints the thin line of light round the home page's pictures.

Needs Pillow and NumPy. Writes assets/brand/frame/line.webp: a line that melts from
icy blue to purple and back, glowing on both sides. src/ui/StarFrame.tsx lays it over a
picture of this same shape. Never edit the picture by hand.
"""

from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets/brand/frame/line.webp"
# Twice the picture's largest size on screen, and the room round it for the glow.
WIDTH, HEIGHT = 1228, 1265
ROOM = 88
RADIUS = 56

x, y = np.meshgrid(np.arange(WIDTH + 2 * ROOM) + 0.5, np.arange(HEIGHT + 2 * ROOM) + 0.5)
x, y = x - ROOM - WIDTH / 2, y - ROOM - HEIGHT / 2
# How far each spot is from the picture's rounded edge: below zero inside it.
over_x, over_y = np.abs(x) - WIDTH / 2 + RADIUS, np.abs(y) - HEIGHT / 2 + RADIUS
edge = np.hypot(np.maximum(over_x, 0), np.maximum(over_y, 0)) - RADIUS
edge += np.minimum(np.maximum(over_x, over_y), 0)
away = np.abs(edge - 3)

# Blue at the top left and bottom right, purple at the other two corners.
turn = (0.5 + 0.5 * np.sin(2 * np.arctan2(y, x)))[..., None]
blue, purple = np.array([196, 218, 255.0]), np.array([190, 150, 252.0])
color = blue * turn + purple * (1 - turn)

line = np.clip(3.4 - away, 0, 1)
near = np.exp(-((away / 9) ** 2)) * 0.6
far = np.exp(-away / 21) * 0.5 * np.clip((ROOM - edge) / 30, 0, 1)
# Less light inside, so it never washes over the pictures.
glow = np.maximum(near, far) * np.where(edge < 0, np.exp(edge / 14), 1)
white = np.maximum(line * 0.72, np.exp(-((away / 4.5) ** 2)) * 0.4)[..., None]
cover = np.maximum(line, glow)[..., None]
picture = np.concatenate([color * (1 - white) + 255 * white, cover * 255], -1)
Image.fromarray(np.clip(picture, 0, 255).astype("uint8")).save(OUT, quality=80, method=6)
