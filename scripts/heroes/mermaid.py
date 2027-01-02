"""The Mermaid Who Lost Her Voice, on page 1's head. Hair stays inside the bubble helmet."""

import os
import cv2
import numpy as np
from pathlib import Path
from scipy import ndimage as ni
from hair import spline
from toon import fit, poly, put, soft

ROOT = str(Path(__file__).parents[2])
ID = "mermaid-who-lost-her-voice"
O = "mermaid/"
COUNT, PAGES = 8, [1, 2, 3, 4, 6, 7, 8]
VIEWS = {"face": [1, 260, 285, 332], "whole": [1, 130, 270, 720]}
# eyes, nose, bottom and top of the ear
MARK = {
    1: [(426, 502.5), (495, 498), (479.7, 520), (372, 543), (361.5, 502)],
    2: [(427, 499), (495.5, 495), (481, 517), (372.5, 541), (361.5, 501)],
    3: [(426, 502.5), (495, 498), (479.7, 520), (372, 543), (361.5, 502)],
    4: [(369.4, 661.3), (435.5, 662.5), (419.3, 681.4), (312, 692.6), (299.6, 652.9)],
    6: [(425, 508), (495.5, 505), (480.5, 527), (369, 546), (358, 503)],
    7: [(425, 504), (494.4, 500.3), (480, 522), (368.7, 542), (358.3, 499)],
    8: [(319.2, 281.3), (369.4, 281.3), (349.7, 296.1), (280.9, 310.3), (272, 282.7)],
}
AT = {p: fit(MARK[1], q) for p, q in MARK.items()}
BASE_AT = np.array((455.0, 460.0))
SKULL = [(349, 505), (343, 482), (342, 460), (348, 437), (361, 414), (381, 396), (407, 385)]
SKULL += [(437, 380), (466, 383), (490, 393), (507, 410), (517, 432), (520, 457), (517, 483)]
SKULL = np.array(SKULL, float)
UNDER = np.array([(505, 490), (400, 500), (383, 515), (370, 508)], float)
TOP = np.array([(340, 370), (525, 370), (520, 425), (350, 450)], float)
_line = [(519, 484), (513, 474), (511, 467), (507, 454), (500, 446), (488, 439), (479, 434)]
_line += [(468, 431), (455, 427), (447, 434), (436, 438), (425, 440), (418, 450), (404, 455)]
_line += [(395, 468), (386, 478), (383, 492), (375, 508), (361, 500), (343, 509)]
HULL = np.array([(255, 300), (595, 300), (595, 484), *_line, (255, 509)], float)
EAR = [(346, 516), (348, 509), (354, 503), (362, 501), (369, 505), (373, 508), (376, 518)]
EAR += [(376, 537), (367, 541), (358, 537), (350, 528)]
HEAD = [(381, 540), (388, 552), (397, 562), (416, 572), (438, 576), (466, 576), (488, 569)]
HEAD += [(504, 554), (512, 539), (515, 520), (514, 498), (513, 481), (505, 440), (455, 420)]
HEAD = np.array([*HEAD, (420, 440), (385, 480), (378, 505), *EAR[5::-1], *EAR[:5:-1]], float)
EARS = [np.array(EAR, float), np.array([(0, 0), (1, 0), (1, 1)], float)]
RINGED = True
EARTOPS = [[(345.5, 520), (348, 508), (354.5, 501.5), (362, 498), (370, 502), (376, 509)]]
JAW = {}


def box(x, y, u, v, n=1.5):
    return [(x - n, y - n), (u + n, y - n), (u + n, v + n), (x - n, v + n)]


KEEP = {
    1: [(406, 468, 433, 482), (485, 464, 508, 474)],
    2: [(412, 461, 439, 479), (485, 457, 507, 473)],
    3: [(406, 468, 433, 482), (485, 464, 508, 474)],
    4: [(353, 624, 380, 635), (431, 626, 450, 638)],
    6: [(403, 470, 434, 484), (486, 468, 511, 482)],
    7: [(401, 467, 434, 483), (486, 465, 509, 481)],
    8: [(304, 251, 328, 263), (362, 250, 378, 259)],
}
KEEP = {p: [box(*q) for q in qs] for p, qs in KEEP.items()}
HAIR = {}
_t = np.linspace(0, 2 * np.pi, 40)
_round = lambda x, y, r: [(x + r * np.cos(t), y + r * np.sin(t)) for t in _t]
_dome = [*((SKULL - (430, 470)) * 1.1 + (430, 470)), (500, 520), (400, 540), (338, 512)]
_dome = [*_dome, (322, 470)]
AROUND = {
    p: [
        [tuple(v) for v in put(np.array(q, float), AT[p])]
        for q in (_round(333, 406, 54), _round(511, 392, 52), _dome)
    ]
    for p in PAGES
}
ENDS = {}
_meet = {1: (514, 480), 2: (515, 479), 3: (514, 480), 4: (454.5, 643), 6: (516.5, 493)}
for _p, _q in {**_meet, 7: (515, 482), 8: (383, 276)}.items():
    _e = put(SKULL[-5:], AT[_p])
    _e += np.array([0, 0.15, 0.4, 0.7, 1])[:, None] * (_q - _e[-1])
    ENDS[_p] = [tuple(q) for q in _e]
AFAR = dict.fromkeys(PAGES, 1)
# neck and shoulders, as far as the helmet goes
_neck = [(390, 562), (384, 576), (349, 583), (300, 602), (300, 640), (490, 640), (478, 600)]
_neck = np.array([*_neck, (470, 585), (447, 578), (447, 570)], float)
BODY = {p: [[tuple(q) for q in put(_neck, AT[p])]] for p in PAGES}
# the shine on the glass, in front of the hair
SHINE_AT = {}
_shine = [(457, 322), (463, 317), (478, 320), (497, 332), (512, 347), (524, 361), (522, 367)]
_shine += [(514, 369), (503, 359), (486, 343), (470, 332), (459, 327)]
_dot = _round(529, 381, 6)
NEAR = {
    p: [[tuple(v) for v in put(np.array(q, float), AT[p])] for q in (_shine, _dot)] for p in PAGES
}


# around the shine and behind the ear, and page 8's far ear, which no other page has
_c = [
    (448, 308),
    (470, 306),
    (506, 324),
    (548, 366),
    (546, 396),
    (514, 396),
    (486, 360),
    (448, 336),
]
_ear = [(318, 484), (339, 484), (340, 512), (337, 530), (345, 548), (318, 548)]
CLEAR = {p: [[tuple(v) for v in put(np.array(q, float), AT[p])] for q in (_c, _ear)] for p in PAGES}
CLEAR[8] += [
    [(386, 262), (400, 262), (400, 304), (386, 304)],
    [(276, 311), (284, 312), (290, 318), (297, 325), (290, 329), (276, 324)],
]
LINES = {
    8: [
        [(383, 274), (384.5, 284), (384, 296), (381, 308)],
        [(284, 310), (288, 312), (293, 318), (300, 325)],
    ]
}
_puffs = [
    _round(333, 406, 47),
    _round(511, 392, 45),
    [(342, 515), (400, 545), (400, 574), (350, 548)],
]
HIDE = {p: [[tuple(v) for v in put(np.array(q, float), AT[p])] for q in _puffs] for p in PAGES}
HIDE[4].append(_round(418, 526, 15))
CLEAR[4].append(_round(414, 524, 13))
_top = [(351, 513), (356, 505), (363, 502), (369, 505), (374, 512), (366, 509), (358, 509)]
SKIN = {p: [[tuple(v) for v in put(np.array(_top, float), AT[p])]] for p in PAGES}

_own = [(405, 480), (416, 474), (428, 476), (445, 488), (462, 503), (478, 528), (475, 536)]
_own += [(467, 535), (457, 524), (445, 510), (431, 498), (411, 488)]
NEAR[4] = [_own, _round(482, 549, 5)]
CLEAR[4][0] = [(394, 466), (424, 464), (464, 490), (492, 525), (492, 560), (470, 560)]
CLEAR[4][0] += [(440, 522), (394, 496)]


# The swimsuit's legs, down to a hem: spots of bare thigh, and the hem from left to right.
_near = [(298, 770)], [(264, 767), (287, 794), (314, 812)]
_far = [(370, 800)], [(329, 822), (360, 829), (397, 814)]
HEMS = dict.fromkeys((1, 2, 3), [_near, _far])
HEMS[4] = [([(240, 900)], [(211, 945), (248, 954), (286, 944)])]
HEMS[4] += [([(310, 930)], [(289, 943), (318, 949), (343, 942)])]
HEMS[6] = [([(320, 850)], [(291, 889), (345, 895), (397, 877)])]
HEMS[6] += [([(405, 860), (436, 805)], [(398, 879), (420, 880), (446, 870)])]
HEMS[7] = [([(298, 770)], [(262, 766), (287, 794), (314, 813)])]
HEMS[8] = [([(240, 460)], [(210, 477), (231, 491), (255, 499)])]
HEMS[8] += [([(280, 495)], [(255, 500), (278, 508), (300, 502)])]


def leg(p, a, spots, hem):
    """Bare thigh above a hem as one more pane of the yellow suit."""
    v = a.max(-1)
    lab, _ = ni.label(v > (118 if p == 8 else 96))
    m = np.isin(lab, [lab[y, x] for x, y in spots])
    hem = np.array(spline(hem))
    (x0, y0), (x1, y1) = hem[0], hem[-1]
    q = [(x0 - 60, y0 - 45), *hem, (x1 + 60, y1), (x1 + 60, y1 - 160), (x0 - 60, y0 - 160)]
    m &= poly([tuple(i) for i in q], v.shape)
    skin = np.median(a[m], 0)
    suit = np.float32([96, 190, 240] if p == 8 else [82, 180, 242])
    x = a.mean(-1) / skin.mean()
    x = suit * np.where(x > 1, 1 + (x - 1) * 0.35, x)[..., None]
    w = soft(ni.binary_dilation(m, iterations=2), 0.7)[..., None]
    a = a * (1 - w) + x.clip(0, 255) * w
    ink = np.zeros(v.shape, np.uint8)
    q = np.int32(np.round(hem * 16))
    cv2.polylines(ink, [q], False, 255, 4 if p == 8 else 6, cv2.LINE_AA, 4)
    w = soft(ink / 255, 0.6)[..., None]
    return np.float32(a * (1 - w) + np.float32([47, 45, 43]) * w)


def cleaned():
    """The pages with the shine on the glass as white over the hair as beside it."""
    os.makedirs(O, exist_ok=True)
    for p in range(1, COUNT + 1):
        if os.path.exists(f"{O}clean{p}.png"):
            continue
        a = cv2.imread(f"{ROOT}/assets/books/{ID}/page-{p:02d}.webp").astype(np.float32)
        if p in PAGES:
            m = soft(ni.binary_dilation(poly(NEAR[p], a.shape[:2]), iterations=2), 0.8)[..., None]
            a = a * (1 - m) + np.float32([246, 246, 238]) * m
        for spots, hem in HEMS.get(p, []):
            a = leg(p, a, spots, hem)
        cv2.imwrite(f"{O}clean{p}.png", a.astype(np.uint8))
    return f"{O}clean%d.png"


B = cleaned()
HANDS = {}
# a spot in each bare patch of neck, arm, hand and leg: the ink around it closes it off
SPOTS = {
    1: [
        (258, 660),
        (515, 712),
        (245, 815),
        (350, 850),
        (430, 585),
        (430, 608),
        (562, 749),
        (573, 750),
    ],
    2: [(363, 660), (415, 708), (502, 660), (597, 625), (245, 815), (350, 850), (430, 581)],
    3: [
        (258, 660),
        (515, 712),
        (245, 815),
        (350, 850),
        (430, 585),
        (430, 608),
        (564, 749),
        (575, 750),
    ],
    4: [(294, 826), (390, 886), (398, 830), (459, 864), (250, 1000), (324, 1000), (350, 725)],
    6: [(354, 760), (432, 830), (493, 743), (350, 930), (241, 921), (430, 900), (420, 590)],
    7: [(269, 552), (230, 495), (565, 578), (617, 526), (243, 813), (191, 882), (304, 882)],
    8: [(211, 369), (165, 415), (390, 340), (454, 283), (225, 510), (169, 476), (161, 576)],
}
SPOTS[2] += [(430, 604)]
SPOTS[4] += [(345, 732), (350, 758)]
SPOTS[6] += [(428, 613)]
SPOTS[7] += [(207, 480), (269, 913), (420, 584), (421, 606)]
SPOTS[8] += [(275, 520), (317, 338), (320, 349), (320, 360), (184, 494)]
REACH = {}


BUBBLE = {1: (426, 445, 148), 2: (425, 445, 148), 3: (426, 445, 148), 4: (363, 614, 150)}
BUBBLE |= {6: (428, 450, 148), 7: (428, 447, 148), 8: (309, 265, 100)}
# the edge of the grown mermaid's cloak on page 4
_cloak = [(497, 525), (484, 530), (462, 546), (446, 566), (434, 596)]
# the ends of the lead lines behind the glass
LEAD = dict.fromkeys(
    (1, 2, 3),
    [[(300, 457), (348, 455)], [(556, 427), (510, 429)], [(539, 479), (510, 480)]],
)
LEAD[6] = [[(299, 458), (348, 456)], [(568, 427.5), (510, 421)], [(542, 479.5), (510, 478)]]
LEAD[6] += [[(372, 355), (352, 374), (341, 393), (336, 415), (336, 457)]]
LEAD[6] += [[(335, 345), (326, 368), (320, 393), (317, 422), (317, 457)]]
LEAD[7] = [[(302, 457.5), (348, 455)], [(567, 426), (510, 422)], [(539, 478.5), (510, 477)]]
LEAD[7] += [[(371, 356), (351, 376), (340, 397), (335, 422), (335, 456)]]
LEAD[7] += [[(335, 345.5), (325, 370), (319, 395), (316, 425), (316, 457)]]
LEAD[8] = [[(402, 228), (374, 229)]]


def scene(p, a, bg, room):
    """The glass and the lead lines that the hair hid, made again from what is left of them."""
    sh = a.shape[:2]
    o = bg.copy()
    a = a.astype(np.float32)

    def lay(m, x, b=1.2):
        m = soft(m, b)[..., None]
        o[:] = o * (1 - m) + x * m

    def smooth(seen):
        # from close by where it can, else from afar
        out, have = np.zeros_like(a), np.zeros((*sh, 1), np.float32)
        for r in (9, 22, 60, 150):
            w = soft(seen, r)[..., None]
            x = cv2.GaussianBlur(a * np.float32(seen)[..., None], (0, 0), r) / np.maximum(w, 1e-5)
            g = np.clip(w / 0.12, 0, 1) * (1 - have)
            out, have = out + x * g, have + g
        return cv2.GaussianBlur(out / np.maximum(have, 1e-5), (0, 0), 3)

    def pen(q, w=4, c=(116, 113, 106), al=0.9):
        q = np.int32(np.round(np.array(spline(q)) * 16))
        m = np.zeros(sh, np.uint8)
        cv2.polylines(m, [q], False, 255, round(w), cv2.LINE_AA, 4)
        m = soft(m / 255, 0.6)[..., None] * al
        o[:] = o * (1 - m) + np.float32(c) * m

    x, y, r = BUBBLE[p]
    glass = poly(_round(x, y, r), sh)
    paint = (bg - cv2.GaussianBlur(bg, (0, 0), 5)).clip(-5, 5)
    low = a.min(-1) - cv2.morphologyEx(a.min(-1), cv2.MORPH_CLOSE, np.ones((11, 11)))
    clean = glass & ~room & ~ni.binary_dilation(low < -14, iterations=2)
    if p != 4:
        lay(glass & room, smooth(clean) + paint)
    else:
        sky = [(384, 440), (520, 440), *_cloak, (384, 640)]
        for q in (sky, [*_cloak, (420, 680), (540, 680), (540, 520)]):
            m = poly(q, sh)
            lay(glass & room & m, smooth(clean & ni.binary_erosion(m, iterations=6)) + paint)
        pen(_cloak)
    for q in LEAD.get(p, []):
        pen(q)
    return o


_mouth = [(432, 530), (492, 530), (490, 560), (470, 577), (442, 566)]


def limbs(p, b):
    """The bare patches of a page, out to the ink around them."""
    v = b.max(-1)
    lab, _ = ni.label(v > (118 if p == 8 else 96))
    m = np.zeros(lab.shape, bool)
    face = put(np.array([BASE_AT, (395, 545), (354, 515), (372, 530), (450, 560)]), AT[p])
    for x, y in [*SPOTS[p], *face.round().astype(int)]:
        i = lab[y, x]
        m |= (lab == i) & (i > 0)
    m = ni.binary_fill_holes(ni.binary_dilation(m, iterations=3))
    # an open mouth, with all that is in it
    where = [tuple(q) for q in put(np.array(_mouth, float), AT[p])]
    part, _ = ni.label((v < 96) & poly(where, v.shape))
    mouth = part == np.bincount(part[part > 0]).argmax()
    return m & ~ni.binary_fill_holes(mouth)


NOTSKIN = {}
TOUCH = {}


def dark(h, s, v):
    return v < 128


def line(h, s, v):
    return (s < 90) & (v < 90)


def tan(h, s, v):
    return ((h <= 17) | (h > 174)) & (s > 50) & (s < 225) & (v > 74) & (v < 243)


INKED = True
SHADE, INKV = 13, 104
LINE, WIDTH, THIN = "2b2d2f", 5.6, 3
FEATHER, NEAT, THREAD = 5, True, 11
# The dinosaur head's points on this one.
FIT = [(345, 505), (342, 466), (355, 424), (395, 388), (437, 380), (478, 387), (509, 414)]
FIT += [(520, 445), (518, 480), (420, 473), (497, 468), (426, 503), (495, 498), (479, 519)]
FIT += [(371, 543), (452, 580)]
BEND, DOWN = 0.5, 0
# the inside of the helmet: middle and size
GLASS = 423.5, 445.5, 133
PLAIT = 0.5
INK = "2b2d2f"
SHADES = ["6a4633", "573828", "4a2e21", "3a231a"]
RIM, SHINE, STRANDS = 0.35, 0.9, 1.2
LOW, ASIDE = (0.7, 0.6), 14
WARM = 0.35
COLORS = {"black": "37322e"}
LENSES = [(426, 503, 25, 26), (495, 498, 20, 24)]
ARMS = [[(401, 501), (387, 501), (375, 508)], [(451, 500), (463, 495), (475, 497)]]
VIEW = 430, 455, 165
BAND = "f0605c", "2b2d2f"
FOREHEAD = np.array([(330, 365), (535, 365), *_line, (330, 509)], float)
