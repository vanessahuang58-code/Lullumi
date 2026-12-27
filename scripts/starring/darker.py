"""Draws the child's lines again for dark skin, where the book's brown lines vanish: darker.py

make.mjs writes kid-NN.webp; this tidies it and adds dark-NN.webp, with two of its frames: the head's lines, and the lines of all
that stands in front of the hair. Lines on skin go nearly black and pink cheeks a warm red.
"""

import json
from pathlib import Path
import cv2
import numpy as np
from scipy import ndimage as ni

ROOT = Path(__file__).parents[2]
D = ROOT / "assets/starring/sock-monster-who-wanted-a-pair"
# the skin the book was painted with
CARAMEL = np.float32([113, 152, 217])
# pixels of a sheet to a unit of the page
SCALE = 6 / 7
BRICK = np.float32([48, 50, 172])


def ramp(x, a, b):
    return np.clip((x - a) / (b - a), 0, 1)


def darker(lines, skin, cheeks):
    """`lines` (BGRA, 0-255) as they look best on dark `skin` (0-1, where the child's skin is)."""
    c, a = lines[..., :3], lines[..., 3:] / 255
    b, g, r = (c[..., i : i + 1] for i in range(3))
    on = cv2.dilate(skin, np.ones((9, 9)))
    # eyes and mouth are holes in the skin
    on = np.maximum(on, ni.binary_fill_holes(on > 0.5)).astype(np.float32)
    on = cv2.GaussianBlur(on, (0, 0), 1)[..., None]
    light = c.max(-1, keepdims=True)
    # brown ink
    ink = ramp(light, 150, 110)
    # the grain of the page is as red as the cheeks, so only there
    blush = cv2.GaussianBlur(ramp(a[..., 0], 0.03, 0.07), (0, 0), 1.5) * cheeks
    blush = blush[..., None] * ramp(r - g, 40, 70) * ramp(light, 150, 180) * ramp(a, 0.75, 0.6)
    # the paper's grain, and light skin that make.mjs took for a line
    grain = (1 - ink) * (1 - blush) * ramp(a, 0.4, 0.25)
    new = c * (1 - 0.72 * ink)
    new = new * (1 - blush) + BRICK * blush
    alpha = np.clip(a * (1 + 0.5 * ink), 0, 1) * (1 - grain)
    alpha = np.maximum(alpha, 0.28 * blush)
    return np.dstack([c + (new - c) * on, (a + (alpha - a) * on) * 255])


def cheeks(scene, size):
    """Where the cheeks are, 0-1. They were measured on page 4, the head that all others are moved from."""
    a, b, c, d, x, y = scene["head"]
    out = np.zeros(size, np.float32)
    for u, v in ((383, 474), (568, 471)):
        at = np.float32([a * u + c * v + x, b * u + d * v + y]) - scene["box"][:2]
        axes = np.hypot(a, b) * np.float32([36, 28]) * SCALE
        at, axes = [tuple(int(round(float(n))) for n in q) for q in (at * SCALE, axes)]
        cv2.ellipse(out, at, axes, np.degrees(np.arctan2(b, a)), 0, 360, 1, -1)
    return cv2.GaussianBlur(out, (0, 0), 3)


def tidied(kid):
    """The sheet without skin that make.mjs left among the lines, untinted, or see-through white border."""
    head, lines = np.split(kid, 5)[:2]
    solid = lines[..., 3] > 200
    stray = solid & (np.abs(lines[..., :3] - CARAMEL).max(-1) < 45)
    thin = (lines[..., :3].min(-1) > 190) & (lines[..., 3] > 30) & (lines[..., 3] < 240)
    # not the glints on the face
    lab, _ = ni.label(thin)
    thin = (np.bincount(lab.ravel()) > 60)[lab] & thin
    if stray.sum() + thin.sum() < 150:
        return kid
    head[stray] = 255
    lines[stray] = 0
    lines[thin] = 255
    return kid


if __name__ == "__main__":
    scenes = json.loads((ROOT / "src/reader/sticker-scenes.json").read_text())["scenes"]
    for f, scene in zip(sorted(D.glob("kid-*.webp")), scenes):
        kid = cv2.imread(str(f), cv2.IMREAD_UNCHANGED).astype(np.float32)
        old = kid.copy()
        if (tidied(kid) != old).any():
            cv2.imwrite(str(f), kid.astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 95])
        head, headlines, skin, _, lines = np.split(kid, 5)
        red = cheeks(scene, head.shape[:2])
        out = np.vstack(
            [darker(q, s[..., 3] / 255, red) for q, s in ((headlines, head), (lines, skin))]
        )
        cv2.imwrite(
            str(D / f.name.replace("kid", "dark")),
            out.clip(0, 255).astype(np.uint8),
            [cv2.IMWRITE_WEBP_QUALITY, 90],
        )
