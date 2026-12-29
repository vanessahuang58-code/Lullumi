from pathlib import Path
import cv2, numpy as np, sys
from scipy.interpolate import splprep, splev
from scipy import ndimage as ni
from lama import lama

ROOT = str(Path(__file__).parents[2])
B = ROOT + "/assets/books/dinosaur-who-ate-the-homework/page-%02d.webp"
# (a,b,x,y) turn, size and place from page 5's head
AT = {
    1: (1.0034, 0.0124, -8.85, -2.81),
    2: (1.0009, 0.0013, -0.81, -2.07),
    3: (0.924, -0.0486, 9.87, 25.22),
    4: (1.0007, 0.0009, -0.79, -0.88),
    5: (1.0, 0.0, 0.0, 0.0),
    6: (1.0008, 0.0011, -1.01, -0.16),
    7: (1.0008, 0.0003, -0.26, -0.56),
    8: (0.6258, 0.0151, 170.71, 286.47),
}
SK = np.array(
    [
        (252, 608),
        (233, 560),
        (228, 505),
        (236, 448),
        (258, 400),
        (300, 358),
        (360, 331),
        (425, 321),
        (495, 321),
        (556, 336),
        (602, 372),
        (630, 418),
        (641, 468),
        (638, 520),
        (626, 556),
    ],
    float,
)
FACE = np.array(
    [
        (345, 540),
        (352, 520),
        (370, 494),
        (400, 484),
        (440, 488),
        (470, 500),
        (530, 495),
        (552, 474),
        (590, 474),
        (614, 500),
        (616, 560),
        (610, 640),
        (560, 700),
        (420, 705),
        (340, 664),
        (335, 600),
    ],
    float,
)
EAR_L = np.array(
    [
        (250, 606),
        (260, 594),
        (272, 592),
        (282, 604),
        (290, 620),
        (300, 640),
        (304, 668),
        (280, 664),
        (262, 645),
    ],
    float,
)
EAR_R = np.array([(627, 556), (638, 556), (644, 575), (640, 605), (626, 620)], float)
TEACHER = np.array(
    [
        (130, 500),
        (200, 492),
        (236, 500),
        (262, 521),
        (287, 533),
        (303, 545),
        (318, 565),
        (328, 585),
        (331, 608),
        (328, 632),
        (322, 650),
        (316, 664),
        (322, 685),
        (326, 712),
        (322, 735),
        (306, 753),
        (292, 760),
        (300, 776),
        (330, 780),
        (354, 768),
        (352, 800),
        (318, 832),
        (322, 850),
        (290, 880),
        (300, 940),
        (330, 1010),
        (240, 1130),
        (60, 1130),
        (40, 700),
        (60, 560),
    ],
    float,
)  # stands in front of the hero on page 8


def put(p, at):
    a, b, x, y = at
    return np.stack([a * p[..., 0] + b * p[..., 1] + x, -b * p[..., 0] + a * p[..., 1] + y], -1)


def ell(cx, cy, rx, ry):
    t = np.linspace(0, 2 * np.pi, 90)
    return np.stack([cx + rx * np.cos(t), cy + ry * np.sin(t)], 1)


PUFFS = [ell(212, 372, 158, 160), ell(612, 336, 148, 152)]
HEAD = np.array(
    [
        (330, 290),
        (520, 290),
        (650, 400),
        (660, 520),
        (668, 560),
        (620, 560),
        (600, 440),
        (320, 480),
        (330, 600),
        (345, 715),
        (300, 715),
        (200, 600),
        (200, 400),
    ],
    float,
)


def poly(pts, sh):
    m = np.zeros(sh, np.uint8)
    cv2.fillPoly(m, [np.int32(pts * 16)], 1, cv2.LINE_8, 4)
    return m > 0


def smooth(pts, n=400):
    t, _ = splprep(pts.T, s=60)
    return np.stack(splev(np.linspace(0, 1, n), t), 1)


def masks(im, at):
    sh = im.shape[:2]
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(int)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    puffs = np.any([poly(put(q, at), sh) for q in PUFFS], 0)
    box = puffs | poly(put(HEAD, at), sh)
    face = poly(put(FACE, at), sh)
    dark = (v < 125) & ((h < 14) | (h > 165)) | (v < 75)
    pink = ((h > 165) | (h < 4)) & (v > 120) & (s > 60)
    m = (dark | pink) & box & ~face
    lab, n = ni.label(ni.binary_closing(m, iterations=2))
    sz = ni.sum(m, lab, range(1, n + 1))
    k = 1 + int(np.argmax(sz))
    H = ni.binary_fill_holes(lab == k)
    near = ni.binary_dilation(H, iterations=26)
    for j in range(1, n + 1):  # loose curls
        if sz[j - 1] > 12 and (near & (lab == j)).any():
            H |= lab == j
    # her hairline stays clear of the ears and cheeks
    ears = poly(put(EAR_L, at), sh) | poly(put(EAR_R, at), sh)
    H = (H | puffs & ~poly(put(BROW, at), sh)) & ~ears
    return H, box, face | ears


BROW = np.array(
    [
        (480, 404),
        (520, 420),
        (560, 436),
        (600, 470),
        (622, 520),
        (560, 560),
        (320, 560),
        (330, 480),
        (420, 440),
    ],
    float,
)
# the whole forehead down to the brows is painted fresh
BARE = np.array(
    [
        (300, 400),
        (640, 400),
        (640, 530),
        (622, 530),
        (612, 498),
        (592, 472),
        (550, 470),
        (530, 488),
        (500, 520),
        (440, 500),
        (434, 486),
        (400, 482),
        (368, 490),
        (348, 520),
        (338, 560),
        (334, 600),
        (290, 590),
    ],
    float,
)

# worried brows, higher than on the other pages, the creases beside them, and a drop of sweat
WORRY = {
    4: [
        [(374, 520), (400, 507), (425, 496), (438, 487), (448, 491), (445, 502), (430, 514)],
        [(451, 484), (459, 485), (461, 496), (453, 507), (447, 505)],
        [(344, 512), (348, 526), (354, 540), (353, 552), (344, 559), (336, 552), (336, 540)],
        [(538, 483), (546, 480), (570, 491), (600, 499), (600, 505), (575, 508), (552, 501)],
        [(529, 482), (535, 483), (540, 497), (535, 500), (529, 492)],
    ],
    5: [
        [(368, 528), (376, 515), (400, 507), (435, 492), (443, 497), (438, 509), (420, 518)],
        [(446, 490), (453, 490), (452, 503), (444, 507)],
        [(543, 490), (549, 484), (570, 493), (590, 499), (605, 511), (580, 510), (555, 505)],
        [(535, 484), (540, 485), (546, 498), (541, 501), (535, 492)],
    ],
}
WORRY[4][0] += [(405, 522), (375, 524)]
WORRY[5][0] += [(395, 523), (372, 531)]
# curls so thin and pale that color misses them
LOOSE = {
    5: [
        [(92, 446), (100, 440), (215, 480), (216, 508), (200, 525), (176, 524), (165, 511)],
        [(217, 542), (228, 542), (242, 590), (230, 588), (216, 572)],
    ]
}
LOOSE[5][0] += [(135, 510), (120, 492), (118, 476), (100, 472)]
# a mark LaMa leaves in the haze
HAZE = {5: [(104, 466), (185, 466), (188, 524), (106, 524)]}


def bald(p, at):
    im = cv2.imread(B % p)
    sh = im.shape[:2]
    H, box, face = masks(im, at)
    for q in LOOSE.get(p, []):
        H |= poly(np.array(q, float), sh) & ~face
    G = ni.binary_dilation(H, iterations=max(6, int(11 * at[0]))) & ~face
    G0 = G
    bare = poly(put(BARE, at), sh)
    if p == 8:
        t = poly(TEACHER, sh)
        G &= ~ni.binary_erosion(t)
        G0 = G
    c = "out/bg%d-%d.png" % (p, int(G.sum()))
    import os  # the slow step, kept

    if not os.path.exists(c):
        cv2.imwrite(c, lama(im, G))
    bg = cv2.imread(c)
    if p in HAZE:
        a = cv2.GaussianBlur(poly(np.array(HAZE[p], float), sh).astype(np.float32), (0, 0), 6)
        far = cv2.GaussianBlur(cv2.medianBlur(bg, 41), (0, 0), 9)
        bg = (bg * (1 - a[..., None]) + far * a[..., None]).astype(np.uint8)
    sk = smooth(put(SK, at))
    low = put(np.array([(600, 600), (500, 640), (350, 640)], float), at)
    S = poly(np.vstack([sk, low]), sh)
    fill = S & (
        G
        | bare
        | poly(put(np.array([(150, 250), (700, 250), (700, 420), (150, 420)], float), at), sh)
    )
    # skin carries on from the forehead that shows
    seen = S & ~ni.binary_dilation(G | bare, iterations=5) & ~face
    mid = poly(put(np.array([(440, 440), (540, 440), (530, 480), (445, 480)], float), at), sh)
    base = np.median(im[mid & ~H], 0)
    f = im.astype(np.float64)
    ok = seen & (np.abs(f - base).max(-1) < 26)
    w = ok.astype(np.float64)
    g = cv2.GaussianBlur(w, (0, 0), 14)
    skin = (cv2.GaussianBlur(f * w[..., None], (0, 0), 14) + 0.05 * base) / (g + 0.05)[..., None]
    d = ni.distance_transform_edt(S)
    e = np.exp(-((d / 16.0) ** 1.3))[..., None]
    skin = skin * (1 - e * np.array([0.36, 0.30, 0.14]))  # soft rim, like the cheeks
    out = bg.astype(np.float32)
    if p == 8:
        S &= ~t
        fill &= ~t
    fl = fill.astype(np.float32)
    soft = cv2.GaussianBlur(
        poly(put(np.array([(300, 440), (352, 440), (338, 700), (300, 700)], float), at), sh).astype(
            np.float32
        ),
        (0, 0),
        6,
    )
    fl = (
        cv2.GaussianBlur(fl, (0, 0), 2) * (1 - soft)
        + cv2.GaussianBlur(fl, (0, 0), 16 * at[0]) * soft
    )
    a = fl[..., None] * cv2.GaussianBlur(S.astype(np.float32), (0, 0), 0.7)[..., None]
    out = out * (1 - a) + skin * a
    ln = np.zeros(sh, np.uint8)
    wd = 4.2 * np.hypot(*at[:2])
    big = np.zeros((sh[0] * 3, sh[1] * 3), np.uint8)
    cv2.polylines(big, [np.int32(sk * 3 * 16)], False, 255, int(round(wd * 3)), cv2.LINE_AA, 4)
    la = (
        cv2.resize(big, sh[::-1], interpolation=cv2.INTER_AREA).astype(np.float32)[..., None]
        / 255
        * 0.95
    )
    if p == 8:
        la = la * ~t[..., None]
    out = out * (1 - la) + np.array([28, 34, 86.0]) * la
    for q in WORRY.get(p, []):
        a = cv2.GaussianBlur(poly(np.array(q, float), sh).astype(np.float32), (0, 0), 1)[..., None]
        out = out * (1 - a) + im * a
    return out.clip(0, 255).astype(np.uint8), H


if __name__ == "__main__":
    for p in map(int, sys.argv[1:]):
        o, H = bald(p, AT[p])
        cv2.imwrite(f"out/bald{p}.png", o)
        cv2.imwrite(f"out/H{p}.png", H.astype(np.uint8) * 255)
