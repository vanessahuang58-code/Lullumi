"""Hair and glasses for the flat books: plain shapes, a soft sheen, no ink lines. Drawn on page 7 of A Butterfly's Big Change."""

import skia, numpy as np, cv2, sys
from hair import spline, path, col

Z = 2
N = 1200
# top, middle and low of a head of hair, its sheen, and lines within it
PAL = dict(
    black=("2f4450", "243640", "1b2a32", "3f5768", "15222a"),
    dark=("6b4231", "573426", "43271c", "85563f", "371f16"),
    light=("a87448", "93623b", "7b4f2e", "c08d5e", "6a4226"),
    red=("c9683a", "b5562c", "964321", "de8453", "7f371a"),
    blonde=("f0c878", "e3b45c", "c99646", "f9dd9d", "b07f36"),
)


class Pen:
    def __init__(s, c):
        s.s = skia.Surface(N * Z, N * Z)
        s.c = s.s.getCanvas()
        s.c.clear(0)
        s.c.scale(Z, Z)
        s.p = PAL[c]

    def fill(s, P, top=335, bot=690, k=(0, 1, 2)):
        cs = [col(s.p[i]) for i in k]
        s.c.drawPath(
            P,
            skia.Paint(
                AntiAlias=True,
                Shader=skia.GradientShader.MakeLinear(
                    [skia.Point(780, top), skia.Point(760, bot)], cs, [0, 0.45, 1]
                ),
            ),
        )

    def sheen(s, P, q, w, al=0.55, b=9):
        s.c.save()
        s.c.clipPath(P, skia.ClipOp.kIntersect, True)
        s.c.drawPath(path(spline(q), False), s.line(3, w, al, b))
        s.c.restore()

    def line(s, i, w, al=1.0, b=0):
        return skia.Paint(
            AntiAlias=True,
            Color=col(s.p[i], al),
            Style=skia.Paint.kStroke_Style,
            StrokeWidth=w,
            StrokeCap=skia.Paint.kRound_Cap,
            **({"MaskFilter": skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, b)} if b else {})
        )

    def strand(s, P, q, w=2.4, i=4, al=0.55):
        s.c.save()
        s.c.clipPath(P, skia.ClipOp.kIntersect, True)
        s.c.drawPath(path(spline(q), False), s.line(i, w, al))
        s.c.restore()

    def done(s):
        return s.s.toarray(colorType=skia.kBGRA_8888_ColorType).copy()


def shape(*parts):
    """A closed outline: lists are smooth runs, joined at sharp corners."""
    return path(np.vstack([spline(q) if len(q) > 2 else np.array(q, float) for q in parts]))


CROWN = [
    (618, 470),
    (622, 430),
    (650, 382),
    (704, 346),
    (772, 334),
    (842, 342),
    (900, 376),
    (938, 432),
    (952, 500),
]
EAR = [(872, 545), (858, 535)]


def short(c):
    s = Pen(c)
    P = shape(
        CROWN + [(948, 550), (936, 590), (914, 622)],
        [(914, 622), (904, 618), (896, 612)],
        [(896, 612), (908, 594), (912, 574), (902, 552), (884, 546), (868, 552)],
        [(868, 552), (862, 570), (856, 584)],
        [(856, 584), (850, 545), (846, 508), (838, 480)],
        [(838, 480), (815, 470), (790, 452), (770, 430)],
        [(770, 430), (772, 452), (782, 476)],
        [(782, 476), (745, 466), (715, 446), (700, 428)],
        [(700, 428), (698, 450), (704, 474)],
        [(704, 474), (676, 466), (656, 452), (646, 442)],
        [(646, 442), (636, 462), (632, 486), (630, 506)],
        [(630, 506), (622, 490), (618, 470)],
    )
    s.fill(P)
    s.sheen(P, [(650, 415), (730, 385), (820, 385), (910, 440)], 30)
    s.strand(P, [(772, 430), (800, 400), (850, 390)])
    s.strand(P, [(702, 428), (722, 396), (760, 376)])
    s.strand(P, [(905, 470), (922, 520), (920, 570)])
    return None, s.done()


def bobback(c):
    s = Pen(c)
    P = shape(
        CROWN + [(958, 560), (966, 610), (948, 668)],
        [(948, 668), (930, 676), (924, 632)],
        [(924, 632), (922, 680), (880, 690), (830, 694), (740, 694), (660, 682), (628, 672)],
        [(628, 672), (618, 656), (616, 628)],
        [(616, 628), (608, 650), (610, 668)],
        [(610, 668), (590, 640), (592, 590), (610, 540), (618, 470)],
    )
    s.fill(P, k=(1, 2, 2))
    return s.done()


def bob(c):
    s = Pen(c)
    P = shape(
        [
            (612, 475),
            (618, 430),
            (648, 382),
            (704, 346),
            (772, 334),
            (842, 342),
            (900, 376),
            (938, 432),
            (952, 500),
            (960, 560),
            (966, 610),
            (948, 668),
        ],
        [(948, 668), (936, 672), (932, 640)],
        [(932, 640), (930, 672), (890, 688), (860, 690)],
        [(860, 690), (840, 650), (836, 590), (840, 515)],
        [(840, 515), (822, 505), (800, 497)],
        [(800, 497), (796, 470), (796, 446)],
        [(796, 446), (788, 470), (787, 494)],
        [(787, 494), (750, 484), (710, 477)],
        [(710, 477), (708, 450), (716, 420)],
        [(716, 420), (702, 448), (699, 475)],
        [(699, 475), (690, 474), (682, 473)],
        [(682, 473), (682, 440), (695, 414)],
        [(695, 414), (674, 444), (666, 472)],
        [(666, 472), (646, 473), (632, 475)],
        [(632, 475), (622, 476), (612, 475)],
    )
    s.fill(P)
    s.sheen(P, [(625, 425), (720, 402), (830, 400), (940, 425)], 30, 0.6)
    return bobback(c), s.done()


def longback(c):
    s = Pen(c)
    P = shape(
        CROWN + [(962, 580), (974, 660), (978, 730), (960, 800)],
        [(960, 800), (948, 782), (942, 768)],
        [(942, 768), (926, 800), (900, 812)],
        [(900, 812), (820, 804), (700, 804), (640, 796)],
        [(640, 796), (630, 780), (626, 764)],
        [(626, 764), (614, 782), (600, 784)],
        [(600, 784), (582, 730), (588, 650), (606, 560), (618, 470)],
    )
    s.fill(P, bot=820, k=(1, 2, 2))
    return s.done()


def longhair(c):
    s = Pen(c)
    L = shape(
        [(610, 560), (610, 480), (634, 410), (690, 354), (772, 334), (780, 336)],
        [(780, 336), (780, 362), (776, 386)],
        [
            (776, 386),
            (728, 398),
            (686, 428),
            (655, 470),
            (638, 520),
            (626, 580),
            (612, 650),
            (596, 730),
        ],
        [(596, 730), (584, 670), (596, 610), (610, 560)],
    )
    R = shape(
        [
            (772, 334),
            (842, 342),
            (900, 376),
            (938, 432),
            (954, 510),
            (966, 600),
            (976, 680),
            (970, 745),
            (950, 792),
        ],
        [(950, 792), (942, 764), (934, 742)],
        [(934, 742), (922, 772), (900, 786)],
        [
            (900, 786),
            (906, 720),
            (900, 660),
            (886, 600),
            (870, 550),
            (850, 490),
            (820, 430),
            (776, 386),
        ],
        [(776, 386), (774, 360), (772, 334)],
    )
    s.fill(L, bot=780)
    s.fill(R, bot=780)
    s.sheen(L, [(630, 440), (690, 392), (770, 364)], 24)
    s.sheen(R, [(780, 364), (870, 400), (945, 480)], 26)
    for q in (
        [(846, 420), (900, 520), (930, 640), (938, 740)],
        [(870, 390), (930, 490), (952, 610), (958, 700)],
    ):
        s.strand(R, q, 2.6)
    s.strand(L, [(730, 368), (664, 424), (628, 510)], 2.6)
    s.c.drawPath(path(spline([(772, 336), (779, 360), (776, 386)]), False), s.line(4, 3, 0.6))
    return longback(c), s.done()


def cloud(ring, r0, r1, seed, inner):
    """A scalloped edge along a line of points, over the shape behind it."""
    r = np.random.RandomState(seed)
    q = spline(ring)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    x = 0
    P = path(np.array(inner, float))
    cs = []
    while x < d[-1] + 1:
        k = r.uniform(r0, r1)
        c = [np.interp(x, d, q[:, i]) for i in (0, 1)]
        cs.append((*c, k))
        x += k * 1.42
    for x, y, k in cs:
        o = skia.Path()
        o.addCircle(float(x), float(y), float(k))
        P = skia.Op(P, o, skia.PathOp.kUnion_PathOp)
    return P, cs


def coils(s, P, cs, box, step, seed, no=None):
    """Small round curls, a shade lighter or darker, in even rows."""
    r = np.random.RandomState(seed)
    s.c.save()
    s.c.clipPath(P, skia.ClipOp.kIntersect, True)
    x0, y0, x1, y1 = box
    for j, y in enumerate(np.arange(y0, y1, step * 0.72)):
        for x in np.arange(x0 + (j % 2) * step / 2, x1, step):
            if r.rand() < 0.12:
                continue
            a, b = x + r.uniform(-0.34, 0.34) * step, y + r.uniform(-0.3, 0.3) * step
            k = step * r.uniform(0.24, 0.42)
            u = r.uniform(-1.2, 1.2)
            h = np.clip((b - y0) / (y1 - y0), 0, 1)
            t = np.linspace(-2.6, r.uniform(-0.6, 0.4), 16) + u
            f = np.linspace(1, r.uniform(0.6, 1), 16)
            s.c.drawPath(
                path(np.stack([a + k * f * np.cos(t), b + k * f * np.sin(t)], 1), False),
                s.line(3, step * 0.115, 0.6 - 0.38 * h),
            )
            if r.rand() < 0.7:
                t = np.linspace(0.3, 2.3, 16) + u
                s.c.drawPath(
                    path(np.stack([a + k * np.cos(t), b + k * np.sin(t)], 1), False),
                    s.line(4, step * 0.09, 0.38),
                )
    s.c.restore()


def curls(c):
    s = Pen(c)
    ring = [
        (612, 474),
        (602, 446),
        (606, 410),
        (636, 362),
        (690, 326),
        (760, 310),
        (836, 316),
        (900, 346),
        (944, 396),
        (962, 456),
        (962, 516),
        (948, 570),
        (926, 602),
    ]
    front = [
        (630, 462),
        (664, 448),
        (704, 440),
        (744, 434),
        (786, 440),
        (822, 458),
        (848, 486),
        (858, 520),
    ]
    P, cs = cloud(
        ring, 24, 31, 4, ring + [(914, 582), (900, 545), (870, 540), (858, 520)] + front[::-1]
    )
    F, _ = cloud(front, 17, 21, 5, [(700, 400), (800, 400), (840, 440)])
    P = skia.Op(P, F, skia.PathOp.kUnion_PathOp)
    s.fill(P, top=300, bot=640)
    coils(s, P, cs, (580, 290, 1000, 660), 40, 6)
    return None, s.done()


def big(c):
    s = Pen(c)
    ring = [
        (592, 578),
        (562, 556),
        (546, 512),
        (548, 440),
        (572, 366),
        (640, 300),
        (730, 264),
        (826, 266),
        (916, 302),
        (982, 366),
        (1016, 450),
        (1018, 530),
        (1004, 582),
        (972, 618),
        (934, 622),
    ]
    front = [
        (612, 574),
        (612, 550),
        (614, 522),
        (624, 490),
        (652, 460),
        (700, 444),
        (744, 438),
        (788, 444),
        (824, 462),
        (850, 494),
        (862, 530),
        (886, 560),
        (908, 592),
        (926, 618),
    ]
    P, _ = cloud(ring, 30, 38, 7, ring + front[::-1])
    F, _ = cloud(front, 18, 23, 8, [(700, 400), (800, 400), (840, 440)])
    P = skia.Op(P, F, skia.PathOp.kUnion_PathOp)
    s.fill(P, top=250, bot=720)
    coils(s, P, None, (500, 230, 1060, 740), 46, 9)
    return None, s.done()


def cap(s, part=True):
    """Hair pulled back close to the head."""
    P = shape(
        CROWN + [(948, 550), (936, 590), (914, 622)],
        [(914, 622), (904, 618), (896, 612)],
        [(896, 612), (908, 594), (910, 572), (900, 552), (880, 546), (866, 552)],
        [
            (866, 552),
            (856, 520),
            (836, 480),
            (800, 450),
            (750, 434),
            (700, 434),
            (660, 450),
            (636, 482),
            (628, 506),
        ],
        [(628, 506), (620, 490), (618, 470)],
    )
    s.fill(P)
    s.sheen(P, [(650, 412), (730, 382), (820, 382), (910, 435)], 26)
    return P


def puffs(c):
    s = Pen(c)
    for q, b, sd in (
        (
            [
                (520, 360),
                (516, 300),
                (552, 244),
                (616, 226),
                (670, 250),
                (690, 304),
                (676, 356),
                (630, 392),
                (566, 392),
            ],
            (490, 200, 710, 420),
            11,
        ),
        (
            [
                (842, 330),
                (850, 272),
                (894, 232),
                (954, 228),
                (1004, 264),
                (1016, 322),
                (992, 374),
                (938, 398),
                (880, 382),
            ],
            (820, 200, 1040, 420),
            12,
        ),
    ):
        P, _ = cloud(q + [q[0]], 22, 28, sd, q)
        s.fill(P, top=200, bot=440)
        coils(s, P, None, b, 38, sd + 3)
    P = cap(s)
    s.strand(P, [(772, 336), (768, 380), (752, 434)], 3)
    for q in (
        [(640, 420), (622, 392), (612, 374)],
        [(690, 400), (660, 380), (636, 362)],
        [(860, 372), (888, 362), (906, 348)],
        [(910, 440), (920, 400), (930, 376)],
    ):
        s.strand(P, q)
    for x, y, a in ((636, 362, -40), (886, 356, 42)):
        s.c.save()
        s.c.translate(x, y)
        s.c.rotate(a)
        s.c.drawRoundRect(
            skia.Rect.MakeLTRB(-26, -8, 26, 8),
            8,
            8,
            skia.Paint(AntiAlias=True, Color=col("f2b84b")),
        )
        s.c.restore()
    return None, s.done()


def braids(c):
    s = Pen(c)

    def braid(x, y, dx, n):
        for i in range(n):
            k = 1 - 0.05 * i
            a, b = x + dx * i, y + i * 32
            for side in (-1, 1):
                o = shape(
                    [
                        (a, b - 20 * k),
                        (a + side * 24 * k, b - 14 * k),
                        (a + side * 26 * k, b + 10 * k),
                        (a + side * 4 * k, b + 30 * k),
                    ],
                    [
                        (a + side * 4 * k, b + 30 * k),
                        (a - side * 4 * k, b + 6 * k),
                        (a, b - 20 * k),
                    ],
                )
                s.fill(o, top=b - 60, bot=b + 120)
                s.c.drawPath(o, s.line(4, 1.6, 0.45))
        a, b = x + dx * n, y + n * 32
        s.c.drawRoundRect(
            skia.Rect.MakeLTRB(a - 13, b - 8, a + 13, b + 8),
            7,
            7,
            skia.Paint(AntiAlias=True, Color=col("f2b84b")),
        )
        o = shape(
            [(a - 10, b + 8), (a - 18, b + 28), (a - 6, b + 48)],
            [(a - 6, b + 48), (a + 2, b + 40), (a + 6, b + 46)],
            [(a + 6, b + 46), (a + 18, b + 26), (a + 10, b + 8)],
        )
        s.fill(o, top=b - 60, bot=b + 80)

    braid(600, 604, -3, 5)
    braid(934, 612, 4, 5)
    P = cap(s)
    s.strand(P, [(772, 336), (768, 380), (752, 434)], 3)
    s.strand(P, [(650, 430), (628, 470), (618, 520)])
    s.strand(P, [(880, 420), (920, 500), (934, 580)])
    s.strand(P, [(840, 400), (890, 470), (915, 560)])
    o = shape(
        [(628, 470), (634, 520), (622, 580), (604, 612)],
        [(604, 612), (592, 590), (600, 530), (620, 460), (628, 470)],
    )
    s.fill(o)
    return None, s.done()


def glasses(c=None):
    s = Pen("black")
    P = lambda c, w, al=1.0: skia.Paint(
        AntiAlias=True,
        Color=col(c, al),
        Style=skia.Paint.kStroke_Style,
        StrokeWidth=w,
        StrokeCap=skia.Paint.kRound_Cap,
    )
    for q in ([(698, 543), (712, 537), (728, 543)], [(812, 556), (840, 560), (872, 566)]):
        s.c.drawPath(path(spline(q), False), P("3d6fb6", 8))
    for x, y, rx in ((662, 540, 35), (771, 557, 41)):
        o = skia.Rect.MakeLTRB(x - rx, y - 43, x + rx, y + 43)
        s.c.drawOval(o, skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, 18)))
        s.c.drawOval(o, P("3d6fb6", 8))
    return None, s.done()


STYLES = dict(puffs=puffs, curls=curls, short=short, bob=bob, long=longhair, big=big, braids=braids)
