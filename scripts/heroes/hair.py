"""Hair in the dinosaur book's style, on page 5's head. Units are page pixels; sheet covers x 0..900, y 150..1000."""

from pathlib import Path

ROOT = str(Path(__file__).parents[2])
import skia, numpy as np, cv2, sys
from scipy.interpolate import CubicSpline

Z = 2
W, Hh, Y0 = 900, 850, 150
A = lambda *p: np.array(p, float)


def spline(pts, closed=False, n=24):
    """Smooth through points; a point given as (x,y,1) is a sharp tip."""
    P = [tuple(p) for p in pts]
    if closed:
        c = next((i for i, p in enumerate(P) if len(p) > 2), 0)
        P = P[c:] + P[:c] + [P[c]]
    cut = [0] + [i for i in range(1, len(P) - 1) if len(P[i]) > 2] + [len(P) - 1]
    out = []
    for a, b in zip(cut, cut[1:]):
        q = np.array([p[:2] for p in P[a : b + 1]], float)
        d = np.r_[0, np.cumsum(np.sqrt(np.linalg.norm(np.diff(q, axis=0), axis=1)) + 1e-6)]
        t = np.linspace(0, d[-1], n * (b - a) + 1)
        per = closed and len(cut) == 2 and len(P[0]) == 2
        s = (
            CubicSpline(d, q, bc_type="periodic" if per else "natural")(t)
            if len(q) > 2
            else np.linspace(q[0], q[-1], n + 1)
        )
        out.append(s[:-1] if b != cut[-1] else s)
    return np.vstack(out)


def path(xy, close=True):
    p = skia.Path()
    p.addPoly([skia.Point(float(x), float(y)) for x, y in xy], close)
    return p


def col(h, a=1.0):
    r, g, b = (int(h[i : i + 2], 16) for i in (0, 2, 4))
    return skia.Color(r, g, b, int(a * 255))


INK, DARK, BASE, LIT, SHINE = "1f1110", "352019", "4b2d20", "6e472e", "a87b50"
TX, TY = 1300, 1200
_T = None


def curltex():
    """More of the curls from the book's puffs, stitched from pieces of them along the least visible seams."""
    global _T
    if _T is not None:
        return _T
    a = cv2.imread(ROOT + "/assets/books/dinosaur-who-ate-the-homework/page-05.webp")
    src = [
        cv2.resize(a[y0:y1, x0:x1], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC).astype(
            np.float32
        )
        for x0, y0, x1, y1 in (
            (118, 262, 275, 385),
            (112, 380, 205, 470),
            (612, 225, 715, 300),
            (655, 250, 722, 400),
        )
    ]
    src = [q * (np.array([32, 45, 75.0]) / q.reshape(-1, 3).mean(0) * 0.6 + 0.4) for q in src] + [
        q[:, ::-1] * (np.array([32, 45, 75.0]) / q.reshape(-1, 3).mean(0) * 0.6 + 0.4) for q in src
    ]
    r = np.random.RandomState(3)
    b, o = 92, 34
    out = np.zeros((TY + b, TX + b, 3), np.float32)

    def cut(e):
        c = e.copy()
        for i in range(1, len(c)):
            m = np.stack([np.r_[1e9, c[i - 1, :-1]], c[i - 1], np.r_[c[i - 1, 1:], 1e9]]).min(0)
            c[i] += m
        k = [int(c[-1].argmin())]
        for i in range(len(c) - 2, -1, -1):
            l = max(0, k[-1] - 1)
            k.append(l + int(c[i, l : k[-1] + 2].argmin()))
        k = k[::-1]
        return np.arange(e.shape[1])[None] >= np.array(k)[:, None]

    for y in range(0, TY, b - o):
        for x in range(0, TX, b - o):
            best = None
            for _ in range(60):
                q = src[r.randint(len(src))]
                i, j = r.randint(q.shape[0] - b + 1), r.randint(q.shape[1] - b + 1)
                k = q[i : i + b, j : j + b]
                e = 0
                if x:
                    e += ((k[:, :o] - out[y : y + b, x : x + o]) ** 2).sum()
                if y:
                    e += ((k[:o] - out[y : y + o, x : x + b]) ** 2).sum()
                e *= r.uniform(1, 1.3)
                if best is None or e < best[0]:
                    best = (e, k)
            k = best[1]
            m = np.ones((b, b), bool)
            if x:
                m[:, :o] &= cut(((k[:, :o] - out[y : y + b, x : x + o]) ** 2).sum(-1))
            if y:
                m[:o] &= cut(((k[:o] - out[y : y + o, x : x + b]) ** 2).sum(-1).T).T
            m = (
                cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.5)[..., None]
                if x or y
                else m[..., None]
            )
            out[y : y + b, x : x + b] = out[y : y + b, x : x + b] * (1 - m) + k * m
    q = out[:TY, :TX]
    q = q - cv2.GaussianBlur(q, (0, 0), 9)
    out = q + np.float32([32, 45, 75])  # even, with no paler clouds
    _T = np.dstack([out[:TY, :TX].clip(0, 255).astype(np.uint8), np.full((TY, TX), 255, np.uint8)])
    return _T


class Sheet:
    def __init__(s):
        s.s = skia.Surface(W * Z, Hh * Z)
        s.c = s.s.getCanvas()
        s.c.clear(0)
        s.c.scale(Z, Z)
        s.c.translate(0, -Y0)
        s.r = np.random.RandomState(4)

    def fill(s, p, top, bot, deep=1.0):
        s.c.drawPath(
            p,
            skia.Paint(
                AntiAlias=True,
                Shader=skia.GradientShader.MakeLinear(
                    [skia.Point(560, top), skia.Point(420, bot)],
                    [col(LIT), col(BASE), col(BASE), col(DARK)],
                    [0, 0.28, 0.6, 1],
                ),
            ),
        )

    def rim(s, p, w=26, a=0.55):
        s.c.save()
        s.c.clipPath(p, skia.ClipOp.kIntersect, True)
        s.c.drawPath(
            p,
            skia.Paint(
                AntiAlias=True,
                Color=col("26140f", a),
                Style=skia.Paint.kStroke_Style,
                StrokeWidth=w,
                MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, w * 0.35),
            ),
        )
        s.c.restore()

    def ink(s, p, w=4.4):
        s.c.drawPath(
            p,
            skia.Paint(
                AntiAlias=True,
                Color=col(INK),
                Style=skia.Paint.kStroke_Style,
                StrokeWidth=w,
                StrokeJoin=skia.Paint.kRound_Join,
                StrokeCap=skia.Paint.kRound_Cap,
            ),
        )

    def stroke(s, q, w, c, a, blur=0, peak=0.5):
        """A brush stroke that thins at both ends."""
        n = len(q)
        t = np.linspace(0, 1, n)
        w = (
            w
            / 2
            * np.where(
                t < peak, np.sin(t / peak * np.pi / 2), np.cos((t - peak) / (1 - peak) * np.pi / 2)
            ).clip(0)
            ** 0.8
        )
        d = np.gradient(q, axis=0)
        d /= np.linalg.norm(d, axis=1)[:, None] + 1e-6
        m = np.stack([-d[:, 1], d[:, 0]], 1) * w[:, None]
        k = skia.Paint(AntiAlias=True, Color=col(c, a))
        if blur:
            k.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
        s.c.drawPath(path(np.vstack([q + m, (q - m)[::-1]])), k)

    def strands(s, clip, curves, shine=(0.22, 0.42), n=1.0, lines=1.0, dash=(0.06, 0.17), fat=1.0):
        """Combed hair: curves run from the crown to the tips."""
        s.c.save()
        s.c.clipPath(clip, skia.ClipOp.kIntersect, True)
        r = s.r
        m = len(curves)
        for q in curves:
            if r.rand() < 0.55:
                a, b = sorted(r.rand(2))
                b = max(b, a + 0.3)
                k = q[int(a * len(q) * 0.7) : int(min(1, b) * len(q))]
                if len(k) > 4:
                    s.stroke(k, r.uniform(7, 20), r.choice([LIT, DARK]), 0.28, 2.5)
        for i in range(0, m, 3):
            if r.rand() < 0.6 * lines:
                q = curves[i]
                a = r.uniform(0.05, 0.5)
                k = q[int(a * len(q)) : int(min(1, a + r.uniform(0.3, 0.6)) * len(q))]
                if len(k) > 4:
                    s.stroke(k, 2.6, "1f1110", 0.75)
        for q in curves:
            if r.rand() < 0.5 * n:
                a = r.uniform(*shine)
                k = q[int(a * len(q)) : int((a + r.uniform(*dash)) * len(q))]
                if len(k) > 3:
                    s.stroke(k, r.uniform(4, 9) * fat, SHINE, r.uniform(0.45, 0.85), 0.7)
        s.c.restore()

    def curl(s, x, y, r, turn=0, lit=1.0):
        """One soft curl of a curly head."""
        t = np.linspace(-2.6, -0.35, 24) + turn + s.r.uniform(-0.5, 0.5)
        q = np.stack([x + r * 0.68 * np.cos(t), y + r * 0.68 * np.sin(t)], 1)
        s.stroke(q, r * 0.42, LIT, 0.5 * lit, 1.6)
        if s.r.rand() < 0.4 * lit:
            s.stroke(q[5:17], r * 0.24, SHINE, 0.75, 0.8)
        t = np.linspace(0.2, 2.7, 24) + turn + s.r.uniform(-0.4, 0.4)
        q = np.stack([x + r * 0.95 * np.cos(t), y + r * 0.95 * np.sin(t)], 1)
        s.stroke(q, r * 0.24, "21120e", 0.62, 0.9)

    def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
        """Scalloped cloud filled with the curls painted in the book's own puffs."""
        p = path(fillpoly)
        cs = []
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
        x = 0
        while x < d[-1]:
            r = s.r.uniform(r0, r1)
            c = [np.interp(x, d, ring[:, i]) for i in (0, 1)]
            cs.append((*c, r))
            x += r * 1.35
        for x, y, r in [*cs, *front]:
            c = skia.Path()
            c.addCircle(float(x), float(y), float(r))
            p = skia.Op(p, c, skia.PathOp.kUnion_PathOp)
        im = skia.Image.fromarray(curltex(), colorType=skia.kBGRA_8888_ColorType)
        s.c.save()
        s.c.clipPath(p, skia.ClipOp.kIntersect, True)
        s.c.drawImageRect(
            im,
            skia.Rect.MakeXYWH(40, 140, TX / 2 * 1.25, TY / 2 * 1.25),
            skia.SamplingOptions(skia.CubicResampler.Mitchell()),
        )
        s.c.drawPaint(
            skia.Paint(
                Shader=skia.GradientShader.MakeLinear(
                    [skia.Point(600, top), skia.Point(400, bot)],
                    [
                        skia.Color(150, 100, 60, 70),
                        skia.Color(75, 45, 30, 0),
                        skia.Color(30, 16, 20, 120),
                    ],
                    [0, 0.45, 1],
                )
            )
        )
        s.c.restore()
        s.rim(p, 34, 0.6)
        s.c.save()
        s.c.clipPath(p, skia.ClipOp.kIntersect, True)
        for x, y, r in [*cs, *front]:
            a = np.arctan2(y - 450, x - 450)
            h = 1 - np.clip((y - top) / (bot - top), 0, 1)
            t = np.linspace(a - 1.1, a + 1.1, 20)
            s.stroke(
                np.stack([x + (r - 6) * np.cos(t), y + (r - 6) * np.sin(t)], 1),
                7,
                LIT,
                0.25 + 0.6 * h,
                1.5,
            )
        s.c.restore()
        s.ink(p, 4.6)
        return cs

    def tie(s, m, w):
        """A hair band at the end of a braid."""
        k = skia.Paint(AntiAlias=True, Color=col("f08ca4"))
        r = skia.Rect.MakeXYWH(m[0] - w * 0.4, m[1] - 9, w * 0.8, 17)
        s.c.drawRoundRect(r, 8, 8, k)
        k.setStyle(skia.Paint.kStroke_Style)
        k.setStrokeWidth(3.4)
        k.setColor(col("8a2f4a"))
        s.c.drawRoundRect(r, 8, 8, k)

    def done(s):
        a = s.s.toarray(colorType=skia.kBGRA_8888_ColorType)
        return a.copy()


def fan(c, targets, n, pull=0.82, lift=0.22):
    """Curves from the crown over the round of the head to points along `targets`."""
    T = np.array(targets, float)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(T, axis=0), axis=1))]
    o = []
    t = np.linspace(0, 1, 40)[:, None]
    for k in np.linspace(0, d[-1], n):
        e = A(*[np.interp(k, d, T[:, i]) for i in (0, 1)])
        m = A(c[0] + (e[0] - c[0]) * pull, c[1] + (e[1] - c[1]) * lift)
        o.append((1 - t) ** 2 * A(*c) + 2 * t * (1 - t) * m + t * t * e)
    return o


def between(g, n):
    """Curves blended across a row of guide curves."""
    g = [spline(q, n=20) for q in g]
    L = 60
    g = np.array([q[np.linspace(0, len(q) - 1, L).astype(int)] for q in g])
    o = []
    for k in np.linspace(0, len(g) - 1, n):
        i = min(int(k), len(g) - 2)
        o.append(g[i] * (1 - k + i) + g[i + 1] * (k - i))
    return o


def short():
    s = Sheet()
    c = (452, 284)
    outer = [
        (262, 612, 1),
        (236, 574),
        (222, 520),
        (214, 480, 1),
        (222, 452),
        (214, 410, 1),
        (244, 372),
        (248, 344, 1),
        (290, 322),
        (306, 296, 1),
        (352, 292),
        (382, 262, 1),
        (416, 276),
        (462, 244, 1),
        (492, 272),
        (548, 264, 1),
        (574, 294),
        (616, 308, 1),
        (622, 334),
        (654, 372, 1),
        (648, 410),
        (660, 462),
        (652, 520),
        (640, 562, 1),
    ]
    inner = [
        (630, 522),
        (626, 486, 1),
        (604, 452, 1),
        (606, 478),
        (604, 484, 1),
        (572, 462),
        (548, 424, 1),
        (552, 462),
        (546, 478, 1),
        (500, 460),
        (468, 420, 1),
        (470, 462),
        (462, 484, 1),
        (424, 464),
        (400, 436, 1),
        (398, 470),
        (386, 490, 1),
        (364, 476),
        (352, 462, 1),
        (344, 500),
        (326, 524),
        (318, 560),
        (306, 612, 1),
        (288, 588),
    ]
    p = path(spline(outer + inner, True))
    s.fill(p, 250, 600)
    s.rim(p)
    s.strands(
        p,
        fan(c, [(230, 590), (208, 470), (250, 350)], 22)
        + fan(
            c,
            [(300, 600), (345, 495), (412, 482), (478, 484), (540, 478), (592, 476), (625, 500)],
            46,
            0.6,
            0.3,
        )
        + fan(c, [(645, 560), (664, 460), (630, 330)], 18),
        (0.32, 0.5),
        0.8,
        1.2,
        (0.14, 0.28),
        0.6,
    )
    s.ink(p)
    return None, s.done()


def bob():
    b = Sheet()
    p = path(
        spline(
            [
                (222, 560),
                (214, 690),
                (262, 724),
                (400, 716),
                (560, 716),
                (660, 704),
                (676, 560),
                (450, 420),
            ],
            True,
        )
    )
    b.fill(p, 300, 640)
    b.rim(p, 40)
    b.ink(p)
    s = Sheet()
    c = (462, 272)
    L = [
        (226, 712),
        (204, 650),
        (196, 560),
        (200, 470),
        (224, 392),
        (272, 328),
        (340, 288),
        (410, 268),
        (470, 262),
        (540, 268),
        (606, 300),
        (652, 356),
        (676, 430),
        (686, 520),
        (686, 610),
        (674, 680),
        (650, 706, 1),
    ]
    I = [
        (632, 694),
        (636, 640),
        (640, 570),
        (632, 500),
        (622, 462, 1),
        (580, 470),
        (560, 462, 1),
        (500, 480),
        (470, 470, 1),
        (410, 484),
        (380, 474, 1),
        (334, 494, 1),
        (322, 560),
        (322, 640),
        (318, 700),
        (292, 726, 1),
        (256, 726),
    ]
    p = path(spline(L + I, True))
    s.fill(p, 262, 720)
    s.rim(p)
    s.strands(
        p,
        fan(c, [(330, 494), (400, 482), (480, 480), (560, 470), (622, 464)], 40, 0.55, 0.3)
        + between(
            [
                [c, (330, 310), (238, 430), (212, 560), (222, 706)],
                [c, (360, 330), (280, 440), (262, 560), (262, 722)],
                [c, (385, 350), (312, 470), (300, 590), (308, 716)],
            ],
            30,
        )
        + between(
            [
                [c, (590, 306), (652, 420), (662, 560), (652, 700)],
                [c, (610, 300), (672, 420), (682, 560), (668, 690)],
            ],
            14,
        ),
        (0.3, 0.42),
    )
    s.ink(p)
    return b.done(), s.done()


def longhair():
    b = Sheet()
    p = path(
        spline(
            [
                (214, 480),
                (196, 600),
                (186, 720),
                (170, 830),
                (196, 884),
                (236, 872),
                (262, 912, 1),
                (310, 884),
                (360, 906, 1),
                (420, 870),
                (480, 850, 1),
                (540, 780),
                (600, 740),
                (652, 748, 1),
                (676, 690),
                (684, 560),
                (640, 430),
                (430, 380),
            ],
            True,
        )
    )
    b.fill(p, 300, 760)
    b.rim(p, 46)
    b.strands(
        p,
        between(
            [
                [(300, 500), (230, 640), (206, 780), (200, 880)],
                [(420, 560), (340, 700), (320, 800), (300, 890)],
                [(560, 560), (530, 680), (490, 780), (460, 850)],
                [(660, 480), (676, 600), (668, 700), (650, 745)],
            ],
            36,
        ),
        (0.3, 0.7),
        0.35,
    )
    b.ink(p)
    s = Sheet()
    c = (486, 300)
    L = [
        (484, 392, 1),
        (486, 340),
        (480, 290),
        (488, 272, 1),
        (424, 270),
        (340, 290),
        (274, 332),
        (228, 394),
        (206, 470),
        (198, 560),
        (190, 660),
        (182, 740),
        (188, 800),
        (218, 846, 1),
    ]
    I = [
        (250, 800),
        (270, 730),
        (262, 670),
        (256, 620),
        (262, 590),
        (300, 556),
        (330, 510),
        (364, 464),
        (420, 428),
    ]
    R = [
        (484, 392, 1),
        (486, 340),
        (482, 290),
        (488, 272, 1),
        (552, 274),
        (610, 302),
        (654, 356),
        (676, 430),
        (684, 520),
        (688, 620),
        (690, 700),
        (672, 762, 1),
    ]
    J = [(654, 700), (650, 640), (644, 580), (636, 530), (618, 486), (590, 448), (540, 414)]
    for o, i, g in (
        (
            L,
            I,
            [
                [c, (420, 330), (360, 390), (310, 490), (272, 580), (268, 700)],
                [c, (380, 300), (280, 380), (236, 500), (224, 640), (222, 830)],
                [c, (360, 286), (250, 370), (212, 480), (200, 640), (190, 760)],
            ],
        ),
        (
            R,
            J,
            [
                [c, (560, 370), (620, 450), (640, 540), (656, 690)],
                [c, (590, 320), (660, 420), (676, 560), (676, 740)],
            ],
        ),
    ):
        p = path(spline(o + i, True))
        s.fill(p, 262, 780)
        s.rim(p, 24)
        s.strands(p, between(g, 40 if o is L else 26), (0.16, 0.3))
        s.ink(p)
    return b.done(), s.done()


def braids():
    s = Sheet()
    c = (486, 300)

    def braid(q, w, n):
        q = spline(q, n=30)
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
        at = lambda k: A(*[np.interp(k, d, q[:, i]) for i in (0, 1)])
        h = d[-1] / (n + 1.1)
        k0 = d[-1] - h * 1.05
        e = at(d[-1])
        m = at(k0)  # the loose end
        p = path(
            spline(
                [
                    (m[0] - w * 0.32, m[1]),
                    (m[0] - w * 0.52, m[1] + h * 0.6),
                    (e[0] - 3, e[1] + 16, 1),
                    (m[0] + w * 0.5, m[1] + h * 0.65),
                    (m[0] + w * 0.32, m[1]),
                ],
                True,
            )
        )
        s.fill(p, m[1] - 60, e[1] + 10)
        s.ink(p, 4)
        for i in reversed(range(n)):
            m = at(h * (i + 0.5))
            t = at(h * (i + 1)) - at(h * i)
            t /= np.linalg.norm(t)
            u = A(-t[1], t[0])
            ww = w * (1 - 0.32 * i / n)
            for sg in ((1, -1) if i % 2 else (-1, 1)):
                f = lambda x, y: tuple(m + u * x * sg * ww + t * y * h)
                p = path(
                    spline(
                        [
                            (*f(-0.12, 0.62), 1),
                            f(0.2, 0.5),
                            f(0.5, 0.1),
                            f(0.5, -0.45),
                            f(0.2, -0.72),
                            f(-0.1, -0.35),
                        ],
                        True,
                    )
                )
                s.fill(p, m[1] - h * 1.4, m[1] + h * 1.3)
                s.rim(p, 10, 0.45)
                g = [
                    spline([f(0.4, -0.35), f(0.32, 0.02), f(0.06, 0.36)]),
                    spline([f(0.24, -0.5), f(0.16, -0.1), f(-0.02, 0.22)]),
                ]
                s.stroke(g[0], 5, SHINE, 0.7, 0.6)
                s.stroke(g[1], 2.4, INK, 0.6)
                s.ink(p, 3.8)
        m = at(k0)
        s.tie(m, w)

    braid([(238, 560), (212, 640), (206, 740), (214, 850)], 60, 6)
    braid([(646, 520), (668, 600), (674, 690), (666, 790)], 56, 6)
    L = [
        (484, 396, 1),
        (486, 340),
        (480, 296),
        (488, 282, 1),
        (424, 278),
        (346, 298),
        (282, 336),
        (238, 396),
        (216, 470),
        (212, 540),
        (224, 586),
        (246, 606, 1),
    ]
    I = [(264, 588), (296, 582, 1), (316, 540), (330, 500), (362, 456), (420, 424)]
    R = [
        (484, 396, 1),
        (486, 340),
        (482, 296),
        (488, 282, 1),
        (552, 284),
        (606, 310),
        (648, 360),
        (668, 430),
        (670, 500),
        (656, 560, 1),
    ]
    J = [(636, 556), (628, 510), (606, 462), (560, 424)]
    for o, i, g in (
        (
            L,
            I,
            [
                [(478, 390), (410, 420), (340, 480), (290, 570)],
                [(482, 340), (390, 360), (300, 440), (250, 580)],
                [(484, 290), (370, 300), (260, 380), (226, 570)],
            ],
        ),
        (
            R,
            J,
            [
                [(490, 392), (560, 424), (610, 470), (640, 552)],
                [(488, 340), (570, 350), (632, 430), (652, 540)],
                [(490, 288), (590, 304), (652, 400), (664, 540)],
            ],
        ),
    ):
        p = path(spline(o + i, True))
        s.fill(p, 275, 640)
        s.rim(p, 24)
        s.strands(p, between(g, 34), (0.28, 0.5))
        s.ink(p)
    return None, s.done()


def curls():
    s = Sheet()
    ring = spline(
        [
            (246, 560),
            (222, 500),
            (222, 430),
            (250, 366),
            (302, 316),
            (370, 288),
            (450, 276),
            (530, 284),
            (592, 312),
            (632, 360),
            (650, 424),
            (650, 482),
            (638, 512),
        ]
    )
    body = np.vstack(
        [
            ring,
            spline(
                [
                    (626, 508),
                    (614, 492),
                    (590, 474),
                    (552, 450),
                    (502, 438),
                    (452, 444),
                    (402, 456),
                    (362, 480),
                    (334, 516),
                    (316, 556),
                    (300, 590),
                ]
            ),
        ]
    )
    front = [
        (236, 566, 18),
        (262, 578, 18),
        (290, 574, 17),
        (308, 548, 18),
        (612, 488, 17),
        (334, 506, 20),
        (590, 464, 20),
        (362, 470, 22),
        (552, 440, 22),
        (402, 448, 24),
        (502, 430, 23),
        (452, 436, 25),
    ]
    s.curly(ring, body, 24, 33, 250, 620, front)
    return None, s.done()


def big():
    # On the far side it ends where the cheek is widest. Any lower and it hangs loose beside the jaw.
    s = Sheet()
    ring = spline(
        [
            (262, 712),
            (190, 690),
            (136, 620),
            (112, 520),
            (122, 420),
            (172, 320),
            (260, 246),
            (370, 210),
            (480, 204),
            (590, 220),
            (680, 276),
            (734, 362),
            (750, 456),
            (738, 538),
            (708, 592),
            (664, 616),
        ]
    )
    body = np.vstack(
        [
            ring,
            [
                (636, 606),
                (628, 566),
                (618, 516),
                (596, 474),
                (552, 446),
                (504, 434),
                (454, 440),
                (406, 452),
                (362, 480),
                (332, 520),
                (320, 566),
                (316, 618),
                (320, 690),
            ],
        ]
    )
    front = [
        (318, 668, 20),
        (312, 618, 22),
        (316, 566, 23),
        (642, 604, 17),
        (634, 578, 18),
        (627, 550, 19),
        (616, 510, 21),
        (330, 514, 24),
        (594, 466, 24),
        (362, 470, 26),
        (552, 438, 25),
        (406, 444, 26),
        (502, 426, 26),
        (454, 432, 27),
    ]
    s.curly(ring, body, 32, 44, 200, 720, front)
    return None, s.done()


def puffs():
    a = cv2.imread(ROOT + "/assets/books/dinosaur-who-ate-the-homework/page-05.webp")
    from scipy import ndimage as ni

    m = cv2.imread("out/raw5.png", 0) > 0
    e = ni.binary_erosion(m, iterations=2)
    i = ni.distance_transform_edt(~e, return_distances=False, return_indices=True)
    b = a[tuple(i)]
    al = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 0.9)
    o = np.dstack([b, (al * 255).astype(np.uint8)])[Y0 : Y0 + Hh, :W]
    return None, cv2.resize(o, None, fx=Z, fy=Z, interpolation=cv2.INTER_CUBIC)


def glasses():
    s = Sheet()
    pen = lambda c, w, al=1.0: skia.Paint(
        AntiAlias=True,
        Color=col(c, al),
        Style=skia.Paint.kStroke_Style,
        StrokeWidth=w,
        StrokeCap=skia.Paint.kRound_Cap,
    )
    O = [skia.Rect.MakeLTRB(347, 527, 467, 651), skia.Rect.MakeLTRB(529, 521, 619, 637)]
    arm = [
        path(spline([(349, 580), (322, 582), (296, 592)]), False),
        path(spline([(467, 580), (484, 570), (504, 568), (530, 576)]), False),
        path(spline([(618, 566), (630, 566), (640, 570)]), False),
    ]
    for c, w in (("1c2450", 11), ("3f5fa8", 6.4)):
        for a in arm:
            s.c.drawPath(a, pen(c, w))
        for o in O:
            s.c.drawOval(o, pen(c, w + 1.5))
    for o in O:
        s.c.drawOval(o, skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, 26)))
        i = o.makeInset(1.2, 1.2)
        s.c.drawArc(i, 195, 60, False, pen("a9c1f2", 2.4))
        j = o.makeInset(12, 12)
        s.c.drawArc(j, 205, 38, False, pen("ffffff", 5, 0.6))
    return None, s.done()


STYLES = dict(
    glasses=glasses,
    puffs=puffs,
    curls=curls,
    short=short,
    bob=bob,
    long=longhair,
    big=big,
    braids=braids,
)
COLORS = dict(black="2b2427", dark="4b2d20", light="7d5133", red="b5552b", blonde="e6ba6c")


def tint(im, c, curly=False):
    """The same painting in another hair color; ribbons keep theirs."""
    if c == "dark":
        return im
    L = cv2.cvtColor(im[..., :3].astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    h = COLORS[c]
    lab = lambda h: cv2.cvtColor(
        np.float32([[[int(h[i : i + 2], 16) / 255 for i in (4, 2, 0)]]]), cv2.COLOR_BGR2LAB
    )[0, 0]
    B, T, K = lab(BASE), lab(h), lab(INK)
    l = L[..., 0]
    if curly and c in ("blonde", "light", "red"):
        l = B[0] + (l - B[0]) * np.where(
            l > B[0], 0.55, 0.62 if c == "blonde" else 0.8
        )  # light curls stay soft
    if curly and c == "black":
        l = B[0] + (l - B[0]) * np.where(l > B[0], 1.45, 1)
    ink = {"black": 10, "light": 14, "red": 17, "blonde": 27}[c]
    top = {"black": 52, "light": 74, "red": 76, "blonde": 93}[c]
    l2 = np.interp(l, [0, K[0], B[0], 56, 100], [0, ink, T[0], top, 100])
    f = np.interp(l2, [0, ink, T[0], 100], [0.3, 0.55, 1, 0.75])
    warm = np.clip((T[0] - l2) / 40, 0, 1) * (9 if c == "blonde" else 0)
    N = np.dstack([l2, T[1] * f + warm, T[2] * f]).astype(np.float32)
    pink = np.clip((L[..., 1] - 23) / 8, 0, 1)[..., None]
    o = cv2.cvtColor((N * (1 - pink) + L * pink).astype(np.float32), cv2.COLOR_LAB2BGR)
    return np.dstack([(o * 255).clip(0, 255).astype(np.uint8), im[..., 3]])


if __name__ == "__main__":
    for k in sys.argv[1:] or STYLES:
        b, f = STYLES[k]()
        for n, i in (("back", b), ("front", f)):
            if i is not None:
                cv2.imwrite(f"out/hair-{k}-{n}.png", i)
