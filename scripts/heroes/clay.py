"""Hair of modeling clay, for books that look like a clay movie. The dinosaur book's hairstyles say
where it goes; toon.py uses this when a book has `CLAY`, the width of one lock on its head. Each piece
is a height map, lit from the upper left like the figures in the book."""

import cv2
import numpy as np
import skia
from scipy import ndimage as ni
from scipy.spatial import cKDTree
import hair
from hair import path
from yarn import even

# from deep creases to where the light falls
RAMP = ["2a1713", "33201b", "46302a", "60463d", "81655a", "ad9385"]
AT = np.array([0, 0.2, 0.42, 0.62, 0.82, 1.0])
BAND = ["7a1f28", "a8323a", "d04c50", "e8646a", "f58488", "ff9c9c"]
FRAME = ["101a3c", "1c2c5e", "2c4684", "3f60a8", "6a8ad0", "c4d6fb"]
SUN = np.array([-0.38, -0.66, 0.65])
SUN /= np.linalg.norm(SUN)


def noise(sh, size, seed):
    """Soft bumps about `size` across."""
    k = 1 if size < 12 else size // 8
    n = np.random.RandomState(seed).randn(sh[0] // k + 2, sh[1] // k + 2).astype(np.float32)
    n = cv2.GaussianBlur(n, (0, 0), size / k / 2)
    n = cv2.resize(n / n.std(), None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    return n[: sh[0], : sh[1]]


def lit(h, ramp, seed, gloss=0.3):
    """A height map as clay in daylight."""
    h = h + noise(h.shape, 26, seed) * 1.0 + noise(h.shape, 10, seed + 1) * 0.3
    h = cv2.GaussianBlur(h.astype(np.float32), (0, 0), 1.1)
    gy, gx = np.gradient(h)
    n = np.dstack([-gx, -gy, np.ones_like(h)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    t = 0.12 + 0.62 * np.clip(n @ SUN, 0, 1)
    # creases stay dark
    for s, k in ((4, 0.055), (11, 0.02)):
        t -= np.clip(cv2.GaussianBlur(h, (0, 0), s) - h, 0, 6) * k
    half = SUN + [0, 0, 1]
    t += gloss * np.clip(n @ (half / np.linalg.norm(half)), 0, 1) ** 28
    t += noise(h.shape, 2, seed + 2) * 0.008
    c = np.array([[int(q[i : i + 2], 16) for i in (4, 2, 0)] for q in ramp], float)
    return np.dstack([np.interp(t, AT, c[:, i]) for i in range(3)])


def round_(d, r):
    """The height of an edge that is rounded over r, d inside it."""
    return r * np.sqrt(1 - (1 - np.clip(d / r, 0, 1)) ** 2)


def sheet(me, side, z):
    """A hair.Sheet that models in clay, for a toon.Hair."""
    W = getattr(me.B, "CLAY", 20)

    class Sheet(hair.Sheet):
        def __init__(s):
            s.s = skia.Surface(side * z, side * z)
            s.c = s.s.getCanvas()
            s.c.clear(0)
            s.c.scale(z, z)
            s.c.translate(0, me.B.DOWN)
            s.r = np.random.RandomState(4)
            s.p, s.curves, s.lump, s.n = None, [], False, 0

        # --- pieces
        def mask(s, p):
            """A shape at full size: how much of each pixel it covers, and where that box is."""
            x0, y0, x1, y1 = p.getBounds()
            x0, y0 = int(x0) - 14, int(y0) - 14
            w, h = int((x1 - x0 + 18) * z), int((y1 - y0 + 18) * z)
            sf = skia.Surface(w, h)
            c = sf.getCanvas()
            c.scale(z, z)
            c.translate(-x0, -y0)
            c.drawPath(p, skia.Paint(AntiAlias=True))
            a = sf.toarray(colorType=skia.kBGRA_8888_ColorType)[..., 3]
            return a.astype(np.float32) / 255, x0, y0

        def lay(s, bgr, a, x0, y0, shade=0.3):
            """A piece set down, with a soft shadow under it."""
            g = np.roll(cv2.GaussianBlur(a, (0, 0), 3.2 * z), (3 * z, z), (0, 1)) * shade
            k = 1 - (1 - a) * (1 - g)
            q = bgr * a[..., None] + np.float32([12, 12, 22]) * (g * (1 - a))[..., None]
            q = np.dstack([q / np.maximum(k, 1e-4)[..., None], k * 255]).clip(0, 255)
            im = skia.Image.fromarray(
                q.astype(np.uint8).copy(), skia.kBGRA_8888_ColorType, skia.kUnpremul_AlphaType
            )
            box = skia.Rect.MakeXYWH(x0, y0, a.shape[1] / z, a.shape[0] / z)
            s.c.drawImageRect(im, box, skia.SamplingOptions(skia.FilterMode.kLinear))

        def seed(s):
            s.n += 7
            return 40 + s.n

        def solid(s, p, ramp=RAMP, r=9, curves=(), shade=0.3, gloss=0.3):
            """One lump of clay, with locks pressed into it."""
            a, x0, y0 = s.mask(p)
            d = cv2.distanceTransform(np.uint8(a > 0.5), cv2.DIST_L2, 5)
            r = min(r * z, max(d.max() * 0.95, 2))
            h = round_(d, r) + 0.25 * round_(d, max(d.max(), 3))
            if len(curves):
                h += s.locks(a.shape, curves, x0, y0) * np.clip(d / (5 * z), 0.25, 1)
            s.lay(lit(h, ramp, s.seed(), gloss), a, x0, y0, shade)

        def locks(s, sh, curves, x0, y0):
            """Overlapping flat locks along the curves, and a few cuts of the tool."""
            h = np.zeros(sh, np.float32)
            w = W * z * me.k
            spots = []
            for q in curves:
                q = (even(q, 3) - [x0, y0]) * z
                if len(q) < 6:
                    continue
                o = q[np.linspace(len(q) // 3, len(q) - 1, 7).astype(int)]
                if spots and min(np.linalg.norm(o - e, axis=1).mean() for e, _ in spots) < w * 0.62:
                    continue
                spots.append((o, q))
            for _, q in [spots[i] for i in s.r.permutation(len(spots))]:
                t = np.linspace(0, 1, len(q))
                # each lock swells and thins on its way, and wanders a little
                a = s.r.uniform(0, 6)
                n = np.gradient(q, axis=0)
                n = np.stack([-n[:, 1], n[:, 0]], 1) / (np.linalg.norm(n, axis=1)[:, None] + 1e-6)
                q = q + n * (np.sin(t * 7 + a) * w * 0.13)[:, None]
                wide = w * (0.34 + 0.5 * np.sin(np.pi * np.clip(t * 0.85 + 0.12, 0, 1)) ** 0.7)
                wide *= 1 + 0.14 * np.sin(t * 11 + a * 3)
                lo = np.maximum((q - w * 1.2).min(0), 0).astype(int)
                hi = np.minimum((q + w * 1.2).max(0) + 1, sh[::-1]).astype(int)
                if (hi - lo < 2).any():
                    continue
                v, u = np.mgrid[lo[1] : hi[1], lo[0] : hi[0]]
                e, i = cKDTree(q).query(np.stack([u.ravel(), v.ravel()], 1))
                across = ((np.stack([u.ravel(), v.ravel()], 1) - q[i]) * n[i]).sum(1) / wide[i]
                e = e / wide[i]
                # flat on one side, steep on the other, like a slab pushed over the next
                k = np.sqrt(np.clip(1 - e**2, 0, 1)) * (1 + 0.35 * across) * w * 0.32
                k = np.where(e < 1, k + s.r.uniform(0.0, 0.14) * w, 0).reshape(u.shape)
                b = h[lo[1] : hi[1], lo[0] : hi[0]]
                np.maximum(b, k, out=b)
            for _, q in spots:
                if s.r.rand() < 0.75:
                    i = int(s.r.uniform(0.1, 0.75) * len(q))
                    k = q[i : i + int(s.r.uniform(7, 16))] + s.r.uniform(-0.5, 0.5, 2) * w
                    cut = np.zeros(sh, np.float32)
                    for j in range(len(k) - 1):
                        f = 1 - abs(2 * j / len(k) - 0.7)
                        a, b = [tuple(int(c * 16) for c in g) for g in k[j : j + 2]]
                        cv2.line(cut, a, b, 1.0, max(1, int(2.2 * z * f)), cv2.LINE_AA, 4)
                    h -= cv2.GaussianBlur(cut, (0, 0), 0.6 * z) * w * 0.17
            return h

        # --- what the hairstyles ask for
        def fill(s, p, top, bot, deep=1.0):
            s.p, s.curves, s.lump = p, [], False

        def rim(s, p, w=26, a=0.55):
            # only the pieces of a braid have a narrow rim
            s.lump = w < 20

        def strands(s, clip, curves, *a, **k):
            for q in curves:
                q = even(me.warp(np.asarray(q, float)), 3)
                ok = np.array([clip.contains(float(x), float(y)) for x, y in q])
                if ok.sum() > 8:
                    i = np.where(ok)[0]
                    s.curves.append(q[i[0] : i[-1] + 1])

        def stroke(s, *a, **k):
            pass

        def ink(s, p, w=4.4):
            if s.lump or w < 4.2:
                s.solid(p, r=9 * me.k, shade=0.45)
                return
            curves = s.curves
            if not curves:
                # hair behind the head hangs straight down
                x0, y0, x1, y1 = p.getBounds()
                for x in np.arange(x0 + W * 0.3, x1, W * 0.55 * me.k):
                    ys = [y for y in np.arange(y0, y1, 2) if p.contains(float(x), float(y))]
                    if len(ys) > 8:
                        v = s.r.uniform(-0.3, 0.3, 3) * W
                        y = np.linspace(ys[0], ys[-1], 12)
                        curves.append(np.stack([x + np.interp(y, y[[0, 6, -1]], v), y], 1))
            s.solid(p, r=9 * me.k, curves=curves)

        def tie(s, m, w):
            x, y = me.one(m)
            me.band(s, x, y, 0, w * 0.42 * me.k, 8 * me.k)

        def band(s, x, y, turn, w, h):
            """A roll of clay around the hair."""
            p = skia.Path()
            p.addRoundRect(skia.Rect.MakeLTRB(-w, -h, w, h), h, h)
            m = skia.Matrix()
            m.setRotate(turn)
            m.postTranslate(float(x), float(y))
            p.transform(m)
            s.solid(p, BAND, h, shade=0.4, gloss=0.35)

        def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
            """A heap of little clay balls, like a blackberry."""
            ring = me.warp(me.aside(ring))
            p = path(me.warp(me.aside(fillpoly)))
            d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
            cs, x = [], 0
            while x < d[-1]:
                r = s.r.uniform(r0, r1) * me.k
                cs.append((*[np.interp(x, d, ring[:, i]) for i in (0, 1)], r))
                x += r * 1.35
            lumps = [*cs, *[(*me.one(me.aside([q[:2]])[0]), q[2] * me.k) for q in front]]
            big = p
            for x, y, r in lumps:
                c = skia.Path()
                c.addCircle(float(x), float(y), float(r) * 0.8)
                big = skia.Op(big, c, skia.PathOp.kUnion_PathOp)
            R = me.B.BALL * me.k
            a, x0, y0 = s.mask(big)
            deep = cv2.distanceTransform(np.uint8(a > 0.5), cv2.DIST_L2, 5) / z
            sh = a.shape
            # balls as close as they go, first along the edge, then inside
            free = deep > R * 0.62
            spots = []
            far = np.where(free, deep, 0)
            for _ in range(900):
                edge = np.where(free, 1000 - far + noise(sh, 40, 5) * 2 * R, 0)
                if not free.any():
                    break
                v, u = np.unravel_index(edge.argmax(), sh)
                r = R * s.r.uniform(0.82, 1.18)
                spots.append((u, v, r * z))
                cv2_free = free.astype(np.uint8)
                cv2.circle(cv2_free, (int(u), int(v)), int(r * z * 1.3), 0, -1)
                free = cv2_free > 0
            h = np.full(sh, -9.0 * z, np.float32)
            dome = lambda d: 2.2 * R * np.sqrt(1 - (1 - np.clip(d / (3 * R), 0, 1)) ** 2) * z
            out = np.zeros(sh, np.uint8)
            for u, v, r in spots:
                n = int(r * 1.3) + 2
                j0, j1, i0, i1 = max(v - n, 0), min(v + n, sh[0]), max(u - n, 0), min(u + n, sh[1])
                y, x = np.mgrid[j0:j1, i0:i1].astype(np.float32)
                g, sq = s.r.uniform(0, 3.14), s.r.uniform(0.9, 1.12)
                dx, dy = x - u, y - v
                dx, dy = dx * np.cos(g) + dy * np.sin(g), dy * np.cos(g) - dx * np.sin(g)
                e = np.sqrt((dx * sq) ** 2 + (dy / sq) ** 2) / r
                k = np.where(e < 1, np.sqrt(np.clip(1 - e**2.2, 0, 1)) * r * 0.8, -99)
                k += dome(deep[v, u]) * 0.5 + s.r.uniform(-0.12, 0.12) * r
                b = h[j0:j1, i0:i1]
                np.maximum(b, k, out=b)
                cv2.circle(out, (int(u), int(v)), int(r * 0.97), 1, -1)
            inner = deep > R * 0.62
            m = soft(np.maximum(out, np.uint8(inner)), 0.8 * z * 0.5)
            s.lay(lit(np.maximum(h, -2 * z), RAMP, s.seed()), m, x0, y0)
            return cs

    return Sheet


def soft(m, s):
    return cv2.GaussianBlur(np.float32(m), (0, 0), s)


def glasses(s, lens, arms, wide):
    """Frames rolled from blue clay."""
    pen = skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=wide * 1.9)
    pen.setStrokeCap(skia.Paint.kRound_Cap)
    glass = skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, 24))
    for x, y, rx, ry in lens:
        s.c.drawOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry), glass)
    whole = skia.Path()
    for q in arms:
        p, o = path(hair.spline(q), False), skia.Path()
        pen.getFillPath(p, o)
        whole = skia.Op(whole, o, skia.PathOp.kUnion_PathOp)
    for x, y, rx, ry in lens:
        p, o = skia.Path(), skia.Path()
        p.addOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry))
        pen.getFillPath(p, o)
        whole = skia.Op(whole, o, skia.PathOp.kUnion_PathOp)
    s.solid(whole, FRAME, wide, shade=0.35)
    return s.done()
