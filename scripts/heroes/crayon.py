"""Hair scribbled in wax crayon. The dinosaur book's hairstyles say where it goes; toon.py uses this when a
book has `CRAYON`, how wide one crayon stroke is on its head. Curls are loops that never lift the crayon.
"""

import cv2
import numpy as np
import skia
import hair
from hair import col, path


def wobble(r, n, size, step=14):
    """An unsteady hand: a slow drift for n points of a line."""
    m = max(4, n // step)
    x = np.linspace(0, 1, m)
    return np.stack([np.interp(np.linspace(0, 1, n), x, r.randn(m)) for _ in range(2)], 1) * size


def even(q, step):
    """The same line with its points evenly apart."""
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    t = np.arange(0, d[-1], step)
    return np.stack([np.interp(t, d, q[:, i]) for i in (0, 1)], 1)


def sheet(me, Base, z):
    """A hair.Sheet that scribbles, for a toon.Hair. `Base` is the sheet of an inked book."""
    F = me.B.CRAYON

    class Sheet(Base):
        def pull(s, q, w, c, a=1.0):
            """One pull of a crayon."""
            if len(q) < 2:
                return
            k = skia.Paint(AntiAlias=True, Color=col(c, a), Style=skia.Paint.kStroke_Style)
            k.setStrokeWidth(float(w))
            k.setStrokeCap(skia.Paint.kRound_Cap)
            k.setStrokeJoin(skia.Paint.kRound_Join)
            p = skia.Path()
            p.addPoly([skia.Point(float(x), float(y)) for x, y in q], False)
            s.c.drawPath(p, k)

        def clip(s, p):
            s.c.save()
            s.c.clipPath(p, skia.ClipOp.kIntersect, True)

        def fill(s, p, top, bot, deep=1.0):
            s.c.drawPath(p, skia.Paint(AntiAlias=True, Color=col(hair.BASE)))
            # a first layer, back and forth across the shape
            s.clip(p)
            x0, y0, x1, y1 = p.getBounds()
            for x in np.arange(x0 - (y1 - y0) * 0.5, x1, F * 0.9):
                q = np.linspace((x, y1), (x + (y1 - y0) * 0.5, y0), 30)
                q = q + wobble(s.r, 30, F * 0.3)
                c = s.r.choice([hair.DARK, hair.LIT, hair.BASE])
                s.pull(q, F * s.r.uniform(0.5, 1.1), c, 0.5)
            s.c.restore()

        def rim(s, p, w=26, a=0.55):
            pass

        def stroke(s, q, w, c, a, blur=0, peak=0.5):
            q = even(me.warp(q), 3)
            if len(q) > 1:
                s.pull(q + wobble(s.r, len(q), 0.4), min(w * me.k, F), c, a)

        def strands(
            s, clip, curves, shine=(0.22, 0.42), n=1.0, lines=1.0, dash=(0.06, 0.17), fat=1.0
        ):
            """Crayon pulled from the crown to the tips, layer over layer, with paper left between."""
            s.clip(clip)
            curves = [even(me.warp(q), 3) for q in curves]
            for c, a, w, often in (
                (hair.DARK, 0.75, 1.0, 1.6),
                (hair.LIT, 0.8, 0.75, 1.2),
                (hair.SHINE, 0.85, 0.3, 0.55),
                (hair.INK, 0.9, 0.42, 0.3),
            ):
                for q in curves:
                    for _ in range(int(often + s.r.rand())):
                        m = int(len(q) * s.r.uniform(0.3, 0.75))
                        i = s.r.randint(0, max(1, len(q) - m))
                        o = q[i : i + m]
                        o = o + s.r.uniform(-0.6, 0.6, 2) * F + wobble(s.r, len(o), F * 0.12)
                        s.pull(o, F * w * s.r.uniform(0.7, 1.2), c, a)
            s.c.restore()

        def loops(s, q, r, w, c, a=1.0, gap=0.95, turn=1):
            """Round and round along a line, as in a row of the letter e."""
            q = even(q, 0.7)
            g = np.arange(len(q)) * 0.7 / (gap * r) * 2 * np.pi * turn + s.r.uniform(0, 6)
            x = np.arange(0, len(q) + 60, 30)
            n = np.interp(np.arange(len(q)), x, s.r.uniform(0.75, 1.2, len(x)))
            s.pull(q + r * n[:, None] * np.stack([np.cos(g), np.sin(g)], 1), w, c, a)

        def sprig(s, at, way, long, r, w):
            """A springy curl that sticks out."""
            t = np.linspace(0, 1, 90)
            way = way / np.linalg.norm(way)
            side = np.array([-way[1], way[0]])
            bend = s.r.choice([-1, 1]) * s.r.uniform(0.1, 0.35)
            q = at + way * (t * long)[:, None] + side * (bend * long * t**2)[:, None]
            g = t * 2 * np.pi * s.r.uniform(2.6, 3.4) + s.r.uniform(0, 6)
            s.pull(
                q + (r * (1 - 0.45 * t))[:, None] * np.stack([np.cos(g), np.sin(g)], 1), w, hair.INK
            )

        def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
            k = me.k
            ring = even(me.warp(me.aside(ring)), 1)
            p = path(me.warp(me.aside(fillpoly)))
            edge = []
            for x, y, r in [(*me.one(me.aside([q[:2]])[0]), q[2] * k) for q in front]:
                c = skia.Path()
                c.addCircle(float(x), float(y), float(r) * 0.8)
                p = skia.Op(p, c, skia.PathOp.kUnion_PathOp)
                edge.append((x, y, r))
            out = skia.Path()
            for x, y in ring[:: max(1, int(6 * k))]:
                out.addCircle(float(x), float(y), r0 * k * 0.62)
            p = skia.Op(p, out, skia.PathOp.kUnion_PathOp)
            s.fill(p, top, bot)
            R = 25 * k * getattr(me.B, "LOOP", 1)
            w = me.B.WIDTH * 0.8
            mid = ring.mean(0)
            # chains of loops every way, dark under light
            s.clip(p)
            x0, y0, x1, y1 = p.getBounds()
            area = (x1 - x0) * (y1 - y0) / (R * R)
            for c, a, wide, often in (
                (hair.DARK, 0.9, 1.5, 0.3),
                (hair.INK, 0.9, 1.2, 0.28),
                (hair.LIT, 0.95, 0.9, 0.26),
                (hair.SHINE, 0.75, 0.45, 0.07),
                (hair.INK, 1.0, 0.95, 0.15),
                (hair.LIT, 0.95, 0.8, 0.1),
            ):
                for _ in range(int(area * often)):
                    a0 = np.array([s.r.uniform(x0, x1), s.r.uniform(y0, y1)])
                    way = s.r.uniform(0, 6.3)
                    t = np.linspace(0, 1, 30)
                    g = way + s.r.uniform(-1, 1) * t
                    n = s.r.uniform(2.0, 5.0) * R
                    q = a0 + (np.cumsum(np.stack([np.cos(g), np.sin(g)], 1), 0) / 30 - 0.4) * n
                    r = R * s.r.uniform(0.55, 0.95)
                    s.loops(q, r, w * wide, c, a, s.r.uniform(0.8, 1.3), s.r.choice([-1, 1]))
            s.c.restore()
            # the edge itself is a row of loops, inside and out
            for x, y, r in edge:
                g = np.linspace(0, 2 * np.pi * s.r.uniform(1.6, 2.4), 60)
                f = np.linspace(s.r.uniform(0.75, 1.0), 0.25, 60)[:, None]
                g = s.r.uniform(0, 6) + s.r.choice([-1, 1]) * g
                q = np.stack([x + s.r.uniform(-0.2, 0.2) * r, y + s.r.uniform(-0.3, 0.1) * r], 0)
                s.pull(q + r * f * np.stack([np.cos(g), np.sin(g)], 1), w, hair.INK)
            s.loops(ring, R * 0.8, w * 1.1, hair.INK, 1.0, 1.3)
            if me.style != "puffs":
                n = int(len(ring) / (62 * k))
                for i in np.linspace(len(ring) * 0.04, len(ring) * 0.93, n).astype(int):
                    way = ring[i] - mid + s.r.uniform(-20, 20, 2) * k
                    long = (74 if me.style == "curls" else 52) * k * s.r.uniform(0.8, 1.15)
                    s.sprig(ring[i], way, long, 11 * k, w * 1.1)
            return []

        def done(s):
            """The tooth of the paper shows through the wax."""
            o = Base.done(s).astype(np.float32)
            r = np.random.RandomState(11)
            sh = o.shape[:2]
            a = cv2.GaussianBlur(r.randn(*sh).astype(np.float32), (0, 0), 0.62 * z)
            b = cv2.GaussianBlur(r.randn(*sh).astype(np.float32), (0, 0), 2.4 * z)
            tooth = a / a.std() + 0.5 * b / b.std()
            dark = 1 - o[..., :3].max(-1) / 255
            g = np.clip((tooth - 1.0 - 0.9 * dark) * 0.8, 0, 1) * 0.55
            paper = np.float32([int(hair.SHINE[i : i + 2], 16) for i in (4, 2, 0)])
            o[..., :3] = o[..., :3] * (1 - g[..., None]) + paper * g[..., None]
            return o.clip(0, 255).astype(np.uint8)

    return Sheet
