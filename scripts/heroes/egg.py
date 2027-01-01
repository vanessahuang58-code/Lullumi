"""The Great Easter Egg Hunt, on page 7's head: everything is felt. Pages 1 and 4 have the same head
in the same place. The dress becomes shorts first, so that the clothes suit every visitor."""

import os
import cv2
import numpy as np
from pathlib import Path
from scipy import ndimage as ni
from mirror import mirrored
from hair import spline
from toon import fit, hsv, poly, put, soft

ROOT = str(Path(__file__).parents[2])
ID = "easter-egg-mystery"
O = "egg/"
B = mirrored(ROOT, ID, O, set())
COUNT, PAGES = 8, [1, 2, 3, 4, 5, 7, 8]
VIEWS = {"face": [7, 170, 300, 340], "whole": [7, 60, 300, 700]}
# eyes, nose, left, top and bottom of the ear, right edge of the face
_seven = [(331, 507), (420, 517), (379, 535), (235.5, 498), (250, 477), (255, 520), (450, 498)]
MARK = {
    2: [(376, 575.4), (467, 587.6), (424.7, 604.7), (277, 566), (292, 543), (300, 584), (498, 562)],
    3: [(397, 523), (483, 521), (447.8, 541.5), (305, 522), (316.7, 503), (324.6, 544)]
    + [(510, 510)],
    5: [(285.7, 788), (334.2, 769.4), (319.7, 788), (233, 810), (242, 800), (249.4, 823)]
    + [(352, 777)],
    8: [(450.4, 455), (523, 448), (494.5, 465.6), (386.5, 470.7), (399, 458), (406, 486.3)]
    + [(547, 455)],
}
for _p in (1, 4, 7):
    MARK[_p] = _seven
AT = {p: fit(_seven, q) for p, q in MARK.items()}
BASE_AT = np.array((370.0, 478.0))


def box(x, y, u, v):
    return [(x, y), (u, y), (u, v), (x, v)]


def moved(q, p):
    return [tuple(v) for v in put(np.array(q, float), AT[p])]


SKULL = [(262, 498), (257, 468), (260, 438), (273, 409), (296, 385), (326, 370), (360, 365)]
SKULL += [(394, 370), (422, 385), (441, 409), (451, 438), (454, 470), (450, 505)]
SKULL = np.array(SKULL, float)
UNDER = np.array([(430, 540), (290, 540), (268, 515)], float)
TOP = np.array([(265, 340), (445, 340), (435, 405), (270, 415)], float)
HULL = [(140, 405), (142, 335), (175, 283), (270, 278), (300, 325), (345, 332), (420, 338)]
HULL += [(430, 310), (480, 303), (527, 333), (547, 400), (532, 452), (502, 472), (488, 505)]
HULL += [(482, 545), (462, 575), (438, 547)]
HULL += [(446, 525), (450, 500), (452, 480), (446, 455), (430, 440), (405, 428), (380, 426)]
HULL += [(345, 440), (308, 452), (288, 480), (276, 497), (262, 500), (260, 484), (250, 477)]
HULL += [(240, 485), (235, 498), (243, 514), (254, 521), (262, 523), (268, 541), (278, 561)]
HULL = np.array(
    HULL + [(290, 576), (262, 580), (226, 575), (212, 530), (205, 455), (198, 432)], float
)
HEAD = [(264, 495), (268, 460), (285, 430), (330, 415), (380, 412), (430, 425), (448, 450)]
HEAD += [(452, 480), (450, 500), (445, 525), (437, 547), (420, 567), (402, 581), (380, 591)]
HEAD += [(360, 595), (330, 591), (300, 579), (280, 561), (266, 538), (261, 523), (254, 521)]
HEAD = np.array(HEAD + [(243, 514), (235, 498), (240, 485), (250, 477), (260, 482)], float)


def _wide(q):
    """Page 8's face shows more of its far side."""
    out = 8 * np.exp(-(((q[:, 1] - 446) / 42) ** 2)) * (q[:, 0] > 480)
    return [(x + o, y) for (x, y), o in zip(q, out)]


HEADS = {8: _wide(np.array(put(HEAD, AT[8])))}
EYES = [(285, 495), (300, 455), (440, 465), (447, 500), (440, 560), (400, 585), (330, 580)]
EYES = np.array(EYES + [(285, 540)], float)
EAR = [(236, 498), (240, 485), (250, 477), (258, 481), (262, 495), (260, 509), (254, 520)]
EAR = [tuple(v) for v in spline(EAR + [(244, 514), (236, 498)])]
EARS = [np.array(EAR, float), np.array([(0, 0), (1, 0), (1, 1)], float)]
EARTOPS = []
JAW = {}
KEEP = {p: [box(314, 464, 346, 480), box(417, 473, 441, 497)] for p in (1, 4, 7)}
KEEP[2] = [box(359, 531, 392, 548), box(463, 542, 491, 565)]
KEEP[3] = [box(376, 480, 404, 499), box(476, 479, 501, 498)]
KEEP[5] = [box(267, 761, 282, 779), box(320, 744, 339, 755)]
KEEP[8] = [box(433, 421, 456, 438), box(514, 415, 536, 429)]
HAIR = {}
CLEAR = {p: [moved(HULL, p)] for p in PAGES}
# buns that sit elsewhere, with their shade
CLEAR[3] += [
    [
        (205, 340),
        (235, 318),
        (320, 325),
        (335, 370),
        (300, 455),
        (285, 500),
        (270, 470),
        (215, 455),
    ],
    [(460, 360), (475, 325), (520, 312), (560, 335), (585, 375), (572, 430), (545, 460), (522, 505)]
    + [(505, 450)],
]
CLEAR[5] += [
    [
        (150, 770),
        (232, 780),
        (268, 826),
        (275, 838),
        (250, 852),
        (226, 878),
        (212, 868),
        (170, 830),
    ],
    [(142, 750), (150, 715), (185, 700), (225, 708), (232, 735), (225, 800), (232, 850), (200, 818)]
    + [(150, 797)],
    [(275, 690), (285, 655), (315, 645), (355, 655), (374, 690), (370, 725), (364, 775), (353, 748)]
    + [(340, 725)],
]
CLEAR[8] += [
    [(292, 380), (298, 330), (335, 310), (390, 318), (400, 345), (380, 420), (374, 462), (345, 437)]
    + [(302, 427)],
    [(490, 335), (505, 300), (545, 283), (595, 300), (612, 345), (597, 398), (565, 420), (556, 442)]
    + [(540, 400)],
]
_side = [(289, 574), (255, 585), (224, 612), (200, 654), (180, 720)]
BODY = {
    1: [(195, 507), (240, 519), (238, 535), (226, 565), (232, 577), (285, 574), (300, 592)]
    + [(315, 612), (345, 614), (354, 598), (363, 599), (390, 629), (408, 665), (420, 700)]
    + [(180, 700), (180, 640), (163, 600), (165, 560), (185, 530)],
    2: [(328, 637), (299, 645), (268, 668), (255, 700), (214, 790), (480, 790), (470, 770)]
    + [(432, 715), (413, 674), (398, 659), (385, 675), (355, 672), (338, 655)],
    3: [(368, 588), (342, 604), (291, 647), (262, 690), (240, 740), (530, 740), (497, 688)]
    + [(476, 648), (460, 624), (437, 605), (428, 620), (395, 618), (380, 604)],
    4: [*_side, (440, 720), (436, 670), (425, 630), (417, 617), (380, 638), (376, 618)]
    + [(354, 598), (345, 614), (315, 612), (300, 592)],
    5: [(276, 838), (257, 850), (239, 870), (222, 900), (212, 935), (360, 935), (352, 905)]
    + [(345, 870), (368, 853), (396, 825), (375, 806), (345, 827), (322, 837), (312, 852)]
    + [(290, 850)],
    7: [*_side, (420, 700), (408, 665), (390, 629), (363, 599), (345, 614), (315, 612)]
    + [(300, 592)],
    8: [(436, 515), (407, 506), (376, 479), (366, 481), (340, 508), (355, 527), (390, 570)]
    + [(405, 640), (560, 640), (543, 557), (598, 497), (572, 475), (512, 517), (502, 533)]
    + [(475, 533), (450, 522)],
}
# the rest of the child, whose colors would spill into the background
HIDE = {
    1: [(150, 500), (240, 505), (400, 600), (425, 680), (480, 700), (430, 860), (390, 1010)]
    + [(200, 1010), (130, 850), (160, 700)],
    2: [(200, 640), (430, 640), (480, 700), (480, 980), (130, 980)],
    3: [(180, 590), (500, 590), (560, 780), (530, 1000), (180, 990)],
    4: [(80, 570), (440, 570), (440, 860), (400, 1010), (80, 1010)],
    5: [(170, 830), (420, 780), (390, 1090), (170, 1090)],
    7: [(80, 570), (400, 570), (480, 760), (400, 1010), (80, 1010)],
    8: [(300, 440), (375, 470), (430, 500), (560, 500), (630, 440), (570, 720), (540, 840)]
    + [(370, 840), (300, 640)],
}
# page 8's basket
NEAR = {
    8: [
        [(390, 499), (400, 494), (411, 501), (417, 515), (419, 540), (418, 582), (405, 582)]
        + [(407, 550), (405, 525), (398, 508)],
        [(418, 578), (430, 590), (428, 606), (420, 650), (330, 650), (312, 600), (312, 578)]
        + [(330, 572), (380, 565), (400, 575)],
    ]
}
HANDS = {
    1: [
        [(202, 510), (204, 492), (206.5, 479), (214, 468.5), (222, 459), (230.5, 455)]
        + [(235.7, 458), (242, 459.5), (244, 464), (247, 468.5), (247, 475), (248.5, 482)]
        + [(247, 486.5), (242, 491), (240, 500), (236.5, 509), (233.5, 517), (220, 515)]
    ],
    4: [
        [(365, 592), (368, 581), (371.5, 575), (378, 570), (388, 570), (399, 575), (405, 587.6)]
        + [(410, 583.5), (416.6, 585.5), (413.5, 604), (411.4, 621), (398, 638), (384, 637)]
        + [(377, 621), (367, 602)]
    ],
    5: [
        [(376.5, 805), (379, 792), (383, 790.6), (387, 796), (393, 789), (398, 786)]
        + [(403.5, 788.6), (409.5, 794), (411, 805), (407, 812), (400, 816), (395, 820)]
        + [(388.5, 823), (383, 814)]
    ],
    8: [
        [(340, 506), (325, 499), (313, 490), (313, 482.5), (311.5, 475), (315, 461), (325.7, 454)]
        + [(337, 455.4), (345, 463), (350, 456), (356.5, 458.5), (358, 470.5), (362, 482.5)]
        + [(350.5, 499)],
        [(577, 478), (578, 456), (582.5, 452), (588.5, 456), (599, 449), (608, 449), (618, 454)]
        + [(622, 462), (623, 477), (614, 484), (597, 496), (590, 492)],
    ],
}
_neck, _legs = box(285, 570, 365, 620), box(212, 860, 385, 980)
REACH = {
    1: [_neck, box(415, 700, 475, 760), _legs, box(200, 450, 250, 520)],
    2: [box(320, 635, 400, 675), box(320, 828, 385, 895), box(478, 750, 545, 825)]
    + [box(320, 890, 470, 980)],
    3: [box(365, 590, 435, 625), box(248, 732, 297, 772), box(498, 722, 550, 772)]
    + [box(258, 860, 510, 995)],
    4: [_neck, box(365, 568, 420, 640), box(150, 727, 205, 763), _legs],
    5: [box(275, 828, 325, 858), box(375, 784, 412, 825), box(205, 934, 246, 959)]
    + [box(256, 1005, 350, 1080)],
    7: [_neck, box(150, 727, 205, 763), box(416, 707, 473, 760), _legs],
    8: [box(430, 508, 520, 540), box(310, 452, 364, 508), box(575, 446, 625, 498)]
    + [box(386, 718, 518, 796)],
}
_tongue = [(347, 562), (353, 560), (365, 566), (374, 577), (362, 577), (350, 573)]
NOTSKIN = {
    4: [_tongue],
    5: [[(310, 813), (318, 809), (327, 812), (326, 818), (318, 820), (312, 818)]],
    7: [_tongue],
    8: [[(474, 498), (487, 492), (500, 498), (496, 504), (487, 506), (479, 504)]],
}
FAREAR = {
    8: [[(541, 440), (548, 440.5), (552, 446), (555, 455), (553, 466), (548, 477.6), (546, 472)]]
}
# the neck of each page, and where brown lines on the face stay brown
NECK = {
    1: [_neck],
    2: [box(320, 635, 400, 675)],
    3: [box(365, 590, 435, 625)],
    4: [_neck],
    5: [box(275, 828, 325, 858)],
    7: [_neck],
    8: [box(430, 508, 520, 540)],
}
INKED = True
LINED = {p: KEEP[p] + [moved(np.array(box(362, 518, 408, 548)), p)] for p in PAGES}


def rind(h, s, v):
    """Skin in deep shade."""
    return ((h <= 16) | (h >= 172)) & (s > 88) & (v > 34)


TOUCH = {}

# yellow of the dress that is not on the shorts
_notch = [(285, 890), (291, 850), (297, 808), (303, 850), (309, 890)]
_right = [(389, 760), (384, 815), (376, 890), (440, 890), (440, 760)]
_left = [(192, 735), (198, 800), (205, 890), (130, 890), (130, 735)]
CUT = {
    1: [_left, _notch, _right],
    2: [[(398, 930), (394, 868), (409, 930)]],
    3: [
        [(484, 770), (480, 815), (468, 890), (520, 890), (520, 770)],
        [(362, 900), (376, 860), (383, 815), (390, 860), (403, 900)],
    ],
    4: [_left, _notch, _right],
    5: [
        [(358, 940), (355, 975), (349, 1030), (390, 1030), (390, 940)],
        [(294, 1030), (301, 976), (308, 1030)],
        box(215, 945, 234, 990),
    ],
    7: [_notch, _right],
    8: [
        [(400, 636), (404, 750), (350, 750), (350, 636)],
        [(545, 640), (538, 690), (525, 750), (590, 750), (590, 640)],
        [(452, 750), (463, 676), (474, 750)],
    ],
}


# here only the dress itself goes: a hand and a basket are beside it
SPARE = {4: box(60, 720, 214, 900), 5: box(150, 915, 245, 1010)}


def cloth(h, s, v):
    return mint(h, s, v) | yellow(h, s, v)


def mint(h, s, v):
    return (h >= 66) & (h <= 98) & (s > 35) & (v > 110)


def yellow(h, s, v):
    return (h >= 17) & (h <= 28) & (s > 85) & (v > 150)


_path = [(476, 764), (524, 764), (523, 814), (508, 806), (500, 826), (508, 862), (476, 862)]
STAINS = {
    3: [(_path, box(498, 772, 524, 796))],
    8: [(box(536, 636, 557, 682), box(602, 700, 630, 730))],
}


def shorts(p):
    """A page with shorts cut from the dress: the ground between and beside the legs, and their shade."""
    from lama import lama

    a = cv2.imread(f"{ROOT}/assets/books/{ID}/page-{p:02d}.webp")
    sh = a.shape[:2]
    cut = poly(CUT[p], sh)
    near = ni.binary_dilation(cut, iterations=14)
    dress = ni.binary_opening(yellow(*hsv(a)) & near)
    lab, _ = ni.label(dress)
    z = np.bincount(lab.ravel())
    z[0] = 0
    dress = ni.binary_closing(z[lab] > 60, iterations=3)
    gone = dress & cut
    # with the dress's hem and its shade on the ground
    coat = ni.binary_opening(mint(*hsv(a)))
    hole = ni.binary_dilation(gone, iterations=30) & cut & ~coat
    if p in SPARE:
        hole &= ~poly(SPARE[p], sh) | ni.binary_dilation(gone, iterations=2)
    legs = ni.binary_dilation(poly(REACH[p], sh) & tan(*hsv(a)) & near, iterations=6)
    hide = hole | (ni.binary_dilation(dress, iterations=24) | legs)
    hide |= ni.binary_dilation(coat & ni.binary_dilation(cut, iterations=40), iterations=9)
    room = lama(a, hide).astype(float)
    for q, clean in STAINS.get(p, []):
        # the coat's color ran into the ground here: a sheet of the clean ground goes over it
        w = soft(poly(q, sh), 1.5)[..., None]
        room = room * (1 - w) + sheet(a, poly(clean, sh), [clean], hide, p) * w
    m = soft(hole, 0.9)[..., None]
    left = dress & ~cut
    # felt is thick: it turns dark toward its edge and throws a soft shade
    d = ni.distance_transform_edt(~hole)
    rim = (np.exp(-((d / 3.2) ** 2)) * 0.42 * left)[..., None]
    fall = ni.shift(soft(left, 4), (5, 3), order=1)[..., None]
    o = a * (1 - soft(rim[..., 0], 0.7)[..., None] * np.array([1.25, 1.0, 0.8]))
    return (o * (1 - m) + room * (1 - 0.4 * fall) * m).clip(0, 255).astype(np.uint8)


def dark(h, s, v):
    return ((h < 16) | (h > 170)) & (v < 92) | yellow(h, s, v)


def line(h, s, v):
    return np.zeros(h.shape, bool)


def tan(h, s, v):
    return ((h <= 14) | (h >= 176)) & (s > 112) & (v > 84)


# What is behind the head, from back to front. Each sheet of felt has an outline, clean pieces of it
# on the page, and the line its stitches follow. All of it is made again.
def hill(edge, *clean):
    """A sheet that covers all below an edge, stitched along it."""
    edge = [tuple(v) for v in spline(edge)]
    under = [(edge[-1][0], 1200), (edge[0][0], 1200)]
    return edge + under, clean, [(x, y + 8) for x, y in edge]


def heaven(*clean, low=900):
    return box(0, 0, 1200, low), clean, None


_cream = [(190, 455), (225, 463), (300, 479), (400, 496), (460, 509), (500, 518), (540, 529)]
_cream += [(582, 545), (640, 565)]
_low = box(205, 480, 225, 540), box(470, 535, 520, 560)
SCENE = {
    1: [
        heaven(box(300, 285, 400, 335), box(160, 440, 200, 455)),
        hill(
            [(440, 448), (490, 420), (530, 406), (560, 402), (590, 401), (620, 404), (660, 412)],
            box(540, 430, 640, 500),
        ),
        hill(_cream, box(470, 535, 520, 560), box(238, 545, 258, 570)),
    ],
    2: [
        heaven(box(320, 290, 480, 345)),
        hill(
            [(480, 440), (530, 412), (578, 403), (620, 408), (660, 419), (700, 435)],
            box(600, 435, 660, 490),
        ),
        hill(
            [(180, 462), (220, 468), (260, 486), (300, 494), (400, 512), (500, 526), (540, 534)]
            + [(575, 546), (640, 570)],
            box(205, 500, 250, 560),
        ),
        hill(
            [(165, 558), (190, 558), (212, 578), (220, 599), (245, 594), (268, 603), (286, 628)]
            + [(305, 622), (330, 630), (400, 625), (440, 606), (470, 590), (500, 578)]
            + [(600, 539), (700, 498)],
            box(590, 565, 650, 595),
        ),
    ],
    3: [
        heaven(box(562, 325, 625, 375), box(440, 305, 466, 340)),
        (
            box(386, 290, 427, 460),
            [box(398, 305, 414, 350)],
            [[(392, 290), (392, 460)], [(419, 290), (420, 460)]],
        ),
        hill(
            [(330, 420), (420, 392), (500, 388), (561, 399), (600, 411), (660, 430)],
            box(560, 425, 590, 445),
        ),
        hill(
            [(170, 335), (200, 334), (230, 330), (260, 328), (300, 331), (330, 338), (360, 350)]
            + [(384, 365), (420, 385), (470, 412)],
            box(196, 350, 220, 395),
            box(330, 350, 345, 360),
        ),
        (
            [(266, 300), (297, 300), (300, 460), (262, 460)],
            [box(272, 312, 288, 335)],
            [[(268, 300), (267, 460)], [(293, 300), (295, 460)]],
        ),
        hill(
            [(170, 406), (200, 409), (240, 415), (300, 428), (400, 445), (470, 450), (520, 452)]
            + [(560, 454), (600, 460)],
            box(524, 475, 556, 500),
            box(196, 435, 215, 455),
        ),
        hill(
            [(180, 468), (205, 466), (225, 475), (238, 490), (245, 499), (260, 494), (285, 494)]
            + [(310, 505), (330, 530), (345, 565), (350, 620)],
            box(240, 507, 280, 525),
        ),
    ],
    4: [
        heaven(box(530, 300, 580, 420)),
        hill([(440, 530), (477, 517), (530, 490), (585, 465), (640, 452)], box(540, 500, 580, 520)),
        hill(_cream, *_low),
    ],
    5: [heaven(box(420, 660, 500, 780), low=868)],
    7: [
        heaven(box(560, 300, 660, 420)),
        hill(
            [(455, 522), (496, 511), (530, 495), (564, 480), (610, 463), (660, 448)],
            box(560, 495, 620, 520),
        ),
        hill(_cream, *_low),
    ],
    8: [
        heaven(box(585, 345, 680, 385)),
        hill(
            [(225, 364), (270, 366), (300, 372), (400, 388), (500, 400), (560, 412), (600, 425)]
            + [(640, 440)],
            box(282, 400, 316, 450),
            box(562, 425, 575, 438),
        ),
        hill(
            [(530, 480), (560, 458), (580, 443), (600, 427), (640, 405), (680, 388), (720, 380)],
            box(630, 430, 652, 480),
            box(565, 465, 577, 476),
        ),
    ],
}


def sheet(a, whole, clean, out, seed):
    """A sheet of felt over the page: the colors the clean pieces run through, and their own fuzz."""
    sh = a.shape[:2]
    f = a.astype(np.float32)
    mid = np.median(np.vstack([f[poly(q, sh)] for q in clean]), 0)
    low = cv2.GaussianBlur(f, (0, 0), 5)
    like = ni.binary_erosion((np.abs(low - mid).max(-1) < 26) & whole & ~out, iterations=5)
    for q in clean:
        like |= poly(q, sh)
    y, x = np.nonzero(like)
    pick = np.random.RandomState(seed).permutation(len(y))[:6000]
    y, x = y[pick], x[pick]
    A = np.stack([np.ones(len(x)), (x - x.mean()) / 100, (y - y.mean()) / 100], 1)
    fit_ = np.linalg.solve(A.T @ A + np.diag([0, 1, 1]) * len(x) * 0.05, A.T @ low[y, x])
    v, u = np.mgrid[: sh[0], : sh[1]]
    flat = np.stack([np.ones(sh), (u - x.mean()) / 100, (v - y.mean()) / 100], -1) @ fit_
    lo, hi = np.percentile(low[y, x], [4, 96], 0)
    fuzz = f - cv2.GaussianBlur(f, (0, 0), 5)
    best = []
    for q in clean:
        (x0, y0), (x1, y1) = q[0], q[2]
        w, h = min(x1 - x0, 34), min(y1 - y0, 34)
        for j in range(y0, y1 - h + 1, 4):
            for i in range(x0, x1 - w + 1, 4):
                best.append((np.abs(fuzz[j : j + h, i : i + w]).max(), j, i, h, w))
    _, j, i, h, w = min(best)
    fuzz = fuzz[j : j + h, i : i + w]
    lim = 2.2 * fuzz.std((0, 1)) + 1
    fuzz = fuzz.clip(-lim, lim)
    fuzz -= fuzz.mean((0, 1))
    # noise in the shape of the felt's own fibers never repeats, as a copied patch would
    n = np.random.RandomState(seed).randn(*sh)
    at = [slice(0, k) for k in fuzz.shape[:2]]
    big = np.zeros((*sh, 3))
    big[at[0], at[1]] = fuzz
    N = np.fft.rfft2(n)[..., None] * np.fft.rfft2(big, axes=(0, 1))
    fuzz = np.fft.irfft2(N, sh, axes=(0, 1)) / np.sqrt(fuzz.shape[0] * fuzz.shape[1])
    return flat.clip(lo - 3, hi + 3) + fuzz


def scene(p, a, bg, room):
    """The background behind the head, sheet by sheet."""
    sh = a.shape[:2]
    made = bg.copy()
    out = ni.binary_dilation(room, iterations=6)
    for i, (q, clean, stitch) in enumerate(SCENE[p]):
        whole = poly(q, sh)
        skin = sheet(a, whole, clean, out, i)
        m = soft(whole, 0.8)[..., None]
        if stitch:
            # a soft shade on what is behind, a light rim, and the thread
            made *= 1 - 0.3 * soft(ni.binary_dilation(whole, iterations=2), 2.5)[..., None]
            d = ni.distance_transform_edt(whole)
            skin = skin * (1 + 0.07 * np.exp(-(((d - 2.5) / 2.0) ** 2)))[..., None]
            for line_ in stitch if isinstance(stitch[0], list) else [stitch]:
                skin = sewn(skin, line_, np.median(skin[whole], 0))
        made = made * (1 - m) + skin * m
    e = soft(ni.binary_erosion(room, iterations=2), 1.5)[..., None]
    low = SCENE[p][0][0][2][1]
    e = e * np.clip((low - np.arange(sh[0])) / 12, 0, 1)[:, None, None] if p == 5 else e
    # the soft shadow the old hair left around itself goes too, but nothing else there
    hair = np.logical_or.reduce([poly(q, sh) for q in CLEAR[p]])
    d = cv2.GaussianBlur(made - bg, (0, 0), 3)
    k = cv2.GaussianBlur(bg, (0, 0), 3) / cv2.GaussianBlur(made, (0, 0), 3).clip(1)
    dim = (
        (np.ptp(k, axis=-1) < (0.3 if p == 5 else 0.17)) & (k.mean(-1) > 0.2) & (k.mean(-1) < 1.03)
    )
    ok = ((np.abs(d).max(-1) < 45) & (d.min(-1) > -8)) | dim
    ok = soft(ni.binary_opening(ok & ~room, iterations=2) | hair, 2.5)
    near = np.clip((100 - ni.distance_transform_edt(~hair)) / 40, 0, 1)
    e = np.maximum(e * room[..., None], (ok * near)[..., None] * (p != 3))
    return bg * (1 - e) + made * e


def sewn(o, q, tone):
    """Running stitches along a line: a dent at each end, a light thread between."""
    q = np.array(q, float)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    at = lambda t: np.stack([np.interp(t, d, q[:, i]) for i in (0, 1)], -1)
    dent, thread = np.zeros((2, *o.shape[:2]), np.float32)
    for t in np.arange(0, d[-1] - 12, 17):
        a, b = at(t), at(t + 10)
        S = lambda v: tuple(int(round(c * 16)) for c in v)
        cv2.line(dent, S(a), S(b), 1.0, 4, cv2.LINE_AA, 4)
        cv2.line(thread, S(a), S(b), 1.0, 2, cv2.LINE_AA, 4)
    o = o * (1 - 0.28 * soft(dent, 0.9)[..., None])
    k = 0.75 * soft(thread, 0.5)[..., None]
    return o * (1 - k) + (tone * 1.06 + 5) * k


for _p in CUT:
    if not os.path.exists(f"{O}shorts{_p}"):
        cv2.imwrite(B % _p, shorts(_p))
        open(f"{O}shorts{_p}", "w").close()

WORN, FEATHER, SEEN = True, 7, (24, 30)
SHADE, INKV = 21, 88
EDGE = 0.22, 0.2, 0.18
GRAIN = 3.0
WEAVE = True
LINE, WIDTH = "6a3c22", 0.5
FIT = [(262, 498), (257, 465), (262, 425), (310, 375), (350, 366), (395, 370), (440, 405)]
FIT += [(452, 435), (450, 505), (330, 472), (428, 486), (331, 507), (420, 517), (379, 535)]
FIT += [(255, 520), (360, 595)]
BEND, DOWN = 0.5, 100
FRAMES = 3.4
INK = "1c100d"
SHADES = ["5d3b2a", "4d3022", "4a2d20", "3e251b"]
RIM, SHINE, STRANDS = 0.3, 0.5, 0.6
YARN = 13
LOW = 0.7
COLORS = {"black": "2f2a2b"}
LENSES = [(331, 507, 26, 28), (420, 517, 21, 26)]
ARMS = [[(305, 506), (283, 503), (266, 501)], [(357, 507), (378, 503), (399, 514)]]
VIEW = 360, 465, 190
BAND = "f3cf62", "c99a2f"
FOREHEAD = [(230, 320), (475, 320), (475, 480), (450, 474), (440, 458), (422, 446), (400, 438)]
FOREHEAD += [(380, 436), (346, 450), (314, 460), (296, 486), (282, 501), (263, 503), (255, 478)]
FOREHEAD = np.array(FOREHEAD + [(240, 470)], float)
