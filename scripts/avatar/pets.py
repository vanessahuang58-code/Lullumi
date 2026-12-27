"""Paints each friend's markings, eye colours and eyelashes, for the friend as painted and in each of its outfits.

Run `python3 scripts/avatar/pets.py` after changing a painting in
assets/avatar/pets/cut/ or assets/avatar/pets/outfits/; never edit the generated
files by hand. Needs Pillow, NumPy and OpenCV.

Places below are in the pixels of the friend's own 360 x 360 cut-out. An outfit
is a painting of its own, so the places are moved onto it by matching the two
pictures, and nothing is drawn where the outfit covers the friend.

It writes assets/avatar/pets/layers/<name>-<outfit>.webp (0 is no outfit), frames
stacked top to bottom: one per eye colour after Natural, eyelashes, then one per
marking; and src/avatar/pet-layers.json, with each friend's markings and the colour its own eyes glow in.
"""

import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
PETS = ROOT / 'assets/avatar/pets'
SIZE = 360
BIG = 4  # shapes are drawn this much bigger, then shrunk for soft edges


def dots(r, *points):
    return ('dots', r, points)


def line(w, *points):
    return ('line', w, points)


def facets(*points):
    """The painting's own facets under these points."""
    return ('facets', 0, points)


def patch(*points):
    return ('patch', 0, points)


# Each friend: its near eye's outline from the outer corner over the top, the irises
# as (centre x, centre y, half width, half height), and its markings: a colour and shapes.
FRIENDS = {
    'fox': dict(
        cut='lumi',
        eye=[(200, 163), (214, 142), (228, 129), (242, 125), (256, 129), (268, 142), (275, 155), (262, 163), (240, 167), (222, 165)],
        irises=[(252, 147, 22, 20), (309, 119, 10, 14)],
        marks={
            'Patches': ('#FFE6C8', [facets((155, 302), (173, 317), (191, 288), (58, 250), (223, 250), (36, 280))]),
            'Freckles': ('#A8481C', [dots(3.1, (222, 184), (234, 178), (246, 186), (257, 177), (238, 193), (212, 178), (268, 186), (299, 170), (308, 176), (312, 166))]),
            'Stripes': ('#8C3516', [line(9, (14, 262), (44, 262), (74, 244)), line(10, (20, 290), (60, 288), (98, 264)), line(10, (38, 320), (82, 316), (124, 290)), line(8, (134, 304), (156, 300), (176, 284)), line(8, (134, 328), (160, 322), (186, 304)), line(7, (190, 256), (210, 254), (228, 240)), line(7, (206, 282), (224, 276), (240, 260)), line(7, (212, 84), (214, 98), (222, 112)), line(6, (232, 76), (233, 88), (237, 100)), line(6, (160, 152), (176, 150), (192, 156))]),
        },
    ),
    'wolf': dict(
        cut='luna',
        eye=[(203, 162), (216, 143), (230, 130), (244, 127), (258, 130), (270, 142), (278, 153), (262, 165), (242, 169), (225, 166)],
        irises=[(252, 147, 22, 20), (310, 122, 9, 14)],
        marks={
            'Patches': ('#4A3789', [patch((190, 150), (196, 128), (218, 112), (250, 108), (276, 122), (290, 150), (276, 172), (240, 180), (206, 172)), facets((144, 317), (173, 302), (101, 252), (150, 285))]),
            'Stripes': ('#43307F', [line(8, (40, 262), (62, 262), (86, 246)), line(9, (28, 296), (58, 292), (86, 274)), line(8, (138, 302), (158, 298), (178, 284)), line(8, (134, 326), (160, 320), (186, 304)), line(7, (204, 92), (210, 104), (220, 114)), line(7, (216, 78), (220, 90), (230, 100)), line(7, (176, 146), (188, 142), (200, 146)), line(6, (156, 178), (176, 172), (194, 178)), line(6, (172, 196), (190, 188), (208, 190))]),
            'Freckles': ('#6B4DA6', [dots(3.1, (222, 186), (234, 179), (246, 187), (257, 178), (238, 195), (212, 180), (268, 188), (300, 174), (310, 178), (314, 169))]),
        },
    ),
    'firefly': dict(
        cut='lulu',
        eye=[(215, 203), (218, 180), (228, 162), (243, 153), (262, 153), (280, 165), (290, 190), (277, 207), (262, 210), (235, 205)],
        irises=[(265, 183, 24, 25), (337, 167, 11, 20)],
        marks={
            'Stripes': ('#E08A20', [line(11, (92, 290), (112, 318), (118, 352)), line(12, (122, 262), (146, 296), (152, 346)), line(8, (190, 146), (202, 134), (220, 126)), line(8, (178, 168), (192, 152), (212, 142)), line(7, (280, 118), (296, 126), (304, 138)), line(7, (174, 214), (186, 226), (202, 232))]),
            'Spots': ('#EC9A2C', [dots(8, (196, 152), (126, 330)), dots(6, (214, 136), (182, 178), (106, 306), (150, 316), (140, 282)), dots(4.5, (198, 172), (178, 200), (124, 298), (286, 132), (300, 144), (166, 334))]),
            'Freckles': ('#D9771E', [dots(3.2, (224, 222), (236, 216), (248, 224), (259, 217), (240, 231), (270, 226), (322, 216), (331, 222), (338, 213))]),
        },
    ),
    'bunny': dict(
        cut='dream',
        eye=[(159, 148), (164, 128), (176, 110), (194, 101), (215, 106), (230, 122), (236, 136), (222, 147), (203, 155), (185, 154), (172, 150)],
        irises=[(205, 128, 29, 25), (277, 102, 11, 19)],
        marks={
            'Patches': ('#D9A27C', [patch((144, 150), (146, 118), (164, 94), (196, 84), (228, 94), (248, 122), (248, 146), (224, 164), (186, 170), (158, 166)), patch((8, 216), (24, 190), (46, 196), (38, 224), (18, 262), (4, 246)), facets((144, 302), (173, 317), (126, 288), (72, 270), (61, 310))]),
            'Freckles': ('#C98468', [dots(3.2, (196, 172), (208, 166), (220, 174), (231, 166), (212, 182), (186, 166), (242, 172), (280, 140), (288, 146), (292, 136))]),
            'Spots': ('#D7A585', [dots(9, (146, 296), (74, 300)), dots(7, (174, 280), (172, 316), (92, 270), (196, 60), (30, 216), (346, 186)), dots(5, (150, 324), (190, 296), (190, 336), (216, 44), (176, 44), (60, 322), (112, 288), (44, 178), (338, 210), (206, 262))]),
        },
    ),
    'cat': dict(
        cut='nova',
        eye=[(164, 163), (185, 147), (207, 136), (230, 134), (250, 145), (270, 170), (255, 181), (232, 187), (205, 181), (185, 173)],
        irises=[(233, 162, 27, 23), (311, 138, 11, 21)],
        marks={
            'Tabby stripes': ('#2B1556', [line(9, (8, 236), (28, 226), (54, 230)), line(9, (14, 206), (34, 200), (60, 210)), line(9, (10, 268), (32, 254), (58, 252)), line(9, (28, 302), (46, 284), (68, 276)), line(9, (46, 176), (56, 188), (74, 200)), line(8, (134, 302), (152, 296), (176, 280)), line(8, (132, 326), (156, 318), (188, 300)), line(8, (204, 268), (222, 262), (238, 248)), line(7, (226, 92), (226, 106), (232, 120)), line(7, (206, 98), (208, 112), (216, 126)), line(7, (188, 106), (192, 120), (202, 132)), line(7, (146, 176), (164, 174), (180, 182)), line(6, (150, 194), (168, 188), (188, 190))]),
            'Patches': ('#F1DDF3', [facets((144, 310), (173, 288), (36, 209), (22, 252), (220, 262))]),
            'Spots': ('#D3AEEF', [dots(7.5, (150, 300), (28, 230)), dots(6, (174, 286), (176, 314), (44, 190), (30, 268), (222, 262), (56, 300)), dots(4.5, (154, 326), (134, 316), (20, 250), (44, 214), (74, 180), (230, 284), (40, 288), (196, 118), (210, 106), (226, 100))]),
        },
    ),
    'bear': dict(
        cut='barnaby',
        eye=[(180, 132), (182, 110), (193, 92), (210, 82), (228, 84), (240, 98), (243, 114), (232, 126), (215, 132), (195, 131)],
        irises=[(219, 106, 22, 21), (278, 72, 9, 14)],
        marks={
            'Patches': ('#F6D3A4', [patch((168, 136), (166, 106), (180, 78), (208, 66), (236, 70), (252, 88), (248, 104), (238, 134), (204, 146), (180, 146)), facets((180, 238), (151, 259), (122, 310), (108, 288), (100, 48))]),
            'Spots': ('#8E4020', [dots(7, (120, 282), (192, 240)), dots(5.5, (136, 302), (110, 302), (182, 52), (206, 254), (212, 296)), dots(4.2, (198, 44), (170, 62), (214, 54), (176, 256), (124, 318), (94, 54), (104, 70), (148, 276), (226, 312), (160, 160), (146, 144))]),
            'Freckles': ('#8A3C1C', [dots(3.2, (188, 156), (199, 149), (210, 157), (221, 149), (204, 166), (178, 149), (230, 158), (302, 128), (309, 134), (311, 124))]),
        },
    ),
    'mouse': dict(
        cut='cheddar',
        eye=[(127, 130), (128, 108), (138, 90), (155, 82), (175, 84), (192, 98), (199, 115), (196, 128), (180, 134), (160, 132), (142, 129)],
        irises=[(174, 108, 26, 25), (263, 88, 12, 20)],
        marks={
            'Spots': ('#C4641A', [dots(7, (96, 112), (112, 306), (194, 52)), dots(5.5, (112, 92), (86, 136), (104, 328), (214, 62), (178, 64), (286, 306)), dots(4.2, (82, 156), (104, 134), (128, 74), (122, 286), (204, 76), (230, 74), (276, 320), (142, 262), (108, 256))]),
            'Patches': ('#FFF0D2', [patch((80, 150), (82, 122), (104, 92), (122, 76), (124, 100), (114, 130), (100, 146)), patch((194, 48), (220, 48), (240, 62), (232, 82), (208, 88), (194, 70)), patch((92, 306), (110, 288), (124, 302), (118, 326), (98, 330))]),
            'Stripes': ('#B25216', [line(8, (184, 46), (188, 62), (198, 78)), line(8, (204, 46), (208, 62), (216, 80)), line(7, (224, 50), (228, 64), (234, 78)), line(7, (72, 150), (90, 144), (112, 146)), line(7, (78, 126), (96, 120), (118, 122)), line(7, (92, 102), (108, 98), (126, 100)), line(8, (88, 326), (104, 316), (112, 300)), line(8, (104, 344), (122, 330), (126, 316)), line(7, (288, 300), (280, 312), (268, 320)), line(7, (120, 264), (136, 270), (154, 266))]),
        },
    ),
    'panda': dict(
        cut='mochi',
        eye=[(113, 165), (122, 130), (145, 114), (172, 117), (186, 130), (180, 160), (160, 185), (130, 187)],
        irises=[(158, 146, 22, 24), (238, 120, 15, 16)],
        marks={
            'Patches': ('#D59A6C', [patch((96, 122), (110, 94), (134, 76), (156, 72), (160, 90), (140, 106), (118, 126), (104, 142)), patch((68, 300), (78, 274), (104, 264), (112, 280), (94, 304), (84, 332), (72, 322)), patch((78, 176), (90, 158), (108, 164), (116, 190), (110, 206), (92, 200))]),
            'Spots': ('#CF9469', [dots(7, (128, 92), (88, 290)), dots(5.5, (148, 82), (108, 112), (106, 272), (78, 312), (208, 334), (186, 84)), dots(4.2, (168, 76), (94, 142), (130, 106), (204, 78), (92, 324), (120, 268), (196, 318), (222, 344), (90, 164))]),
            'Freckles': ('#BC7350', [dots(3.2, (178, 190), (190, 184), (200, 192), (184, 200), (168, 198), (196, 202), (252, 160), (262, 165), (268, 156), (258, 173))]),
        },
    ),
    'hedgehog': dict(
        cut='bramble',
        eye=[(202, 164), (212, 145), (226, 127), (243, 121), (262, 130), (278, 158), (262, 168), (240, 172), (225, 165)],
        irises=[(249, 146, 25, 23), (316, 120, 9, 18)],
        marks={
            'Patches': ('#C68A5E', [patch((188, 164), (196, 136), (214, 114), (244, 106), (272, 118), (292, 156), (276, 180), (236, 186), (204, 180)), patch((250, 232), (274, 228), (280, 256), (268, 284), (252, 272)), patch((186, 262), (204, 240), (218, 256), (214, 286), (192, 292))]),
            'Freckles': ('#A65C36', [dots(3.2, (222, 190), (234, 183), (246, 191), (257, 183), (238, 200), (212, 184), (268, 192), (314, 182), (322, 187), (326, 178))]),
            'Spots': ('#EFC99B', [dots(6.5, (96, 116), (62, 214)), dots(5.5, (126, 76), (70, 158), (112, 160), (184, 44), (86, 330), (48, 262)), dots(4.2, (150, 46), (102, 92), (58, 186), (92, 188), (218, 38), (250, 32), (142, 104), (40, 232), (64, 290), (212, 66), (120, 198))]),
        },
    ),
}
EYES = [('Brown', '#8A5426'), ('Hazel', '#A08A3C'), ('Amber', '#DB962C'), ('Green', '#5FA04C'), ('Grey blue', '#6F9BB8')]


def rgb(hexa):
    return np.array([int(hexa[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def load(path):
    return np.asarray(Image.open(path).convert('RGBA')).astype(np.float32) / 255


def light(im):
    return im[..., :3] @ np.array([.3, .59, .11], np.float32)


def matching(base, other):
    """The affine that lays the plain painting over the one in an outfit."""
    gray = [np.round(255 * (light(i) * i[..., 3] + .5 * (1 - i[..., 3]))).astype(np.uint8) for i in (base, other)]
    sift = cv2.SIFT_create(4000, contrastThreshold=.01)
    (ka, da), (kb, db) = (sift.detectAndCompute(g, None) for g in gray)
    good = [m for m, n in cv2.BFMatcher().knnMatch(da, db, k=2) if m.distance < .78 * n.distance]
    a = np.float32([ka[m.queryIdx].pt for m in good])
    b = np.float32([kb[m.trainIdx].pt for m in good])
    M, inside = cv2.estimateAffine2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=2.5, maxIters=20000)
    return M.astype(np.float32), int(inside.sum())


def smooth_line(points, n=60):
    p, q, r = (np.array(v, np.float32) for v in points)
    q = 2 * q - (p + r) / 2
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 2 * p + 2 * t * (1 - t) * q + t ** 2 * r


def facet_mask(im, points):
    """Whole facets, found by filling out from each point to where the paint changes."""
    a = (im * 255).round().astype(np.uint8)
    flat = cv2.pyrMeanShiftFiltering(np.where(a[..., 3:] > 200, a[..., :3], 0).astype(np.uint8), 5, 14, maxLevel=0)
    found = np.zeros((SIZE + 2, SIZE + 2), np.uint8)
    for x, y in points:
        cv2.floodFill(flat.copy(), found, (x, y), 0, (9,) * 3, (9,) * 3, 4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE)
    m = cv2.morphologyEx((found[1:-1, 1:-1] > 0).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    # Straight cuts, like the rest of the painting.
    outlines, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    out = np.zeros((SIZE, SIZE), np.uint8)
    cv2.fillPoly(out, [cv2.approxPolyDP(o, 4.5, True) for o in outlines if cv2.contourArea(o) > 60], 255, cv2.LINE_AA)
    return out


def draw(shapes, M, base=None):
    """Shapes as a soft mask, moved by M: dots, lines that thin out to both ends, and faceted patches."""
    out = np.zeros((SIZE * BIG, SIZE * BIG), np.uint8)
    grow = float(np.sqrt(abs(np.linalg.det(M[:, :2]))))
    at = lambda pts: np.float32(pts) @ M[:, :2].T + M[:, 2]
    rng = np.random.default_rng(7)
    for kind, size, points in shapes:
        if kind == 'dots':
            for x, y in at(points):
                # Seven or so unequal sides, like the facets of the painting.
                turn = np.linspace(0, 2 * np.pi, 9)[:-1] + rng.uniform(-.2, .2, 8)
                r = size * grow * rng.uniform(.88, 1.08, 8)
                ring = np.stack([x + r * 1.06 * np.cos(turn), y + r * .94 * np.sin(turn)], 1)
                cv2.fillPoly(out, [np.round(ring * BIG).astype(np.int32)], 255, cv2.LINE_AA)
        elif kind == 'line':
            c = at(smooth_line(points))
            d = np.gradient(c, axis=0)
            n = np.stack([-d[:, 1], d[:, 0]], 1) / np.hypot(*d.T)[:, None]
            w = size * grow / 2 * np.sin(np.pi * np.linspace(0, 1, len(c)) ** .8)[:, None] ** .8
            cv2.fillPoly(out, [np.round(np.vstack([c + n * w, (c - n * w)[::-1]]) * BIG).astype(np.int32)], 255, cv2.LINE_AA)
        elif kind == 'facets':
            big = cv2.warpAffine(facet_mask(base, points), np.float32(M) * BIG, (SIZE * BIG, SIZE * BIG), flags=cv2.INTER_CUBIC)
            out = np.maximum(out, np.clip((big.astype(np.float32) - 128) * 3 + 128, 0, 255).astype(np.uint8))
        else:
            cv2.fillPoly(out, [np.round(at(points) * BIG).astype(np.int32)], 255, cv2.LINE_AA)
    return cv2.resize(out, (SIZE, SIZE), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def recolor(im, mask, color):
    """The painting's own facets and light in another colour, where the mask is."""
    L = light(im)
    L = cv2.GaussianBlur(L, (0, 0), .6)
    solid = mask > .5
    if not solid.any():
        return np.zeros((SIZE, SIZE, 4), np.float32)
    # Each shape against its own surroundings, so one in the shade is as clear as one in the light.
    _, parts = cv2.connectedComponents((mask > .02).astype(np.uint8))
    out = np.zeros((SIZE, SIZE, 3), np.float32)
    for i in range(1, parts.max() + 1):
        here = parts == i
        ratio = L / max(np.median(L[here]), .05)
        out[here] = (rgb(color) * np.clip(1 + (ratio - 1) * .55, .72, 1.22)[..., None])[here]
    return np.dstack([out.clip(0, 1), mask * .92])


def eyes(im, irises, M, color, lens):
    """Irises in another colour: dark at the top, glowing at the bottom, the shine and pupil kept."""
    out = np.zeros((SIZE, SIZE, 4), np.float32)
    yy, xx = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32)
    inv = cv2.invertAffineTransform(M)
    u, v = (inv[i, 0] * xx + inv[i, 1] * yy + inv[i, 2] for i in (0, 1))
    L = light(im)
    top = im[..., :3].max(-1)
    pale = np.clip((im[..., :3].min(-1) - .42) / .1, 0, 1)
    c = rgb(color)
    for x, y, rx, ry in irises:
        dx, dy = (u - x) / rx, (v - y) / ry
        d = np.hypot(dx, dy)
        # The iris, and any of its old colour left just outside the oval.
        colorful = np.clip((top - im[..., :3].min(-1) - .22) / .12, 0, 1) * np.clip((1.45 - d) * min(rx, ry) / 1.6, 0, 1) * lens
        inside = np.maximum(np.clip((1 - d) * min(rx, ry) / 1.6, 0, 1), colorful) * (1 - pale) 
        glow = np.clip((dy + .25) / 1.1, 0, 1) ** .8 * np.clip((d - .28) / .25, 0, 1)
        rim = np.clip((d - .86) / .16, 0, 1) * np.clip(1.6 - d, 0, 1)
        dark = c * .2 + np.array([.05, .03, .07])
        k = (glow * (1 - .55 * rim))[..., None]
        shade = dark * (1 - k) + (c * 1.12).clip(0, 1) * k
        shade = shade * (1 + .35 * (cv2.GaussianBlur(L, (0, 0), 1) - .25))[..., None]
        out[..., :3] = np.where((inside > out[..., 3])[..., None], shade, out[..., :3])
        out[..., 3] = np.maximum(out[..., 3], inside)
    return out.clip(0, 1)


def lashes(friend, M):
    out = np.zeros((SIZE * BIG, SIZE * BIG), np.uint8)
    at = lambda p: M[:, :2] @ np.float32(p) + M[:, 2]

    def flick(root, angle, length, width):
        a = np.deg2rad(angle)
        d = np.array([np.cos(a), np.sin(a)])
        up = np.array([0, -1])
        t = np.linspace(0, 1, 24)[:, None]
        c = np.array(root) + d * length * t + up * length * .38 * t ** 2
        c = np.array([at(p) for p in c])
        g = np.gradient(c, axis=0)
        n = np.stack([-g[:, 1], g[:, 0]], 1) / np.hypot(*g.T)[:, None]
        w = width / 2 * (1 - t) ** .7
        cv2.fillPoly(out, [np.round(np.vstack([c + n * w, (c - n * w)[::-1]]) * BIG).astype(np.int32)], 255, cv2.LINE_AA)

    lid = np.float32(friend['eye'][:4])
    step = np.r_[0, np.cumsum(np.hypot(*np.diff(lid, axis=0).T))]
    on = lambda f: [np.interp(f * step[-1], step, lid[:, i]) for i in (0, 1)]
    inward = lambda p, q: [p[0] + q[0], p[1] + q[1]]
    for f, angle, length in ((.05, 188, 15), (.36, 208, 15), (.66, 228, 13)):
        flick(inward(on(f), (2.5, 2)), angle, length, 5.5)
    x, y, rx, ry = friend['irises'][1]
    for deg, angle, length in ((-72, -52, 8), (-38, -28, 8)):
        a = np.deg2rad(deg)
        flick((x + rx * 1.02 * np.cos(a), y + ry * 1.02 * np.sin(a)), angle, length, 3.6)
    m = cv2.resize(out, (SIZE, SIZE), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    return np.dstack([np.broadcast_to(np.array([.15, .07, .2], np.float32), (SIZE, SIZE, 3)), m])


def layers(friend, variant):
    base = load(PETS / f"cut/{friend['cut']}.png")
    M, seen, n = np.float32([[1, 0, 0], [0, 1, 0]]), np.ones((SIZE, SIZE), np.float32), 0
    im = base
    if variant:
        im = load(PETS / f"outfits/{friend['cut']}-{variant}.png")
        M, n = matching(base, im)
        moved = cv2.warpAffine(base, M, (SIZE, SIZE))
        off = np.abs(moved[..., :3] * moved[..., 3:] - im[..., :3] * im[..., 3:]).max(-1)
        off = cv2.medianBlur((off * 255).astype(np.uint8), 5).astype(np.float32) / 255
        worn = (cv2.GaussianBlur(off, (0, 0), 2) > .15).astype(np.uint8)
        worn = cv2.morphologyEx(worn, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        worn = cv2.dilate(worn, np.ones((3, 3), np.uint8))
        seen = 1 - cv2.GaussianBlur(worn.astype(np.float32), (0, 0), .7)
    body = cv2.erode((im[..., 3] > .9).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32)
    body = cv2.GaussianBlur(body, (0, 0), .6) * seen
    eye = draw([patch(*friend['eye'])], M)
    eye = cv2.dilate(eye, np.ones((3, 3), np.uint8))
    x, y, rx, ry = friend['irises'][1]
    far = [(x + (rx + 3) * np.cos(a), y + (ry + 3) * np.sin(a)) for a in np.linspace(0, 6.28, 24)]
    fur = body * (1 - eye) * (1 - draw([patch(*far)], M))
    frames = [eyes(im, friend['irises'], M, color, np.maximum(cv2.erode(eye, np.ones((3, 3), np.uint8)), draw([patch(*far)], M))) for _, color in EYES]
    frames.append(lashes(friend, M))
    frames += [recolor(im, draw(shapes, M, base) * fur, color) for color, shapes in friend['marks'].values()]
    return np.vstack(frames).clip(0, 1), n


def one(job):
    friend, variant = job
    sheet, n = layers(FRIENDS[friend], variant)
    path = PETS / f"layers/{FRIENDS[friend]['cut']}-{variant}.webp"
    Image.fromarray((sheet * 255).round().astype(np.uint8)).save(path, quality=90, alpha_quality=95, method=5)
    return f'{path.name} {n}'


def main():
    from multiprocessing import Pool
    jobs = [(f, v) for f, friend in FRIENDS.items() for v in range(1 + len(list(PETS.glob(f"outfits/{friend['cut']}-*.png"))))]
    with Pool() as pool:
        print(pool.map(one, jobs))
    info = {}
    for name, friend in FRIENDS.items():
        im = load(PETS / f"cut/{friend['cut']}.png")
        x, y, rx, ry = friend['irises'][0]
        # The colour of the lower part of the near eye, where the iris glows.
        glow = im[y + ry // 2:y + ry - 3, x - rx // 3:x + rx // 3, :3].reshape(-1, 3)
        own = np.median(glow, 0) * 255
        info[name] = {'markings': list(friend['marks']), 'eye': '#%02X%02X%02X' % tuple(int(v) for v in own)}
    (ROOT / 'src/avatar/pet-layers.json').write_text(json.dumps(info, indent=2) + '\n')


if __name__ == '__main__':
    main()
