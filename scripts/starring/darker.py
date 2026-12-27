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
CHEEKS = ((383, 474, 72, 56), (568, 471, 72, 56))
MOUTH = ((476, 490, 150, 110),)
NECK = ((440, 560, 240, 90),)
# a yellow piece of sleeve between the arm and the sock: row, column
SLEEVE = {"kid-05": (457, 357)}
DARK, TONGUE = np.float32([22, 14, 44]), np.float32([92, 88, 200])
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


def spots(scene, size, places):
    """Soft ovals, 0-1, at (x, y, width, height) on page 4's head, which all others are moved from."""
    a, b, c, d, x, y = scene["head"]
    out = np.zeros(size, np.float32)
    for u, v, w, h in places:
        at = np.float32([a * u + c * v + x, b * u + d * v + y]) - scene["box"][:2]
        axes = np.hypot(a, b) * np.float32([w / 2, h / 2])
        at, axes = [tuple(int(round(float(n))) for n in q * SCALE) for q in (at, axes)]
        cv2.ellipse(out, at, axes, np.degrees(np.arctan2(b, a)), 0, 360, 1, -1)
    return cv2.GaussianBlur(out, (0, 0), 3)


def mouthful(lines, mouth):
    """Paints an open mouth: rosy tongue, dark behind it."""
    light = lines[..., :3].max(-1)
    ink = (light < 130) & (lines[..., 3] > 150)
    inside = ni.binary_fill_holes(ni.binary_closing(ink & (mouth > 0.5), iterations=2))
    # up to the lips
    inside = ni.binary_erosion(inside, iterations=5)
    lab, _ = ni.label(ni.binary_opening(inside))
    inside = (np.bincount(lab.ravel()) > 100)[lab] & (lab > 0)
    tongue = cv2.medianBlur(np.uint8(lines[..., 2] > 190) * 255, 7) > 0
    for part, color in ((inside & ~tongue, DARK), (inside & tongue, TONGUE)):
        part = cv2.GaussianBlur(np.float32(ni.binary_dilation(part)), (0, 0), 0.7)[..., None]
        lines[...] = lines * (1 - part) + np.append(color, 255) * part


def tidied(kid, neck, sleeve):
    """The sheet without skin that make.mjs left among the lines, untinted, or see-through white border."""
    head, lines, skin, pajamas, front = np.split(kid, 5)
    hands = cv2.dilate(skin[..., 3], np.ones((7, 7))) > 128
    solid = lines[..., 3] > 200
    stray = solid & (np.abs(lines[..., :3] - CARAMEL).max(-1) < 45)
    thin = (lines[..., :3].min(-1) > 190) & (lines[..., 3] > 30) & (lines[..., 3] < 240)
    # not the glints on the face
    lab, _ = ni.label(thin)
    thin = (np.bincount(lab.ravel()) > 60)[lab] & thin
    if stray.sum() + thin.sum() > 150:
        head[stray] = 255
        lines[stray] = 0
        lines[thin] = 255
    stray = (front[..., 3] > 200) & (np.abs(front[..., :3] - CARAMEL).max(-1) < 45) & hands
    skin[stray] = 255
    front[stray] = 0
    for frame in (lines, front):
        # a collar in the pajamas' own yellow, whatever their color
        yellow = (frame[..., 2] - frame[..., 0] > 15) & (frame[..., 1] > 150) & (neck > 0.5)
        yellow &= frame[..., 3] > 100
        if sleeve and frame is front:
            lab, _ = ni.label((frame[..., 0] < 215) & (frame[..., 1] > 200) & (frame[..., 3] > 100))
            yellow |= (lab == lab[sleeve]) & (lab > 0)
        pajamas[yellow] = 255
        frame[yellow] = 0
    return kid


if __name__ == "__main__":
    scenes = json.loads((ROOT / "src/reader/sticker-scenes.json").read_text())["scenes"]
    for f, scene in zip(sorted(D.glob("kid-*.webp")), scenes):
        kid = cv2.imread(str(f), cv2.IMREAD_UNCHANGED).astype(np.float32)
        old = kid.copy()
        size = kid.shape[0] // 5, kid.shape[1]
        if (tidied(kid, spots(scene, size, NECK), SLEEVE.get(f.stem)) != old).any():
            cv2.imwrite(str(f), kid.astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 95])
        head, headlines, skin, _, lines = np.split(kid, 5)
        red = spots(scene, size, CHEEKS)
        out = np.vstack(
            [darker(q, s[..., 3] / 255, red) for q, s in ((headlines, head), (lines, skin))]
        )
        mouthful(np.split(out, 2)[0], spots(scene, size, MOUTH))
        cv2.imwrite(
            str(D / f.name.replace("kid", "dark")),
            out.clip(0, 255).astype(np.uint8),
            [cv2.IMWRITE_WEBP_QUALITY, 90],
        )
