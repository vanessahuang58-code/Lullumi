"""A Butterfly's Big Change: flat shapes, no ink lines. All shapes traced on trace.py's grids; heads are measured on page 7."""

from pathlib import Path
import cv2, numpy as np, os, sys, zlib
from scipy import ndimage as ni
from dino import put, poly, smooth
from lama import lama

ROOT = str(Path(__file__).parents[2])
ID = "butterflys-big-change"
B = ROOT + f"/assets/books/{ID}/page-%02d.webp"
O = "butterfly/"
MARK = {
    7: [(659, 538), (771, 557), (893, 588), (712, 680)],
    1: [(649, 552), (727, 555), (815, 560), (702, 640)],
    4: [(710, 590), (784, 583), (867, 578), (765, 666)],
    8: [(804, 756), (894, 768), (988, 800), (850, 873)],
    9: [(710, 552), (777, 571), (848, 604), (745, 649)],
}


def fit(q):
    p, q = np.array(MARK[7], float), np.array(q, float)
    A = []
    y = []
    for (u, v), (x, z), w in zip(p, q, (1, 1, 1, 0.7)):
        A += [[w * u, w * v, w, 0], [w * v, -w * u, 0, w]]
        y += [w * x, w * z]
    a, b, x, z = np.linalg.lstsq(np.array(A), np.array(y), rcond=None)[0]
    return a, b, x, z


AT = {p: fit(q) for p, q in MARK.items()}
PAGES = [1, 4, 7, 8, 9]
COUNT = 10
BASE_AT = (770, 460)
VIEWS = {"face": [7, 520, 170, 560], "whole": [9, 425, 330, 720]}
SK = np.array(
    [
        (619, 575),
        (623, 530),
        (628, 480),
        (643, 430),
        (675, 386),
        (720, 362),
        (775, 354),
        (830, 362),
        (880, 392),
        (913, 436),
        (930, 490),
        (932, 545),
        (920, 592),
        (900, 626),
        (868, 650),
        (842, 668),
        (836, 690),
        (828, 716),
    ],
    float,
)
# where her hair is: everything navy in here goes
HULL = np.array(
    [
        (560, 280),
        (990, 280),
        (1010, 560),
        (1010, 700),
        (930, 730),
        (820, 725),
        (540, 725),
        (540, 560),
    ],
    float,
)
FACE = {
    7: [
        (632, 478),
        (838, 517),
        (834, 600),
        (826, 660),
        (700, 690),
        (640, 640),
        (619, 600),
        (620, 560),
    ],
    1: [(626, 512), (771, 518), (774, 560), (772, 610), (700, 641), (640, 610), (628, 560)],
    4: [(684, 555), (820, 543), (831, 590), (831, 636), (765, 667), (720, 650), (696, 610)],
    8: [
        (779, 712),
        (945, 738),
        (945, 790),
        (934, 838),
        (850, 873),
        (790, 840),
        (770, 800),
        (771, 770),
    ],
    9: [
        (702, 518),
        (740, 520),
        (821, 556),
        (815, 600),
        (800, 637),
        (745, 649),
        (700, 620),
        (683, 590),
    ],
}
AT[8] = (0.785, -0.007, 288, 333)
BROW = {
    7: [
        [(640, 500), (643, 480), (670, 476), (690, 484), (685, 497), (660, 492)],
        [(760, 512), (765, 500), (790, 500), (808, 515), (806, 527), (795, 524), (785, 512)],
    ],
    8: [
        [(787, 724), (790, 712), (806, 706), (825, 712), (823, 724), (805, 720), (795, 724)],
        [(886, 730), (890, 718), (905, 717), (924, 732), (922, 743), (912, 738), (900, 730)],
    ],
    1: [
        [(631, 527), (636, 513), (650, 509), (662, 514), (660, 524), (645, 523)],
        [(713, 526), (715, 513), (735, 512), (750, 527), (745, 532), (733, 527)],
    ],
    4: [
        [(690, 568), (695, 555), (708, 549), (718, 554), (716, 563), (704, 563)],
        [(768, 556), (772, 545), (785, 543), (801, 553), (799, 560), (785, 556)],
    ],
    9: [
        [(703, 529), (707, 518), (718, 516), (730, 524), (727, 531), (715, 528)],
        [(775, 544), (780, 535), (792, 539), (803, 551), (800, 556), (791, 551)],
    ],
}
OUTLINE = np.array(
    [
        (585, 500),
        (598, 420),
        (650, 352),
        (770, 320),
        (884, 350),
        (955, 440),
        (970, 540),
        (995, 610),
        (985, 668),
        (930, 695),
        (880, 710),
        (700, 716),
        (620, 695),
        (560, 668),
        (560, 600),
    ],
    float,
)  # around her hair, with room to spare
NEAR = {
    1: [
        [
            (567, 552),
            (565, 569),
            (558, 584),
            (547, 598),
            (532, 609),
            (516, 615),
            (498, 618),
            (480, 615),
            (464, 609),
            (449, 598),
            (438, 584),
            (431, 569),
            (429, 552),
            (431, 534),
            (438, 518),
            (449, 505),
            (464, 494),
            (480, 488),
            (498, 486),
            (516, 488),
            (532, 494),
            (547, 505),
            (558, 518),
            (565, 534),
        ]
    ],
    4: [
        [
            (640, 760),
            (700, 745),
            (744, 742),
            (752, 765),
            (748, 785),
            (740, 808),
            (745, 828),
            (753, 840),
            (744, 844),
            (746, 851),
            (728, 861),
            (702, 870),
            (713, 905),
            (708, 925),
            (708, 960),
            (640, 960),
        ]
    ],
    7: [
        [
            (540, 800),
            (540, 655),
            (590, 635),
            (627, 622),
            (628, 650),
            (620, 700),
            (612, 730),
            (620, 765),
            (625, 775),
            (600, 800),
        ],
        [
            (925, 900),
            (925, 740),
            (960, 725),
            (966, 690),
            (985, 650),
            (1000, 640),
            (1100, 640),
            (1100, 900),
        ],
    ],
    8: [
        [
            (1000, 925),
            (1003, 880),
            (1018, 843),
            (1038, 818),
            (1052, 812),
            (1062, 822),
            (1061, 850),
            (1050, 885),
            (1038, 912),
        ],
        [
            (928, 990),
            (935, 960),
            (955, 935),
            (982, 915),
            (1010, 909),
            (1045, 921),
            (1062, 935),
            (1200, 935),
            (1200, 1100),
            (940, 1100),
        ],
        [
            (1040, 922),
            (1060, 895),
            (1090, 860),
            (1130, 838),
            (1150, 840),
            (1140, 880),
            (1110, 915),
            (1080, 940),
        ],
    ],
}
NOTSKIN = {
    1: [
        [
            (515, 640),
            (535, 633),
            (545, 655),
            (553, 685),
            (565, 722),
            (546, 729),
            (538, 708),
            (546, 690),
            (544, 665),
            (524, 652),
        ],
        [(440, 440), (600, 440), (600, 600), (545, 648), (500, 640), (440, 600)],
    ]
}
BODY = {
    1: [
        (500, 800),
        (500, 640),
        (548, 642),
        (572, 678),
        (600, 695),
        (624, 708),
        (655, 678),
        (683, 658),
        (688, 650),
        (704, 645),
        (712, 645),
        (760, 640),
        (759, 652),
        (795, 646),
        (809, 648),
        (840, 672),
        (862, 700),
        (876, 735),
        (870, 760),
        (880, 1000),
        (500, 1000),
    ],
    4: [
        (718, 745),
        (730, 716),
        (741, 694),
        (753, 680),
        (779, 669),
        (800, 668),
        (830, 668),
        (848, 665),
        (865, 658),
        (875, 659),
        (898, 674),
        (923, 699),
        (945, 741),
        (950, 800),
        (950, 900),
        (700, 900),
    ],
    7: [
        (624, 616),
        (640, 640),
        (700, 690),
        (760, 690),
        (775, 665),
        (797, 632),
        (808, 624),
        (818, 615),
        (835, 622),
        (846, 650),
        (842, 680),
        (826, 692),
        (838, 680),
        (852, 669),
        (879, 681),
        (910, 701),
        (925, 734),
        (930, 780),
        (930, 900),
        (600, 900),
        (610, 780),
        (619, 765),
        (640, 725),
        (656, 703),
        (626, 672),
    ],
    8: [
        (731, 976),
        (750, 942),
        (771, 915),
        (802, 890),
        (807, 885),
        (830, 881),
        (921, 885),
        (952, 891),
        (982, 911),
        (1100, 911),
        (1100, 1100),
        (700, 1100),
    ],
    9: [
        (560, 520),
        (600, 520),
        (627, 560),
        (630, 592),
        (681, 640),
        (700, 648),
        (723, 654),
        (737, 652),
        (793, 656),
        (809, 658),
        (849, 646),
        (880, 628),
        (902, 612),
        (905, 590),
        (910, 570),
        (960, 560),
        (1000, 600),
        (960, 640),
        (850, 720),
        (850, 900),
        (660, 900),
        (660, 690),
        (560, 620),
    ],
}  # what sits in front of the hair
FRONT = {
    7: [
        (757, 700),
        (775, 665),
        (797, 632),
        (808, 624),
        (818, 615),
        (835, 622),
        (846, 650),
        (842, 680),
        (800, 715),
    ]
}  # a hand at the cheek


def small(a, m, f=0.4):
    """The room filled in from half afar, where LaMa sees all of it at once."""
    q = ni.binary_dilation(m, iterations=2)
    n = np.float32(~q)[..., None]
    w = cv2.resize(n, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
    c = (
        cv2.resize(a * n, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
        / np.maximum(w, 1e-3)[..., None]
    )
    o = lama(c.clip(0, 255).astype(np.uint8), w < 0.6)
    o = cv2.resize(o, a.shape[1::-1], interpolation=cv2.INTER_CUBIC)
    e = cv2.GaussianBlur(np.float32(q), (0, 0), 1.5)[..., None]
    return (o * e + a * (1 - e)).astype(np.uint8)


def bald(p):
    a = cv2.imread(B % p)
    sh = a.shape[:2]
    at = AT[p]
    k = np.hypot(*at[:2])
    P = lambda q: poly(np.array(q, float), sh)
    h, s, v = [c.astype(int) for c in cv2.split(cv2.cvtColor(a, cv2.COLOR_BGR2HSV))]
    navy = (v < 105) & (h > 85) & (h < 125) & poly(put(HULL, at), sh)
    face = P(FACE[p])
    lab, n = ni.label(navy & ~ni.binary_erosion(face, iterations=4))
    H = np.zeros(sh, bool)
    ids = set(
        np.unique(
            lab[
                ni.binary_dilation(
                    P(
                        put(
                            np.array(
                                [
                                    (620, 470),
                                    (640, 400),
                                    (780, 345),
                                    (900, 400),
                                    (940, 500),
                                    (900, 520),
                                    (780, 400),
                                ],
                                float,
                            ),
                            at,
                        )
                    ),
                    iterations=2,
                )
            ]
        )
    ) - {0}
    near = ni.binary_dilation(np.isin(lab, list(ids)), iterations=8)
    for i in range(1, n + 1):
        if i in ids or (near & (lab == i)).any():
            H |= lab == i
    H = ni.binary_dilation(
        ni.binary_closing(np.pad(H, 30), iterations=int(9 * k))[30:-30, 30:-30], iterations=12
    )
    sk = smooth(put(SK, at))
    S = P(np.vstack([sk, put(np.array([(760, 716), (700, 600)], float), at)]))
    ears = ni.binary_dilation(
        (h < 22)
        & (s > 70)
        & (v > 170)
        & P(put(np.array([(862, 540), (925, 540), (925, 632), (850, 632)], float), at))
    )
    ears = ni.binary_erosion(ni.binary_opening(ears, iterations=2), iterations=1)
    front = P(FRONT[p]) if p in FRONT else np.zeros(sh, bool)
    red = ((h < 9) | (h > 170)) & (s > 125) & (v > 120)
    white = (s < 38) & (v > 215)
    yy = np.mgrid[: sh[0], : sh[1]][0]
    cloth = ni.binary_opening(
        (red | white) & (yy > put(np.array((800.0, 650.0)), at)[1]), iterations=1
    )
    keep = ears | front | cloth
    skin0 = (h < 22) & (s > 70) & (v > 150) & ni.binary_dilation(face, iterations=3)
    H &= ~(keep | skin0 & face)
    # room behind the head
    near = np.any([P(q) for q in NEAR.get(p, [])], 0) if p in NEAR else np.zeros(sh, bool)
    own = (P(BODY[p]) | near) & ~(navy & (v < 85))
    W = ni.binary_dilation(H | S | face, iterations=8) | poly(put(OUTLINE, at), sh)
    room = W | ni.binary_dilation(own, iterations=5)
    c = O + f"bg{p}-{zlib.crc32(room.tobytes())}.png"
    if not os.path.exists(c):
        cv2.imwrite(c, small(a, room))
    out = cv2.imread(c).astype(np.float32)
    brow = np.any([P(q) for q in BROW[p]], 0) * np.clip((165 - v) / 70.0, 0, 1)[...]
    inner = ni.binary_erosion(face, iterations=int(13 * k) + 1)
    seen = inner & ~ni.binary_dilation(navy, iterations=4) & (h < 22) & (s > 60)
    f = a.astype(np.float64)
    mid = P(put(np.array([(690, 505), (750, 515), (750, 540), (690, 530)], float), at))
    base = np.median(a[mid & seen], 0)
    w = (seen & (np.abs(f - base).max(-1) < 14)).astype(float)
    g = cv2.GaussianBlur(w, (0, 0), 16)
    skin = (cv2.GaussianBlur(f * w[..., None], (0, 0), 16) + 0.08 * base) / (g + 0.08)[..., None]
    d = ni.distance_transform_edt(S)
    e = np.exp(-((d / (30 * k)) ** 1.5))[..., None]
    skin = skin * (1 - e * np.array([0.10, 0.075, 0.03]))
    S &= ~(cloth | front | near)
    under = (
        (yy > put(np.array((770.0, 565.0)), at)[1])
        & (h < 24)
        & (s > 55)
        & (v > 120)
        & ~navy
        & ~(H & ~face)
    )
    skinny = ni.binary_opening(
        under
        & ni.binary_dilation(
            face | P(put(np.array([(690, 640), (850, 640), (850, 760), (690, 760)], float), at)),
            iterations=6,
        ),
        iterations=2,
    )
    over = (
        lambda m, x, b=0.7: out * (1 - cv2.GaussianBlur(m.astype(np.float32), (0, 0), b)[..., None])
        + x * cv2.GaussianBlur(m.astype(np.float32), (0, 0), b)[..., None]
    )
    own &= ni.binary_opening(
        own & ~ni.binary_dilation(navy & H, iterations=2) | near | front, iterations=2
    ) & ~ni.binary_dilation(navy & (H | front | near) & (v < 95), iterations=3)
    head = S | skinny & face
    if p == 7:
        head |= P([(836, 640), (885, 640), (866, 668), (846, 682), (826, 694)])
    low = (
        cv2.GaussianBlur(np.float32(ni.binary_closing(head, iterations=int(16 * k))), (0, 0), 7 * k)
        > 0.5
    )
    side = P(put(np.array([(560, 500), (690, 500), (690, 720), (560, 720)], float), at))
    head = np.where(side, low, head) & ~(cloth | near | own & front)
    out = over(~W | own, a)
    out = over(head, skin)
    out = over(inner, a, 2.2)
    out = over(
        ni.binary_erosion(skinny) & ~ni.binary_dilation(navy & H, iterations=int(16 * k)), a, 2.2
    )
    out = over(ears, a)
    cv2.imwrite(O + f"ear{p}.png", ears.astype(np.uint8) * 255)
    cv2.imwrite(O + f"room{p}.png", cv2.imread(c))
    rim = (
        cv2.GaussianBlur(
            (
                ni.binary_dilation(ears, iterations=max(2, int(3 * k))) & ~ni.binary_erosion(ears)
            ).astype(np.float32),
            (0, 0),
            0.6,
        )[..., None]
        * 0.8
    )
    out = out * (1 - rim) + base * np.array([0.62, 0.72, 0.83]) * rim
    b = brow[..., None]
    out = out * (1 - b) + a * b
    for q, (x, y) in TOUCH.get(p, []):
        b = cv2.GaussianBlur(P(q).astype(np.float32), (0, 0), 0.8)[..., None]
        out = out * (1 - b) + np.median(out[y - 2 : y + 3, x - 2 : x + 3].reshape(-1, 3), 0) * b
    return out.clip(0, 255).astype(np.uint8), H, S


# specks to paint over with the color at a point
TOUCH = {
    7: [
        ([(831, 619), (838, 619), (839, 627), (832, 626)], (845, 618)),
        ([(799, 712), (822, 692), (819, 704), (812, 716), (801, 716)], (804, 722)),
    ]
}
REACH = {
    1: [(480, 300), (900, 300), (890, 800), (860, 935), (480, 935)],
    4: [(640, 400), (960, 400), (960, 950), (690, 960), (640, 740)],
    7: [
        (560, 320),
        (990, 320),
        (990, 650),
        (925, 700),
        (890, 830),
        (880, 930),
        (580, 930),
        (612, 740),
        (626, 672),
        (600, 600),
    ],
    8: [(700, 590), (1050, 590), (1050, 880), (960, 905), (935, 925), (780, 925), (700, 880)],
    9: [(560, 430), (985, 430), (985, 605), (925, 640), (860, 720), (660, 720), (560, 640)],
}  # all of the child's skin, and nobody else's
MOUTH = {
    4: [(735, 622), (780, 622), (778, 635), (765, 648), (748, 645)],
    8: [(823, 815), (858, 815), (862, 835), (840, 843), (823, 832)],
    9: [(712, 592), (760, 602), (755, 615), (738, 628), (720, 618)],
}


def skinmask(p, b, H):
    """How much of each point is the child's skin."""
    from skin import inside

    sh = b.shape[:2]
    h, s, v = [c.astype(int) for c in cv2.split(cv2.cvtColor(b, cv2.COLOR_BGR2HSV))]
    P = lambda q: poly(np.array(q, float), sh)
    near = np.any([P(q) for q in NEAR[p]], 0) if p in NEAR else np.zeros(sh, bool)
    m = (
        (h >= 5)
        & (h <= 21)
        & (s > 62)
        & (s < 185)
        & (v > 140)
        & ~((h < 8) & (s > 120))
        & ~((s > 146) & (v > 215))
        & P(REACH[p])
        & ~near
    )
    for q in NOTSKIN.get(p, []):
        m &= ~P(q)
    if p in MOUTH:
        m &= ~inside(b, P(MOUTH[p]), int(14 * np.hypot(*AT[p][:2])))
    m = ni.binary_opening(m)
    lab, n = ni.label(m)
    z = np.bincount(lab.ravel())
    z[0] = 0
    m = z[lab] > 250
    m = ni.binary_closing(m)
    return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 0.8)


# hands beside the head, which hair never covers
HANDS = {
    1: [[(490, 640), (600, 640), (600, 740), (490, 740)]],
    7: [
        [
            (757, 700),
            (775, 660),
            (797, 628),
            (808, 620),
            (818, 610),
            (838, 617),
            (852, 650),
            (845, 690),
            (800, 725),
        ],
        [(600, 620), (640, 640), (700, 700), (650, 760), (600, 700)],
    ],
    9: [
        [(560, 520), (660, 520), (690, 660), (560, 660)],
        [(850, 560), (990, 560), (990, 650), (850, 700)],
    ],
}


def pieces(p, b, m, H):
    """Who the hair behind falls behind, what stands before it, and ears and hands."""
    sh = b.shape[:2]
    P = lambda q: poly(np.array(q, float), sh)
    near = np.any([P(q) for q in NEAR[p]], 0) if p in NEAR else np.zeros(sh, bool)
    soft = lambda k: cv2.GaussianBlur(k.astype(np.float32) * 255, (0, 0), 0.8).astype(np.uint8)
    down = ni.binary_closing(np.pad(P(BODY[p]), 20), iterations=1)[20:-20, 20:-20]
    cv2.imwrite(
        O + f"hero{p}.png",
        soft(ni.binary_fill_holes(m > 0.5) | (cv2.imread(O + f"S{p}.png", 0) > 90))
        | soft(down & (cv2.absdiff(b, cv2.imread(O + f"room{p}.png")).max(-1) > 14) | near),
    )
    cv2.imwrite(O + f"near{p}.png", soft(ni.binary_erosion(near)))
    ear = P(put(np.array([(864, 540), (925, 540), (925, 634), (850, 634)], float), AT[p])) & (
        cv2.imread(O + f"ear{p}.png", 0) > 90
    )
    hand = (
        np.any([P(q) for q in HANDS[p]], 0)
        & (m > 0.5)
        & ~cv2.imread(O + f"S{p}.png", 0).astype(bool)
        if p in HANDS
        else np.zeros(sh, bool)
    )
    if p == 7:
        hand |= P(FRONT[7]) & (m > 0.5)
    cv2.imwrite(O + f"hand{p}.png", soft(ear | hand))


if __name__ == "__main__":
    from skin import recolor, TONES

    t = []
    for i, p in enumerate(map(int, sys.argv[1:]) if len(sys.argv) > 1 else PAGES):
        o, H, S = bald(p)
        cv2.imwrite(O + f"bald{p}.png", o)
        cv2.imwrite(O + f"S{p}.png", S.astype(np.uint8) * 255)
        m = skinmask(p, o, H)
        cv2.imwrite(O + f"skin{p}.png", (m * 255).astype(np.uint8))
        pieces(p, o, m, H)
        x, y = np.int32(put(np.array((770.0, 460.0)), AT[p]))
        base = np.median(o[y - 8 : y + 8, x - 8 : x + 8].reshape(-1, 3), 0)
        o = recolor(o, m, TONES[[5, 0, 5, 0, 5][i]], base).astype(np.uint8)
        x, y = np.int32(put(np.array((770.0, 560.0)), AT[p]))
        s = 290
        t.append(cv2.resize(o[max(0, y - s) : y + s, max(0, x - s) : x + s], (700, 700)))
    while len(t) < 6:
        t.append(t[0] * 0)
    cv2.imwrite("o.jpg", np.vstack([np.hstack(t[:3]), np.hstack(t[3:])]))
