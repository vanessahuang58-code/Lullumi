"""Hair sewn from printed cotton, for a book made like a quilt. The dinosaur book's hairstyles say where
it goes; toon.py uses this when a book has `CLOTH`, the size of one printed flower on its head. Curls are
yo-yos: rounds of cloth, gathered in the middle."""

import cv2
import numpy as np
import skia
from scipy import ndimage as ni
import clay
from clay import noise
from yarn import even

BAND = ["5a1f2a", "7c2f3c", "a34a58", "c66d78", "e3a0a5", "fbeee0"]


def sheet(me, side, z):
    """A hair.Sheet that sews, for a toon.Hair."""
    F = me.B.CLOTH

    class Sheet(clay.sheet(me, side, z)):
        def weave(s, sh):
            """Threads across and down."""
            r = np.random.RandomState(s.seed())
            a, b = (r.randn(*sh).astype(np.float32) for _ in range(2))
            a = cv2.GaussianBlur(a, (0, 0), sigmaX=5 * z, sigmaY=0.45 * z)
            b = cv2.GaussianBlur(b, (0, 0), sigmaX=0.45 * z, sigmaY=5 * z)
            return a / a.std() * 0.022 + b / b.std() * 0.022 + noise(sh, 30 * z, s.n) * 0.014

        def shape(s, p):
            a, x0, y0 = s.mask(p)
            return a, x0, y0, cv2.distanceTransform(np.uint8(a > 0.5), cv2.DIST_L2, 5) / z

        def line(s, m, q, w, dash=None):
            """A line on a mask, or a row of stitches."""
            pts = lambda q: [np.int32(np.round(q * 16))]
            w = max(1, round(w * z))
            if dash is None:
                cv2.polylines(m, pts(q), False, 1.0, w, cv2.LINE_AA, 4)
                return
            q = even(q, z)
            on, off = dash
            for i in range(0, len(q) - on, on + off):
                cv2.polylines(m, pts(q[i : i + on]), False, 1.0, w, cv2.LINE_AA, 4)

        def solid(s, p, ramp=clay.RAMP, r=9, curves=(), shade=0.3, gloss=0.3):
            """One piece of cloth with a brown outline and a row of stitches inside it."""
            a, x0, y0, d = s.shape(p)
            sh = a.shape
            small = d.max() < F * 1.3
            y = np.linspace(0, 1, sh[0])[:, None]
            t = 0.60 - 0.13 * y - 0.16 * np.exp(-((d / 7) ** 1.5)) + s.weave(sh)
            print_ = np.zeros(sh, np.float32)
            if not small:
                s.flowers(print_, d)
            # folds between the locks, soft on one side
            fold = np.zeros(sh, np.float32)
            spots = []
            for q in curves:
                q = (even(q, 3) - [x0, y0]) * z
                if len(q) < 12:
                    continue
                o = q[np.linspace(len(q) // 3, len(q) - 1, 7).astype(int)]
                if spots and min(np.linalg.norm(o - e, axis=1).mean() for e in spots) < F * 1.1 * z:
                    continue
                spots.append(o)
                n = int(s.r.uniform(0.3, 0.55) * len(q))
                i = int(s.r.uniform(0.15, 0.95) * (len(q) - n))
                s.line(fold, q[i : i + n], 1.1)
            t -= cv2.GaussianBlur(fold, (0, 0), 3.4 * z) * 0.5
            t = t * (1 - print_) + (0.97 - 0.12 * y) * print_
            stitch = np.zeros(sh, np.float32)
            inside = np.uint8(d > (3.2 if small else 5.0))
            for q in cv2.findContours(inside, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)[0]:
                if len(q) > 40 * z:
                    q = cv2.blur(q[:, 0].astype(np.float32), (1, 9))
                    s.line(stitch, q, 1.3, (5, 4) if small else (7, 5))
            t = t * (1 - stitch) + 0.95 * stitch
            t = np.where(fold > 0, t * (1 - fold * 0.85) + 0.08 * fold * 0.85, t)
            s.finish(t, a, d, x0, y0, ramp, shade)

        def finish(s, t, a, d, x0, y0, ramp, shade, w=2.3):
            rim = np.clip(w + 0.5 - d, 0, 1)
            t = t * (1 - rim) + 0.04 * rim
            c = np.array([[int(q[i : i + 2], 16) for i in (4, 2, 0)] for q in ramp], float)
            s.lay(np.dstack([np.interp(t, clay.AT, c[:, i]) for i in range(3)]), a, x0, y0, shade)

        def flowers(s, m, d):
            """A scattered print of little five-petaled flowers and buds."""
            sh, gap = m.shape, F * 1.25 * z
            done = []
            for _ in range(int(9 * sh[0] * sh[1] / gap**2)):
                u, v = s.r.uniform(0, sh[1]), s.r.uniform(0, sh[0])
                if d[int(v), int(u)] < 2 or any(
                    (u - i) ** 2 + (v - j) ** 2 < gap**2 for i, j in done
                ):
                    continue
                done.append((u, v))
                bud = s.r.rand() < 0.35
                n, g = (2 if bud else 5), s.r.uniform(0, 6.3)
                r = F * z * (0.24 if bud else s.r.uniform(0.27, 0.34))
                for i in range(n):
                    e = g + i * 2 * np.pi / 5
                    x, y = u + r * 1.05 * np.cos(e), v + r * 1.05 * np.sin(e)
                    center = tuple(int(c) for c in (x * 16, y * 16))
                    axes = int(r * 0.78 * 16), int(r * 0.44 * 16)
                    cv2.ellipse(m, center, axes, np.degrees(e), 0, 360, 0.8, -1, cv2.LINE_AA, 4)

        def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
            """A heap of yo-yos."""
            ring = me.warp(me.aside(ring))
            p = clay.path(me.warp(me.aside(fillpoly)))
            d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
            cs, x = [], 0
            while x < d[-1]:
                r = s.r.uniform(r0, r1) * me.k
                cs.append((*[np.interp(x, d, ring[:, i]) for i in (0, 1)], r))
                x += r * 1.35
            for x, y, r in [*cs, *[(*me.one(me.aside([q[:2]])[0]), q[2] * me.k) for q in front]]:
                c = skia.Path()
                c.addCircle(float(x), float(y), float(r) * 0.85)
                p = skia.Op(p, c, skia.PathOp.kUnion_PathOp)
            R = me.B.YOYO * me.k
            _, x0, y0, deep = s.shape(p)
            free, spots = deep > R * 0.7, []
            wobble = noise(deep.shape, 40, 5) * R * 0.5
            while free.any() and len(spots) < 600:
                v, u = np.unravel_index(np.where(free, 999 - deep + wobble, 0).argmax(), free.shape)
                spots.append((u / z + x0, v / z + y0, R * s.r.uniform(0.88, 1.16)))
                hole = np.uint8(free)
                cv2.circle(hole, (int(u), int(v)), int(R * z * 1.18), 0, -1)
                free = hole > 0
            under = skia.Path()
            for x, y, r in spots:
                under.addCircle(float(x), float(y), float(r * 0.9))
            a, i, j, d = s.shape(under)
            n = int(R * z)
            full = ni.binary_closing(np.pad(a > 0.5, n), iterations=n)[n:-n, n:-n]
            a = np.maximum(a, clay.soft(full, z * 0.5))
            d = cv2.distanceTransform(np.uint8(full), cv2.DIST_L2, 5) / z
            s.finish(np.full(a.shape, 0.12), a, d, i, j, clay.RAMP, 0.3)
            for x, y, r in spots[::-1]:
                s.yoyo(x, y, r)
            return cs

        def yoyo(s, x, y, r):
            """A round of cloth drawn together over its middle."""
            n = s.r.randint(9, 12)
            g = np.linspace(0, 2 * np.pi, 90)
            turn = s.r.uniform(0, 6.3)
            edge = r * (1 + 0.035 * np.cos(n * g + turn))
            q = np.stack([x + edge * np.cos(g), y + edge * np.sin(g)], 1)
            a, x0, y0, d = s.shape(clay.path(q))
            v, u = np.mgrid[: a.shape[0], : a.shape[1]].astype(np.float32) / z
            u, v = u + x0 - x, v + y0 - y
            e, w = np.hypot(u, v) / r, np.arctan2(v, u)
            t = 0.60 - 0.16 * v / r - 0.08 * u / r - 0.3 * np.clip(e - 0.6, 0, 1) + s.weave(a.shape)
            # pleats that run to the middle
            pleat = np.cos(n * w + turn + 1.2 * np.sin(e * 3)) * np.clip(1.15 - e, 0, 1)
            t += 0.24 * pleat * np.clip(e * 4, 0, 1) + s.r.uniform(-0.06, 0.06)
            hole = np.clip((0.2 - e) * r * 1.2, 0, 1)
            t = t * (1 - hole) + 0.1 * hole
            t += 0.25 * np.exp(-(((e - 0.27) / 0.06) ** 2)) * (np.cos(n * w + turn) > -0.2)
            s.finish(t, a, d, x0, y0, clay.RAMP, 0.45, 1.5)

        def band(s, x, y, turn, w, h):
            """A strip of rose cloth around the hair."""
            p = skia.Path()
            p.addRoundRect(skia.Rect.MakeLTRB(-w, -h, w, h), h * 0.6, h * 0.6)
            m = skia.Matrix()
            m.setRotate(turn)
            m.postTranslate(float(x), float(y))
            p.transform(m)
            s.solid(p, BAND, h, shade=0.4)

    return Sheet
