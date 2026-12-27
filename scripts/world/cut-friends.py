"""Cuts the floating girl, the pup and their star out of Vanessa's painting (the project file
website/world-galaxy/girl-and-pup-painting.png) for the World page's galaxy.

Needs rembg, onnxruntime, opencv-python-headless, SciPy and Pillow. Writes girl.webp, pup.webp
and star.webp in assets/brand/world/. The rembg `isnet-anime` model finds the outlines; the
numbers below are places in that one painting, where the old sky had to be told from hair, fur
and glass. The helmets come out as see-through glass.

    python scripts/world/cut-friends.py girl-and-pup-painting.png
"""

import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove
from scipy.interpolate import CubicSpline

OUT = Path(__file__).resolve().parents[2] / "assets/brand/world"
painting = Image.open(sys.argv[1]).convert("RGB")
src = np.array(painting).astype(np.float32) / 255
m = np.array(remove(painting, session=new_session("isnet-anime"), only_mask=True)).astype(np.float32) / 255
H, W = m.shape


def blur(a, s):
    return cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def fill(draw):
    a = np.zeros((H * 4, W * 4), np.uint8)
    draw(a)
    return cv2.resize(a, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def ellipse(cx, cy, w, h, ang):
    return fill(lambda a: cv2.ellipse(a, ((cx * 4, cy * 4), (w * 4, h * 4), ang), 255, -1))


def poly(p):
    return fill(lambda a: cv2.fillPoly(a, [np.round((np.array(p) / 3 + (700, 280)) * 4).astype(int)], 255))


local = blur(src, 0.7)
ratio = local[..., 0] / np.maximum(local[..., 2], 0.01)
# keep only the two figures
n, lab, st, _ = cv2.connectedComponentsWithStats((m > 0.35).astype(np.uint8))
big = [i for i in range(1, n) if st[i, 4] > 5000]
girlE = (388.5, 549.5, 310, 356, 90)
pupE = (820.7, 386, 186, 190.5, 55)
pupHead = [
    (140, 418),
    (150, 400),
    (156, 386),
    (168, 365),
    (185, 330),
    (210, 305),
    (216, 265),
    (235, 205),
    (256, 152),
    (272, 141),
    (288, 152),
    (325, 210),
    (349, 265),
    (385, 266),
    (420, 290),
    (470, 283),
    (590, 272),
    (602, 282),
    (575, 360),
    (530, 430),
    (490, 462),
    (498, 490),
    (520, 515),
    (560, 560),
    (400, 600),
    (260, 600),
    (165, 520),
    (140, 460),
]
out = {}
# the girl's helmet, traced round its rim
R = [
    (30, 650),
    (38, 570),
    (60, 500),
    (130, 395),
    (240, 325),
    (350, 290),
    (480, 281),
    (620, 308),
    (740, 378),
    (820, 455),
    (865, 545),
    (876, 620),
    (872, 700),
    (850, 770),
    (810, 830),
    (640, 925),
    (560, 962),
    (450, 1003),
    (330, 1015),
    (240, 995),
    (160, 945),
    (100, 870),
    (50, 760),
]
rimPts = np.array(R) / 2.4 + (200, 280)


def blob(p, k=1.0):
    c = p.mean(0)
    p = (p - c) * k + c
    t = np.r_[-2 : len(p) + 2]
    q = p[t % len(p)]
    u = np.linspace(0, len(p), 600)
    v = np.stack([CubicSpline(t, q[:, i])(u) for i in (0, 1)], 1)
    return fill(lambda a: cv2.fillPoly(a, [np.round(v * 4).astype(int)], 255))


# a stray smudge beside the pup's nose
sm = np.zeros((H, W), np.uint8)
cv2.circle(sm, (745, 410), 6, 1, -1)
src = np.where(
    (sm > 0)[..., None], cv2.inpaint((src * 255).astype(np.uint8), sm, 4, cv2.INPAINT_TELEA) / 255, src
).astype(np.float32)
local = blur(src, 0.7)
ratio = local[..., 0] / np.maximum(local[..., 2], 0.01)
for name, E in (("girl", girlE), ("pup", pupE)):
    i = next(k for k in big if (st[k, 0] < 400) == (name == "girl"))
    near = cv2.dilate((lab == i).astype(np.uint8), np.ones((5, 5)))
    a = m * near
    helmet = blob(rimPts) if name == "girl" else ellipse(*E)
    core = helmet > 0.99
    # the model's edge, tightened; inside it, hair and fur the model doubted are solid
    deep = cv2.erode((a > 0.12).astype(np.uint8), np.ones((9, 9))) > 0
    a = np.where(deep & (ratio > 0.58), 1, a)
    a = smooth(a, 0.3, 0.9)
    # gaps where the old sky shows between hair, legs and fingers
    if name == "girl":
        for bx0, by0, bx1, by1 in ((596, 596, 668, 652), (644, 630, 700, 740), (588, 494, 632, 522)):
            z = np.s_[by0:by1, bx0:bx1]
            a[z] = np.minimum(a[z], smooth(ratio[z], 0.54, 0.68))
        a[700:748, 462:508] = 1
    else:
        tip = np.s_[390:470, 1004:1040]
        a[tip] = np.minimum(a[tip], smooth(local[tip][..., 1], 0.28, 0.42))
        z = np.s_[440:466, 738:768]
        a[z] = np.minimum(a[z], np.maximum(smooth(ratio[z], 0.44, 0.58), helmet[z]))
    # glass
    if name == "girl":
        body = (ratio > 0.56) & (local[..., 1] < 0.8 * local[..., 2] + 0.6)
        # highlights are red-rich too but very light and lie by the rim: keep them out of "body"
        light = local.min(-1) > 0.42
        body = body & ~(
            light
            & (np.hypot(np.mgrid[:H, :W][1] - E[0], np.mgrid[:H, :W][0] - E[1]) > 105)
            & (local[..., 2] > local[..., 0] * 0.93)
            & (np.mgrid[:H, :W][1] < 500)
        )
        n2, l2, s2, _ = cv2.connectedComponentsWithStats((body & core).astype(np.uint8))
        body = l2 == 1 + np.argmax(s2[1:, 4])
        body = cv2.morphologyEx(body.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5)))
        # holes in the body (eyes, star) belong to it unless they show sky
        n3, l3, s3, _ = cv2.connectedComponentsWithStats(1 - body)
        for k in range(1, n3):
            r = l3 == k
            if s3[k, 4] < 6000 and np.median(ratio[r]) > 0.52 or s3[k, 4] < 60:
                body[r] = 1
        dress = np.zeros((H, W), np.uint8)
        cv2.fillPoly(
            dress, [np.array([(455, 662), (492, 636), (515, 640), (560, 700), (500, 730), (440, 700)])], 1
        )
        body = np.maximum(body, dress * (core))
        body = blur(body, 0.7)
    else:
        body = poly(pupHead)
    inner = blob(rimPts, 0.965) if name == "girl" else ellipse(E[0], E[1], E[2] - 13, E[3] - 13, E[4])
    glass = inner * (1 - body)
    # paint out the little sky dots seen through the glass
    med = cv2.medianBlur((src * 255).astype(np.uint8), 9).astype(np.float32) / 255
    dots = blur((np.abs(src - med).sum(-1) > 0.12) & (med.min(-1) < 0.3), 1)[..., None]
    dots = np.clip(dots * 2.5, 0, 1) * (glass > 0.98)[..., None]
    col = src * (1 - dots) + med * dots
    behind = np.array([50, 28, 152], np.float32) / 255
    ga = np.clip(0.2 + 1.15 * np.max((col - behind) / (1 - behind), -1), 0.2, 1)
    front = np.clip((col - (1 - ga[..., None]) * behind) / ga[..., None], 0, 1)
    g = glass[..., None]
    color = col * (1 - g) + front * g
    alpha = a * (1 - glass) + np.minimum(a, ga) * glass
    # edge colours: borrow from just inside, so no old sky rides along
    solid = (cv2.erode((a > 0.97).astype(np.uint8), np.ones((3, 3))) > 0).astype(np.float32)
    near_col = blur(color * solid[..., None], 1.5) / np.maximum(blur(solid, 1.5), 1e-3)[..., None]
    e = ((solid == 0) & (blur(solid, 1.5) > 0.02))[..., None]
    color = np.where(e, near_col, color)
    out[name] = np.dstack([color, alpha])


def save(name, picture, box, glow, spread, strength):
    """Saves the part of `picture` in `box`, with a soft light round it so it belongs to the sky."""
    left, top, right, bottom = box
    alpha = picture[..., 3]
    halo = np.clip(blur(alpha, spread) * strength, 0, 1) * (1 - blur(alpha > 0.1, 0.8))
    whole = alpha + halo * (1 - alpha)
    color = (
        picture[..., :3] * alpha[..., None] + np.array(glow) / 255 * (halo * (1 - alpha))[..., None]
    ) / np.maximum(whole, 1e-3)[..., None]
    done = np.dstack([color, whole])[top:bottom, left:right]
    Image.fromarray((np.clip(done, 0, 1) * 255).astype("uint8")).save(
        OUT / f"{name}.webp", quality=90, method=6
    )


lavender = (150, 118, 240)
save("girl", out["girl"], (170, 356, 870, 890), lavender, 14, 0.55)
save("pup", out["pup"], (672, 254, 1068, 602), lavender, 14, 0.55)
yellow = smooth(local[..., 1], 0.68, 0.84) * smooth(local[..., 0], 0.85, 0.95)
count, parts, sizes, _ = cv2.connectedComponentsWithStats((yellow[388:476, 616:704] > 0.4).astype(np.uint8))
star = np.zeros((H, W), np.float32)
star[388:476, 616:704] = parts == 1 + np.argmax(sizes[1:, 4])
star = blur(star, 0.8)
save("star", np.dstack([src, star]), (580, 352, 740, 512), (255, 196, 120), 13, 1.1)
