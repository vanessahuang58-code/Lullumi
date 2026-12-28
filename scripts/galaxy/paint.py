#!/usr/bin/env python3
"""Paints the turning galaxy of the Lumiverse, seen from straight above.

SwirlingGalaxy tilts and turns the layers, each at its own speed:
  arms.webp   misty violet and blue spiral arms, with their fine star dust
  stars.webp  the brighter stars among the arms
  core.webp   the glowing heart

Run `python3 scripts/galaxy/paint.py` (needs numpy, scipy and Pillow). It paints
the same picture every time.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

SIZE = 1100
OUT = Path(__file__).resolve().parents[2] / 'assets/brand/sky/galaxy'
rng = np.random.default_rng(27)

# How many arms, and how tightly they wind: an arm's angle grows with the log of its radius.
ARMS = 2
WIND = 3.6

VIOLET = np.array([124, 72, 255])
PINK = np.array([255, 150, 232])
BLUE = np.array([96, 142, 255])
WARM = np.array([255, 226, 190])
WHITE = np.array([255, 250, 255])

y, x = np.mgrid[0:SIZE, 0:SIZE]
x = (x + 0.5) / SIZE * 2 - 1
y = (y + 0.5) / SIZE * 2 - 1
r = np.hypot(x, y)
angle = np.arctan2(y, x)


def noise(blur):
    """Soft clouds between 0 and 1."""
    field = gaussian_filter(rng.standard_normal((SIZE, SIZE)), blur, mode='wrap')
    field -= field.min()
    return field / field.max()


def along_arms(radius, theta):
    """1 in the middle of an arm, 0 halfway between two."""
    turn = theta - WIND * np.log(np.maximum(radius, 0.02))
    return 0.5 + 0.5 * np.cos(ARMS * turn)


def save(name, color, alpha):
    alpha = np.clip(alpha, 0, 1)
    out = np.dstack([np.clip(color, 0, 255), alpha * 255]).round().astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(OUT / name, quality=82, alpha_quality=80, method=6)


def paint_arms():
    # Clouds bend the arms a little, so they look like mist and not like drawn lines.
    bend = (noise(60) - 0.5) * 0.9 + (noise(14) - 0.5) * 0.5
    arm = along_arms(r, angle + bend)
    fade = np.clip((0.97 - r) / 0.62, 0, 1) ** 1.1
    wisps = 0.35 + 1.1 * noise(7) * noise(24) * 2
    bright = arm**1.9 * wisps * fade * 1.25
    haze = 0.16 * fade * (1 - r)
    lane = arm**10 * fade * (0.15 + 0.9 * noise(6) * noise(18) * 2.4)

    blend = np.clip(r / 0.85, 0, 1)[..., None]
    color = WARM * (1 - blend) ** 5 + VIOLET * (1 - (1 - blend) ** 5)
    outer = np.clip((r - 0.42) / 0.4, 0, 1)[..., None] * noise(40)[..., None] * 1.5
    color = color * (1 - np.clip(outer, 0, 0.85)) + BLUE * np.clip(outer, 0, 0.85)
    glow = np.clip(lane * 0.95, 0, 0.8)[..., None]
    color = color * (1 - glow) + PINK * glow

    # Star dust: thickest in the arms.
    dust = np.zeros((SIZE, SIZE))
    count = 26000
    radius = rng.beta(1.5, 2.1, count) * 0.95
    theta = rng.uniform(0, 2 * np.pi, count)
    keep = rng.random(count) < 0.1 + 0.9 * along_arms(radius, theta) ** 3
    px = ((radius * np.cos(theta) + 1) / 2 * SIZE).astype(int)[keep]
    py = ((radius * np.sin(theta) + 1) / 2 * SIZE).astype(int)[keep]
    np.add.at(dust, (py, px), rng.random(keep.sum()) ** 2.5 * 3)
    dust = gaussian_filter(dust, 0.75) * 2.6

    alpha = np.clip(bright * 0.95 + haze, 0, 0.92)
    specks = np.clip(dust, 0, 1)
    color = color * (1 - specks[..., None]) + WHITE * specks[..., None]
    save('arms.webp', color, 1 - (1 - alpha) * (1 - specks))


def paint_stars():
    light = np.zeros((SIZE, SIZE))
    tint = np.zeros((SIZE, SIZE, 3)) + WHITE
    placed = 0
    while placed < 170:
        radius, theta = rng.uniform(0.16, 0.95), rng.uniform(0, 2 * np.pi)
        if rng.random() > 0.15 + 0.85 * along_arms(radius, theta) ** 2:
            continue
        cx, cy = radius * np.cos(theta), radius * np.sin(theta)
        big = rng.random() ** 5
        spread = 0.0016 + 0.0032 * big
        d2 = (x - cx) ** 2 + (y - cy) ** 2
        star = np.exp(-d2 / (2 * spread**2)) + 0.28 * np.exp(-d2 / (2 * (spread * 4) ** 2))
        light = np.maximum(light, star * (0.55 + 0.45 * big))
        near = (d2 < (spread * 12) ** 2)[..., None]
        tint = np.where(near, [WHITE, PINK * 0.4 + WHITE * 0.6, BLUE * 0.4 + WHITE * 0.6][placed % 3], tint)
        placed += 1
    save('stars.webp', tint, light)


def paint_core():
    heart = np.exp(-((r / 0.1) ** 2))
    glow = np.exp(-((r / 0.26) ** 1.5))
    halo = np.clip(1 - r, 0, 1) ** 3
    # Faint wisps keep the turning visible right to the middle.
    wisps = along_arms(r, angle + (noise(30) - 0.5)) * np.exp(-((r / 0.38) ** 2))
    # Never quite full, so the glow has no edge.
    alpha = 1 - np.exp(-(heart * 2.6 + glow * 0.75 + halo * 0.16 + wisps * 0.3))
    t = np.clip(r / 0.5, 0, 1)[..., None] ** 0.6
    color = WHITE * heart[..., None] + (1 - heart[..., None]) * (
        WARM * (1 - t) + (PINK * 0.6 + VIOLET * 0.4) * t
    )
    save('core.webp', color, alpha)


OUT.mkdir(parents=True, exist_ok=True)
paint_arms()
paint_stars()
paint_core()
