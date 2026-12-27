"""Cuts the climbing boy and leaping Lumi out of Vanessa's painting (the project file
website/world-galaxy/boy-and-lumi-painting.png) for the World page's castle in the clouds.

Needs what cut-friends.py needs. Writes boy.webp and lumi.webp in assets/brand/world/ and prints
where each goes in assets/brand/sky/day.webp; src/ui/CloudCastle.tsx holds those numbers. The boy
is placed on that picture's own beanstalk, with his shade on it, so run this again when
scripts/cloud-kingdom.mjs moves the beanstalk. Other fixed numbers are places in the painting.

    python scripts/world/cut-climbers.py boy-and-lumi-painting.png
"""

import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove

BRAND = Path(__file__).resolve().parents[2] / "assets/brand"
painting = Image.open(sys.argv[1]).convert("RGB")
src = np.array(painting).astype(np.float32) / 255
H, W = src.shape[:2]
model = new_session("isnet-anime")


def outline(left, top, right, bottom):
    """What the model takes for a figure in that box of the painting."""
    found = np.zeros((H, W), np.float32)
    box = painting.crop((left, top, right, bottom))
    found[top:bottom, left:right] = np.array(remove(box, session=model, only_mask=True)) / 255
    return found


def blur(a, s):
    return cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def poly(p, sh=(H, W)):
    a = np.zeros((sh[0] * 4, sh[1] * 4), np.uint8)
    cv2.fillPoly(a, [np.round(np.array(p) * 4).astype(int)], 255)
    return cv2.resize(a, (sh[1], sh[0]), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


m = outline(150, 40, 520, 880)
# the painted beanstalk is greener than anything the boy wears
R, G, B = [blur(src, 0.6)[..., i] for i in range(3)]
plant = np.minimum(
    smooth(G / np.maximum(R, 0.01), 0.88, 0.98), smooth(G / np.maximum(B, 0.01), 1.18, 1.34)
) * (G > 0.12)
hood = poly([(320, 300), (490, 300), (490, 600), (400, 600), (400, 480), (330, 480)])
plant = plant * (1 - hood)
shoebox = poly(
    [(205, 662), (215, 647), (238, 642), (252, 635), (258, 627), (335, 622), (335, 712), (215, 686)]
)
plant = plant * (1 - shoebox)
body = poly(
    [
        (181, 203),
        (189, 197),
        (215, 195),
        (236, 215),
        (236, 120),
        (380, 50),
        (480, 150),
        (500, 450),
        (470, 570),
        (425, 640),
        (425, 735),
        (410, 752),
        (400, 764),
        (388, 767),
        (352, 770),
        (333, 764),
        (328, 742),
        (320, 700),
        (326, 717),
        (300, 717),
        (240, 703),
        (194, 686),
        (193, 660),
        (210, 640),
        (249, 625),
        (246, 598),
        (242, 540),
        (246, 500),
        (260, 480),
        (290, 472),
        (314, 474),
        (314, 456),
        (270, 438),
        (245, 434),
        (222, 430),
        (211, 417),
        (208, 385),
        (214, 369),
        (250, 364),
        (272, 383),
        (318, 390),
        (318, 376),
        (250, 342),
        (212, 312),
        (206, 290),
        (206, 262),
        (201, 232),
        (190, 221),
        (180, 212),
    ]
)
a = smooth(m * (1 - plant), 0.3, 0.9) * blur(body, 0.7)
sky = blur(src, 0.5)
sky = smooth(sky[..., 2], 0.45, 0.65) * smooth(sky[..., 2] - sky[..., 0], 0.03, 0.09)
for z in (np.s_[425:640, 222:262], np.s_[712:775, 298:334]):
    a[z] *= 1 - cv2.dilate(sky[z], np.ones((3, 3)))
# a leaf shone on the top hand's fingertip: skin again
tip = blur(
    poly([(176, 198), (191, 198), (194, 216), (186, 220), (176, 212)])
    * smooth(src[..., 1] / np.maximum(src[..., 0], 0.01), 0.57, 0.66),
    0.8,
)[..., None]
src = src * (1 - tip) + np.array([0.55, 0.29, 0.17], np.float32) * tip
n, l, s, _ = cv2.connectedComponentsWithStats((a > 0.3).astype(np.uint8))
a *= cv2.dilate((l == 1 + np.argmax(s[1:, 4])).astype(np.uint8), np.ones((3, 3)))


def clean(col, a):
    solid = (cv2.erode((a > 0.97).astype(np.uint8), np.ones((3, 3))) > 0).astype(np.float32)
    w = blur(solid, 1.5)
    near = blur(col * solid[..., None], 1.5) / np.maximum(w, 1e-3)[..., None]
    return np.where(((solid == 0) & (w > 0.02))[..., None], near, col)


col = clean(src, a)
# the far shoe was hidden by the painted stalk: use the near one again, a little shaded
sh = a * poly([(190, 640), (248, 612), (262, 632), (318, 630), (326, 640), (326, 720), (190, 720)])
M = np.float32([[1, 0, 72], [0, 1, 127]])
sc = cv2.warpAffine(col, M, (W, H))
sa = cv2.warpAffine(sh, M, (W, H))
sc = sc * np.array([0.84, 0.83, 0.9], np.float32)
rgb = col * a[..., None] + sc * (sa * (1 - a))[..., None]
A = a + sa * (1 - a)
# --- into the scene, at 1.25 times its size
day = (
    np.array(Image.open(BRAND / "sky/day.webp").convert("RGB").resize((2400, 1350), Image.LANCZOS)).astype(
        np.float32
    )
    / 255
)
K = 1.25
k = 0.8 * K
t = np.radians(3.0)
P = np.array([195, 225.0])
Q = np.array([194, 336.0]) * K
Rm = k * np.array([[np.cos(t), np.sin(t)], [-np.sin(t), np.cos(t)]])


def put(rgb, A, Rm, P, Q):
    M = np.hstack([Rm, (Q - Rm @ P)[:, None]]).astype(np.float32)
    return cv2.warpAffine(rgb, M, (2400, 1350), flags=cv2.INTER_CUBIC), np.clip(
        cv2.warpAffine(A, M, (2400, 1350), flags=cv2.INTER_CUBIC), 0, 1
    )


br, ba = put(rgb, A, Rm, P, Q)
br = np.clip(br, 0, None)
g = blur(day, 0.6)
stalk = smooth(g[..., 1] - g[..., 2], 0.02, 0.09) * smooth(g[..., 1] - g[..., 0], 0.03, 0.1)
# the stalk passes in front of the top hand
yy, xx = np.mgrid[:1350, :2400]
flower = np.clip(1 - (np.hypot(xx - 200 * K, yy - 297 * K) - 23 * K), 0, 1)
front = flower
br *= (1 - front)[..., None]
ba *= 1 - front
# shade where the boy leans on the stalk
on = np.maximum(stalk, cv2.morphologyEx(stalk, cv2.MORPH_CLOSE, np.ones((9, 9))))
shade = blur(np.roll(np.roll(ba, -10, 1), 12, 0), 9) * 0.5 * on * (xx < 395 * K) * (1 - front)
al = ba + shade * (1 - ba)
light = np.array([0.93, 0.9, 1.0])
un = br / np.maximum(ba, 1e-3)[..., None]
un = un * 0.94 + light * 0.06  # the air of the pastel world
out = (un * ba[..., None] + np.array([0.13, 0.36, 0.36]) * (shade * (1 - ba))[..., None]) / np.maximum(
    al, 1e-3
)[..., None]
boy = np.dstack([out, al]).clip(0, 1)
# Lumi
ml = outline(960, 380, 1480, 780)
ml = smooth(ml, 0.12, 0.9)
lc = clean(src, ml)
marks = smooth(src[..., 0] - src[..., 2], 0.45, 0.65) * poly(
    [(955, 440), (1025, 395), (1045, 465), (1025, 490), (955, 490)]
)
ml = np.maximum(ml, marks)
k2 = 0.8 * K
lr, la = put(lc * ml[..., None], ml, k2 * np.eye(2), np.array([1008, 418.0]), np.array([905, 672.0]) * K)
lu = (lr / np.maximum(la, 1e-3)[..., None]).clip(0, 1) * 0.96 + light * 0.04
lumi = np.dstack([lu, la]).clip(0, 1)


def save(name, im):
    """Saves the part with something in it, and says where that part goes."""
    ys, xs = np.where(im[..., 3] > 0.01)
    left, top, right, bottom = xs.min() - 4, ys.min() - 4, xs.max() + 5, ys.max() + 5
    print(name, [round(float(v) / K, 1) for v in (left, top, right - left, bottom - top)])
    part = Image.fromarray((im[top:bottom, left:right] * 255).astype(np.uint8))
    part.save(BRAND / f"world/{name}.webp", quality=90, method=6)


save("boy", boy)
save("lumi", lumi)
