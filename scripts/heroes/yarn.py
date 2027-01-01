"""Hair of thick woolen yarn, for books whose people are soft dolls. The dinosaur book's hairstyles
say where it goes; toon.py uses this when a book has `YARN`, the width of one thread on its head."""

import cv2
import numpy as np
import skia
import hair
from hair import col, spline

DEEP, DIM, BODY, LIGHT, GLOW = "1d110d", "3a2118", "4e2e20", "6a422d", "855840"


def track(q):
    p = skia.Path()
    p.addPoly([skia.Point(float(x), float(y)) for x, y in q], False)
    return p


def even(q, step):
    """The same line in even steps."""
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    k = np.linspace(0, d[-1], max(3, int(d[-1] / step) + 1))
    return np.stack([np.interp(k, d, q[:, i]) for i in (0, 1)], 1)


def sheet(me, side, z):
    """A hair.Sheet that draws with yarn, for a toon.Hair."""
    W = me.B.YARN
    top, chin = me.one((450, 270))[1], me.one((450, 714))[1]
    me.mid, me.tall = top * 0.65 + chin * 0.35, (chin - top) * 0.5

    class Sheet(hair.Sheet):
        def __init__(s):
            s.s = skia.Surface(side * z, side * z)
            s.c = s.s.getCanvas()
            s.c.clear(0)
            s.c.scale(z, z)
            s.c.translate(0, me.B.DOWN)
            s.r = np.random.RandomState(4)
            s.p = None
            s.bare = True

        def pen(s, c, w, a=1.0, blur=0):
            k = skia.Paint(AntiAlias=True, Color=col(c, a), Style=skia.Paint.kStroke_Style)
            k.setStrokeWidth(w)
            k.setStrokeCap(skia.Paint.kRound_Cap)
            k.setStrokeJoin(skia.Paint.kRound_Join)
            if blur:
                k.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
            return k

        def cord(s, q, w=W, lit=0.0):
            """One thread: round, twisted, a little fuzzy, lighter toward the top of the head."""
            q = even(np.asarray(q, float), w * 0.16)
            t = track(q)
            s.c.save()
            s.c.translate(0, w * 0.16)
            s.c.drawPath(t, s.pen(DEEP, w * 1.12, 0.5, w * 0.16))
            s.c.restore()
            s.c.drawPath(t, s.pen(DIM, w))
            s.c.drawPath(track(q + [-w * 0.04, -w * 0.08]), s.pen(BODY, w * 0.72, 1, w * 0.1))
            d = np.gradient(q, axis=0)
            d /= np.linalg.norm(d, axis=1)[:, None] + 1e-6
            n = np.stack([-d[:, 1], d[:, 0]], 1)
            up = np.where(n[:, 1:] > 0, -n, n)
            y = q[:, 1]
            high = np.clip((me.mid - y) / me.tall, -1, 1) * 0.35 + lit
            for i in range(0, len(q) - 1, 6):
                k = q[i : i + 8] + up[i : i + 8] * w * 0.16
                s.c.drawPath(
                    track(k), s.pen(LIGHT, w * 0.34, np.clip(0.32 + high[i], 0.05, 0.9), w * 0.12)
                )
            # the twist: slanted plies, a soft furrow and a light back each
            for i in range(1, len(q) - 2, 4):
                m = q[i]
                a, b = m - n[i] * w * 0.4 - d[i] * w * 0.3, m + n[i] * w * 0.4 + d[i] * w * 0.3
                k = spline([a, m + d[i] * w * 0.05, b], n=5)
                s.c.drawPath(track(k), s.pen(DEEP, w * 0.1, 0.27, w * 0.05))
                k = k + d[i] * w * 0.3
                g = np.clip(0.2 + high[i] * 0.6, 0.03, 0.6)
                s.c.drawPath(track(k[2:-2]), s.pen(GLOW, w * 0.14, g, w * 0.07))
            # fibers along the thread and off its edge
            for i in range(0, len(q) - 4):
                if s.r.rand() < 0.55:
                    v = s.r.uniform(-0.4, 0.4) * w
                    k = q[i : i + 4] + n[i] * v
                    c = GLOW if s.r.rand() < 0.5 + high[i] else DEEP
                    s.c.drawPath(track(k), s.pen(c, w * 0.035, 0.35))
                if s.r.rand() < 0.4:
                    g = s.r.choice([-1, 1])
                    a = q[i] + n[i] * g * w * 0.42
                    e = (
                        a
                        + n[i] * g * w * s.r.uniform(0.08, 0.24)
                        + d[i] * w * s.r.uniform(-0.5, 0.5)
                    )
                    s.c.drawPath(track([a, e]), s.pen(LIGHT, w * 0.03, 0.5))

        def fill(s, p, top, bot, deep=1.0):
            s.p = p
            s.bare = True

        def lay(s, p, cords, w=W):
            """Threads and, between them, the dark under them."""
            s.c.save()
            s.c.clipPath(p, skia.ClipOp.kIntersect, True)
            for q in cords:
                s.c.drawPath(track(q), s.pen("26150f", w * 1.9))
            s.c.restore()
            for q in cords:
                s.cord(q, w, s.r.uniform(-0.14, 0.14))

        def rim(s, p, w=26, a=0.55):
            pass

        def ink(s, p, w=4.4):
            if s.bare and w >= 4:
                s.hang(p, W if w > 4 else W * 0.55)

        def hang(s, p, w):
            """Hair behind the head: threads straight down to where its shape ends."""
            x0, y0, x1, y1 = p.getBounds()
            cords = []
            for x in s.r.permutation(np.arange(x0 + w * 0.5, x1 - w * 0.2, w * 0.7)):
                ys = [y for y in np.arange(y0, y1, 2) if p.contains(float(x), float(y))]
                if len(ys) > 4:
                    e = ys[-1] - w * s.r.uniform(-0.1, 0.8)
                    v = s.r.uniform(-0.3, 0.3) * w
                    mid = (x + v, (ys[0] + e) / 2)
                    cords.append(spline([(x, ys[0] + w * 0.4), mid, (x + v / 2, e)]))
            s.lay(p, cords, w)

        def inside(s, clip, q):
            """The longest part of a line that stays in a shape."""
            ok = [clip.contains(float(x), float(y)) for x, y in q]
            best, at = (0, 0), None
            for i, g in enumerate([*ok, False]):
                if g and at is None:
                    at = i
                if not g and at is not None:
                    best = max(best, (i - at, at))
                    at = None
            return q[best[1] : best[1] + best[0]]

        def strands(s, clip, curves, *a, **k):
            s.bare = False
            main, spots = [], []
            for q in curves:
                q = even(me.warp(np.asarray(q, float)), 4)
                q = s.inside(clip, q)
                if len(q) < W / 2:
                    continue
                q = q[: len(q) - int(W * s.r.uniform(0.0, 0.2))]
                o = q[np.linspace(len(q) // 3, len(q) - 1, 7).astype(int)]
                if spots and min(np.linalg.norm(o - e, axis=1).mean() for e in spots) < W * 0.72:
                    continue
                spots.append(o)
                main.append(q)
            # bare spots get a thread that runs like the nearest one
            x0, y0, x1, y1 = [int(v) for v in clip.getBounds()]
            sh = y1 - y0 + 3, x1 - x0 + 3
            free = np.zeros(sh, np.uint8)
            for v in range(sh[0]):
                for u in range(sh[1]):
                    free[v, u] = clip.contains(float(u + x0), float(v + y0))
            cover = lambda q: cv2.polylines(
                free, [np.int32(np.round(q - [x0, y0]))], False, 0, int(W * 0.95)
            )
            for q in main:
                cover(q)
            under = []
            for _ in range(60):
                far = cv2.distanceTransform(np.pad(free, 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
                v, u = np.unravel_index(far.argmax(), far.shape)
                if far[v, u] < W * 0.2 or not main:
                    break
                m = np.array([u + x0, v + y0], float)
                all_ = [*main, *under]
                q = min(all_, key=lambda q: np.linalg.norm(q - m, axis=1).min())
                q = q + m - q[np.linalg.norm(q - m, axis=1).argmin()]
                q = s.inside(clip, q)
                cv2.circle(free, (int(u), int(v)), int(W * 0.5), 0, -1)
                if len(q) > W / 2:
                    under.append(q)
                    cover(q)
            s.lay(clip, under[::-1] + main)

        def stroke(s, q, w, c, a, blur=0, peak=0.5):
            """In a braid: threads along each fold."""
            s.bare = False
            if c != hair.SHINE or s.p is None:
                return
            q = me.warp(np.asarray(q, float))
            t = q[-1] - q[0]
            n = np.array([-t[1], t[0]]) / (np.linalg.norm(t) + 1e-6)
            t /= np.linalg.norm(t) + 1e-6
            s.c.save()
            s.c.clipPath(s.p, skia.ClipOp.kIntersect, True)
            w = W * 0.72
            for i in (-2, 2, -1, 1, 0):
                k = np.vstack([q[0] - t * w * 2, q, q[-1] + t * w * 2]) + n * i * w * 0.8
                s.cord(k, w)
            s.c.restore()

        def tie(s, m, w):
            x, y = me.one(m)
            me.band(s, x, y, 0, w * 0.42 * me.k, 9 * me.k)

        def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
            """A cloud of little loops."""
            s.bare = False
            ring = me.warp(me.aside(ring))
            p = hair.path(me.aside(fillpoly))
            d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
            cs, x = [], 0
            while x < d[-1]:
                r = s.r.uniform(r0, r1) * me.k
                cs.append((*[np.interp(x, d, ring[:, i]) for i in (0, 1)], r))
                x += r * 1.35
            for x, y, r in [*cs, *[(*me.one(me.aside([q[:2]])[0]), q[2] * me.k) for q in front]]:
                c = skia.Path()
                c.addCircle(float(x), float(y), float(r) * 0.9)
                p = skia.Op(p, c, skia.PathOp.kUnion_PathOp)
            s.c.drawPath(p, skia.Paint(AntiAlias=True, Color=col("26150f")))
            x0, y0, x1, y1 = p.getBounds()
            w = W * 0.72
            spots = []
            for y in np.arange(y0, y1, w * 0.95):
                for x in np.arange(x0, x1, w * 1.05):
                    u, v = x + s.r.uniform(-0.5, 0.5) * w, y + s.r.uniform(-0.5, 0.5) * w
                    if p.contains(float(u), float(v)):
                        spots.append((u, v))
            for i in s.r.permutation(len(spots)):
                u, v = spots[i]
                r, a = w * s.r.uniform(0.75, 1.15), s.r.uniform(0, 6.3)
                t = np.linspace(a, a + s.r.uniform(3.4, 5.2), 26)
                k = np.linspace(1, 0.62, 26)
                high = 1 - np.clip((v - y0) / (y1 - y0), 0, 1)
                q = np.stack([u + r * k * np.cos(t), v + r * k * np.sin(t)], 1)
                s.cord(q, w, 0.15 * high - 0.05)
            return cs

    return Sheet
