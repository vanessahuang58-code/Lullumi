"""Paints each friend's markings, eye colours, eyelashes and closed eyes, for the friend as painted and in each of its outfits.

Run `python3 scripts/avatar/pets.py` after changing a painting in
assets/avatar/pets/cut/ or assets/avatar/pets/outfits/; never edit the generated
files by hand. Needs Pillow, NumPy and OpenCV.

Places below are in the pixels of the friend's own 360 x 360 cut-out. An outfit
is a painting of its own, so the places are moved onto it by matching the two
pictures, and nothing is drawn where the outfit covers the friend.

It writes assets/avatar/pets/layers/<name>-<outfit>.webp (0 is no outfit), frames
stacked top to bottom: one per eye colour after Natural, eyelashes, one per
marking, then the closed
eyes it blinks with; and src/avatar/pet-layers.json, with each friend's markings
and the colour its own eyes glow in.
"""

import json
import re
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


def patch(*points):
    return ('patch', 0, points)


# Each friend: its near eye's outline from the outer corner over the top, the irises
# as (centre x, centre y, half width, half height), the closed lids over both eyes as
# (centre x, centre y, half width, half height, turn; the near eye has no turn), and its markings: a colour and shapes.
FRIENDS = {
    'fox': dict(
        cut='lumi',
        eye=[(220, 162), (212, 144), (218, 128), (231, 121), (248, 126), (258, 148), (250, 162), (235, 166)],
        irises=[(245, 143, 13.5, 16), (288, 122.5, 8.5, 13.5)],
        lids=[(235, 144, 25.5, 25, 0), (285.5, 121.5, 18, 11.5, 68)],
        marks={
            'Patches': ('#FFE6C8', [dots(15, (155, 302), (173, 317), (191, 288))]),
            'Freckles': ('#A8481C', [dots(3.2, (222, 170), (231, 166), (240, 172), (248, 166), (234, 177), (215, 166), (257, 172))]),
            'Stripes': ('#8C3516', [line(9, (14, 262), (44, 262), (74, 244)), line(10, (20, 290), (60, 288), (98, 264)), line(10, (38, 320), (82, 316), (124, 290)), line(8, (134, 304), (156, 300), (176, 284)), line(8, (134, 328), (160, 322), (186, 304)), line(7, (190, 256), (210, 254), (228, 240)), line(7, (206, 282), (224, 276), (240, 260)), line(7, (216, 95), (217, 106), (223, 116)), line(6, (231, 90), (231, 99), (234, 108)), line(6, (176, 146), (188, 145), (200, 149))]),
        },
    ),
    'wolf': dict(
        cut='luna',
        eye=[(222, 149), (214, 134), (218, 118), (234, 108), (250, 116), (262, 137), (250, 146), (235, 150)],
        irises=[(243.5, 130, 15, 16), (290.5, 109.5, 10.5, 13)],
        lids=[(238, 129.5, 27.5, 24, 0), (291.5, 106, 18.5, 12.5, 62)],
        marks={
            'Patches': ('#5A4C86', [patch((193, 133), (198, 115), (216, 102), (242, 98), (263, 110), (274, 132), (263, 150), (234, 157), (206, 150)), dots(15, (144, 317), (173, 302), (101, 252), (150, 285))]),
            'Stripes': ('#4A3F78', [line(8, (40, 262), (62, 262), (86, 246)), line(9, (28, 296), (58, 292), (86, 274)), line(8, (138, 302), (158, 298), (178, 284)), line(8, (134, 326), (160, 320), (186, 304)), line(7, (204, 86), (209, 95), (217, 103)), line(7, (214, 74), (217, 84), (225, 92)), line(7, (182, 129), (192, 126), (201, 129)), line(6, (166, 156), (182, 151), (197, 155)), line(6, (179, 170), (193, 164), (208, 165))]),
            'Freckles': ('#6B4DA6', [dots(3.2, (219, 162), (229, 156), (239, 162), (248, 155), (232, 169), (211, 157), (257, 163))]),
        },
    ),
    'firefly': dict(
        cut='lulu',
        eye=[(224, 202), (218, 197), (226, 174), (250, 155), (268, 157), (280, 178), (272, 205), (245, 206)],
        irises=[(259, 182.5, 21.5, 23.5), (322.5, 169, 10.5, 18)],
        lids=[(249.5, 181.5, 35, 31, 0), (321, 166, 23.5, 13, 66)],
        marks={
            'Stripes': ('#E08A20', [line(11, (92, 290), (112, 318), (118, 352)), line(12, (122, 262), (146, 296), (152, 346)), line(8, (193, 149), (204, 139), (220, 132)), line(8, (183, 169), (195, 155), (213, 146)), line(7, (273, 125), (287, 133), (294, 143)), line(7, (179, 209), (189, 220), (203, 225))]),
            'Spots': ('#EC9A2C', [dots(8, (199, 155), (126, 330)), dots(6, (214, 141), (186, 177), (106, 306), (150, 316), (140, 282)), dots(4.5, (200, 172), (182, 197), (124, 298), (278, 138), (290, 148), (166, 334))]),
            'Freckles': ('#D9771E', [dots(3.2, (223, 216), (233, 211), (244, 218), (253, 212), (237, 225), (263, 220), (309, 212), (317, 217), (323, 209))]),
        },
    ),
    'bunny': dict(
        cut='dream',
        eye=[(178, 136), (171, 121), (178, 102), (194, 92), (209, 98), (226, 125), (210, 135), (195, 140)],
        irises=[(207, 116, 18.5, 19), (261.5, 97.5, 8.5, 14)],
        lids=[(198.5, 116.5, 30.5, 27, 0), (262, 95.5, 20, 11.5, 70)],
        marks={
            'Patches': ('#D9A27C', [patch((161, 132), (163, 108), (177, 90), (201, 83), (225, 91), (239, 112), (239, 130), (221, 143), (192, 147), (171, 144)), patch((8, 216), (24, 190), (46, 196), (38, 224), (18, 262), (4, 246)), dots(15, (144, 302), (173, 317), (126, 288), (72, 270), (61, 310))]),
            'Freckles': ('#C98468', [dots(3.2, (200, 149), (209, 145), (218, 151), (226, 145), (212, 182), (192, 144), (234, 150))]),
            'Spots': ('#D7A585', [dots(9, (146, 296), (74, 300)), dots(7, (174, 280), (172, 316), (92, 270), (201, 65), (30, 216), (346, 186)), dots(5, (150, 324), (190, 296), (190, 336), (216, 53), (186, 52), (60, 322), (112, 288), (44, 178), (338, 210), (206, 262))]),
        },
    ),
    'cat': dict(
        cut='nova',
        eye=[(213, 150), (210, 135), (216, 120), (231, 112), (246, 118), (260, 140), (250, 149), (235, 152), (220, 154)],
        irises=[(243, 134.5, 17, 16.5), (293.5, 114, 11, 15)],
        lids=[(234.5, 133.5, 28, 24, 0), (293, 112.5, 19.5, 13.5, 65)],
        marks={
            'Tabby stripes': ('#2B1556', [line(9, (8, 236), (28, 226), (54, 230)), line(9, (14, 206), (34, 200), (60, 210)), line(9, (10, 268), (32, 254), (58, 252)), line(9, (28, 302), (46, 284), (68, 276)), line(9, (46, 176), (56, 188), (74, 200)), line(8, (134, 302), (152, 296), (176, 280)), line(8, (132, 326), (156, 318), (188, 300)), line(8, (204, 268), (222, 262), (238, 248)), line(7, (234, 88), (235, 98), (240, 107)), line(7, (221, 93), (223, 103), (230, 112)), line(7, (210, 100), (213, 109), (221, 116)), line(7, (186, 149), (198, 146), (209, 151)), line(6, (190, 161), (201, 156), (215, 156))]),
            'Patches': ('#F1DDF3', [dots(15, (144, 310), (173, 288), (220, 262))]),
            'Spots': ('#D3AEEF', [dots(7.5, (150, 300), (28, 230)), dots(6, (174, 286), (176, 314), (44, 190), (30, 268), (222, 262), (56, 300)), dots(4.5, (154, 326), (134, 316), (20, 250), (44, 214), (74, 180), (230, 284), (40, 288), (216, 107), (224, 99), (235, 94))]),
        },
    ),
    'bear': dict(
        cut='barnaby',
        eye=[(189, 129), (180, 114), (184, 96), (202, 86), (218, 91), (228, 112), (219, 126), (204, 130)],
        irises=[(212.5, 107.5, 15.5, 19.5), (268, 93, 9, 14)],
        lids=[(204, 108, 26.5, 25, 0), (268, 90, 19, 14, 66)],
        marks={
            'Patches': ('#F6D3A4', [patch((164, 121), (169, 96), (187, 76), (212, 73), (234, 82), (243, 100), (237, 112), (222, 134), (191, 137), (172, 131)), dots(15, (180, 238), (151, 259), (122, 310), (108, 288), (100, 48))]),
            'Spots': ('#8E4020', [dots(7, (120, 282), (192, 240)), dots(5.5, (136, 302), (110, 302), (194, 55), (206, 254), (212, 296)), dots(4.2, (209, 52), (182, 61), (220, 64), (176, 256), (124, 318), (123, 37), (127, 53), (148, 276), (226, 312), (153, 138), (145, 122))]),
            'Freckles': ('#8A3C1C', [dots(3.2, (176, 141), (187, 138), (194, 147), (205, 143), (187, 153), (170, 133), (210, 152), (275, 144), (279, 150), (283, 143))]),
        },
    ),
    'mouse': dict(
        cut='cheddar',
        far_lashes=[(-56, 8.5), (-32, 8)],
        eye=[(142, 135), (138, 118), (145, 98), (166, 86), (186, 92), (204, 128), (192, 135), (166, 135)],
        irises=[(180, 113, 20, 21.5), (258.5, 100, 12, 18.5)],
        lids=[(171, 112.5, 36, 28.5, 0), (257.5, 97.5, 23, 16, 62)],
        marks={
            'Spots': ('#C4641A', [dots(7, (112, 113), (112, 306), (200, 65)), dots(5.5, (127, 96), (102, 133), (104, 328), (217, 75), (186, 75), (286, 306)), dots(4.2, (97, 150), (118, 132), (142, 81), (122, 286), (208, 87), (230, 86), (276, 320), (142, 262), (108, 256))]),
            'Patches': ('#FFF0D2', [patch((96, 145), (99, 121), (120, 96), (136, 83), (137, 104), (127, 129), (114, 142)), patch((200, 62), (223, 63), (240, 76), (232, 93), (211, 97), (199, 81)), patch((92, 306), (110, 288), (124, 302), (118, 326), (98, 330))]),
            'Stripes': ('#B25216', [line(8, (192, 60), (194, 74), (202, 88)), line(8, (209, 60), (212, 75), (218, 91)), line(7, (226, 65), (229, 77), (234, 90)), line(7, (89, 145), (105, 140), (124, 143)), line(7, (96, 124), (111, 120), (131, 122)), line(7, (109, 104), (123, 101), (139, 104)), line(8, (88, 326), (104, 316), (112, 300)), line(8, (104, 344), (122, 330), (126, 316)), line(7, (288, 300), (280, 312), (268, 320)), line(7, (120, 264), (136, 270), (154, 266))]),
        },
    ),
    'panda': dict(
        cut='mochi',
        shut_line='#D6BEC4',  # light, on its dark eye patches
        eye=[(148, 156), (145, 142), (148, 129), (159, 122), (172, 122), (184, 131), (186, 145), (178, 156), (164, 160)],
        irises=[(170, 141, 16, 17), (239.5, 118, 11.5, 14)],
        lids=[(165.5, 141.5, 23, 23, 0), (238, 116.5, 18, 14, 60)],
        marks={
            'Patches': ('#D59A6C', [patch((116, 120), (128, 96), (149, 80), (168, 77), (171, 92), (154, 106), (135, 124), (123, 138)), patch((68, 300), (78, 274), (104, 264), (112, 280), (94, 304), (84, 332), (72, 322)), patch((101, 167), (111, 152), (127, 157), (134, 179), (129, 193), (113, 188))]),
            'Spots': ('#CF9469', [dots(7, (144, 94), (88, 290)), dots(5.5, (161, 85), (126, 112), (106, 272), (78, 312), (208, 334), (194, 87)), dots(4.2, (178, 80), (114, 138), (145, 106), (210, 82), (92, 324), (120, 268), (196, 318), (222, 344), (111, 157))]),
            'Freckles': ('#BC7350', [dots(3.2, (188, 179), (198, 174), (207, 181), (193, 188), (179, 186), (203, 190), (252, 153), (261, 157), (266, 149), (257, 164))]),
        },
    ),
    'hedgehog': dict(
        cut='bramble',
        eye=[(222, 158), (216, 148), (223, 129), (241, 120), (256, 124), (269, 151), (252, 163)],
        irises=[(249.5, 143.5, 17.5, 20), (303, 122, 9, 15.5)],
        lids=[(242.5, 142, 30, 25, 0), (301.5, 122, 18.5, 12, 68)],
        marks={
            'Patches': ('#C68A5E', [patch((201, 159), (207, 136), (221, 118), (245, 111), (268, 121), (284, 151), (271, 171), (239, 176), (214, 171)), patch((250, 232), (274, 228), (280, 256), (268, 284), (252, 272)), patch((186, 262), (204, 240), (218, 256), (214, 286), (192, 292))]),
            'Freckles': ('#A65C36', [dots(3.2, (228, 179), (238, 173), (248, 180), (256, 173), (241, 187), (220, 174), (265, 180))]),
            'Spots': ('#EFC99B', [dots(6.5, (126, 121), (62, 214)), dots(5.5, (150, 89), (70, 158), (140, 156), (196, 62), (86, 330), (48, 262)), dots(4.2, (169, 64), (131, 102), (58, 186), (124, 179), (224, 57), (249, 52), (163, 111), (40, 232), (64, 290), (219, 80), (147, 186))]),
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


def draw(shapes, M):
    """Shapes as a soft mask, moved by M: dots, lines that thin out to both ends, and round-cornered patches."""
    out = np.zeros((SIZE * BIG, SIZE * BIG), np.uint8)
    grow = float(np.sqrt(abs(np.linalg.det(M[:, :2]))))
    at = lambda pts: np.float32(pts) @ M[:, :2].T + M[:, 2]
    for kind, size, points in shapes:
        if kind == 'dots':
            for x, y in at(points):
                size_xy = (int(size * grow * 1.06 * BIG), int(size * grow * .94 * BIG))
                cv2.ellipse(out, (int(x * BIG), int(y * BIG)), size_xy, 0, 0, 360, 255, -1, cv2.LINE_AA)
        elif kind == 'line':
            c = at(smooth_line(points))
            d = np.gradient(c, axis=0)
            n = np.stack([-d[:, 1], d[:, 0]], 1) / np.hypot(*d.T)[:, None]
            w = size * grow / 2 * np.sin(np.pi * np.linspace(0, 1, len(c)) ** .8)[:, None] ** .8
            cv2.fillPoly(out, [np.round(np.vstack([c + n * w, (c - n * w)[::-1]]) * BIG).astype(np.int32)], 255, cv2.LINE_AA)
        else:
            shape = np.zeros_like(out)
            cv2.fillPoly(shape, [np.round(at(points) * BIG).astype(np.int32)], 255, cv2.LINE_AA)
            soft = cv2.GaussianBlur(shape, (0, 0), 5 * BIG).astype(np.float32)
            out = np.maximum(out, np.clip((soft - 118) * 12, 0, 255).astype(np.uint8))
    return cv2.resize(out, (SIZE, SIZE), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def recolor(im, mask, color):
    """The painting's own light and shade in another colour, where the mask is."""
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
    low = im[..., :3].min(-1)
    # The white of the eye and the shine, but not a light violet iris.
    pale = np.clip((low - .42) / .1, 0, 1) * np.clip((.3 - (top - low)) / .1, 0, 1)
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


def nudge(base, im, M, lid):
    """How far an outfit picture's eye is from where M says it is: each was painted anew."""
    x, y, rx, ry = (float(v) for v in lid[:4])
    w, far = (round(1.15 * v) for v in (max(rx, ry), 10))
    u, v = np.round(np.float32([x, y]) @ M[:, :2].T + M[:, 2]).astype(int)
    flat = lambda a: (light(a) * a[..., 3]).astype(np.float32)
    cut = flat(cv2.warpAffine(base, M, (SIZE, SIZE)))[v - w:v + w, u - w:u + w]
    fit = cv2.matchTemplate(flat(im)[v - w - far:v + w + far, u - w - far:u + w + far], cut, cv2.TM_CCOEFF_NORMED)
    j, i = np.unravel_index(fit.argmax(), fit.shape)
    return M + np.float32([[0, 0, i - far], [0, 0, j - far]])


def lashes(friend, base, near, far):
    """Soft lashes that grow out of the eye's own dark line: it thickens towards the
    outer corner, where three curl up and back. The far eye gets two small ones."""
    out = np.zeros((SIZE * BIG, SIZE * BIG), np.uint8)
    dark = cv2.GaussianBlur(light(base) + (1 - base[..., 3]), (0, 0), .5)
    way = lambda deg: np.array([np.cos(np.deg2rad(deg)), np.sin(np.deg2rad(deg))])

    def ink(centre, size, deg, turn=0):
        """Where the eye's dark line is, seen from its middle."""
        d, across = way(deg), way(deg - turn)
        edge = 1 / np.hypot(across[0] / size[0], across[1] / size[1])
        r = np.arange(edge * .8, edge * 1.3, .25)
        p = np.array(centre) + d * r[:, None]
        v = cv2.remap(dark, p[:, :1].astype(np.float32), p[:, 1:].astype(np.float32), cv2.INTER_LINEAR)[:, 0]
        return p[np.argmin(v + .004 * np.abs(r - edge))]

    def taper(c, w, M=near):
        """A stroke along the points c, as wide as w says at each."""
        c = c @ M[:, :2].T + M[:, 2]
        g = np.gradient(c, axis=0)
        n = np.stack([-g[:, 1], g[:, 0]], 1) / np.hypot(*g.T)[:, None] * np.reshape(w, (-1, 1)) / 2
        cv2.fillPoly(out, [np.round(np.vstack([c + n, (c - n)[::-1]]) * BIG).astype(np.int32)], 255, cv2.LINE_AA)

    def curl(root, deg, bend, length, width, M=near):
        """One lash: it leaves the lid along deg and curls by bend on its way to the tip."""
        t = np.linspace(0, 1, 30)
        turn = np.deg2rad(deg + bend * t)
        c = root + np.cumsum(np.stack([np.cos(turn), np.sin(turn)], 1), 0) * length / 30
        taper(c, width * (1 - t) ** .8 + .5 * (1 - t), M)

    x, y, rx, ry, turn = friend['lids'][0]
    arc = np.linspace(192, 300, 40)
    lid = np.array([ink((x, y), (rx, ry), d) for d in arc])
    lid = np.stack([np.polyval(np.polyfit(arc - 245, lid[:, i], 4), arc - 245) for i in (0, 1)], 1)
    taper(lid, 4.2 * np.sin(np.pi * np.linspace(.12, 1, 40)) ** .8 + .4)
    for deg, lean, length in friend.get('lashes', ((202, -18, 11), (221, -12, 12.5), (241, -6, 11))):
        root = np.array([np.interp(deg, arc, lid[:, i]) for i in (0, 1)])
        curl(root, deg + lean, 48, length, 4.4)
    x, y, rx, ry, turn = friend['lids'][1]
    for deg, length in friend.get('far_lashes', ((-76, 9), (-46, 8.5))):
        curl(ink((x, y), (rx, ry), deg, turn), deg + 22, -60, length, 3.6, far)
    m = cv2.resize(out, (SIZE, SIZE), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    return np.dstack([np.broadcast_to(np.array([.13, .07, .09], np.float32), (SIZE, SIZE, 3)), m])


def closed(im, lids, ink):
    """The friend's eyes shut: its own fur over each eye, and a sleepy curve."""
    out = np.zeros((SIZE, SIZE, 4), np.float32)
    edge = cv2.distanceTransform((im[..., 3] > .5).astype(np.uint8), cv2.DIST_L2, 5)
    L = light(im)
    for x, y, rx, ry, turn in lids:
        lid = np.zeros((SIZE, SIZE), np.uint8)
        cv2.ellipse(lid, ((x, y), (2 * rx, 2 * ry), turn), 255, -1, cv2.LINE_AA)
        ring = (cv2.dilate(lid, np.ones((13, 13), np.uint8)) > 0) & (lid == 0) & (edge > 4.5)
        fur = ring & (np.abs(L - np.median(L[ring])) < .15)
        # The fur round the eye spreads in over it.
        color = np.where(fur[..., None], im[..., :3], im[fur][:, :3].mean(0)).astype(np.float32)
        for _ in range(600):
            color = np.where(fur[..., None], color, cv2.blur(color, (5, 5)))
        a = cv2.GaussianBlur(np.where(edge > 3, lid, 0).astype(np.uint8), (0, 0), .6)[..., None].astype(np.float32) / 255
        out[..., :3] = np.where(a > 0, color, out[..., :3])
        out[..., 3:] = np.maximum(out[..., 3:], a)
        # The far eye is turned with the head, so its width is its short side.
        w, h = (rx * .8, ry) if turn == 0 else (ry * .85, rx * .8)
        t = np.linspace(0, 1, 60)[:, None]
        p, q, r = (np.float32(v) for v in ((x - w, y + .25 * h), (x, y + h), (x + w, y + .1 * h)))
        curve = np.zeros((SIZE * BIG, SIZE * BIG), np.uint8)
        for i, (u, v) in enumerate((1 - t) ** 2 * p + 2 * t * (1 - t) * q + t ** 2 * r):
            thick = (1.75 if turn == 0 else 1.5) * (.45 + .55 * np.sin(np.pi * i / 60))
            cv2.circle(curve, (int(u * BIG), int(v * BIG)), int(round(thick * BIG)), 255, -1)
        k = cv2.resize(curve, (SIZE, SIZE), interpolation=cv2.INTER_AREA)[..., None].astype(np.float32) / 255
        out[..., :3] = out[..., :3] * (1 - k) + ink * k
        out[..., 3:] = np.maximum(out[..., 3:], k)
    return out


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
    # Markings lie under the ink lines.
    ink_free = np.clip((light(im) - .16) / .08, 0, 1)
    fur = body * ink_free * (1 - eye) * (1 - draw([patch(*far)], M))
    frames = [eyes(im, friend['irises'], M, color, np.maximum(cv2.erode(eye, np.ones((3, 3), np.uint8)), draw([patch(*far)], M))) for _, color in EYES]
    frames.append(lashes(friend, base, *(nudge(base, im, M, lid) if variant else M for lid in friend['lids'])))
    frames += [recolor(im, draw(shapes, M) * fur, color) for color, shapes in friend['marks'].values()]
    frames.append(cv2.warpAffine(closed(base, friend['lids'], rgb(friend.get('shut_line', '#3E2020'))), M, (SIZE, SIZE)))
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
        x, y, rx, ry = (int(v) for v in friend['irises'][0])
        # The colour of the lower part of the near eye, where the iris glows.
        glow = im[y + ry // 2:y + ry - 3, x - rx // 3:x + rx // 3, :3].reshape(-1, 3)
        own = np.median(glow, 0) * 255
        info[name] = {'markings': list(friend['marks']), 'eye': '#%02X%02X%02X' % tuple(int(v) for v in own)}
    # Lists on one line, as Prettier keeps them.
    text = re.sub(r'\[[^\]]*\]', lambda m: ' '.join(m[0].split()).replace('[ ', '[').replace(' ]', ']'), json.dumps(info, indent=2))
    (ROOT / 'src/avatar/pet-layers.json').write_text(text + '\n')


if __name__ == '__main__':
    main()
