"""Hair of scratch art: a dark shape with its light scratched in, line by line. The dinosaur book's hairstyles
say where it goes; toon.py uses this when a book has `SCRATCH`, the width of one scratch on its head.
"""

import numpy as np
import skia
import hair
from hair import col, path
from crayon import even, wobble

PALE = "f3dfc0"


def sheet(me, Base, z):
    """A hair.Sheet that scratches, for a toon.Hair. `Base` is the sheet of an inked book."""
    F = me.B.SCRATCH

    class Sheet(Base):
        def cut(s, q, w, c, a=1.0):
            """One scratch: thin where the needle goes in and out."""
            q = np.asarray(q, float)
            if len(q) < 4:
                return
            d = np.gradient(q, axis=0)
            d /= np.linalg.norm(d, axis=1)[:, None] + 1e-6
            n = np.stack([-d[:, 1], d[:, 0]], 1)
            t = np.linspace(0, 1, len(q))[:, None]
            h = n * w * 0.5 * np.minimum(1, np.minimum(t, 1 - t) * 5 + 0.15)
            o = np.concatenate([q + h, (q - h)[::-1]])
            p = skia.Path()
            p.addPoly([skia.Point(float(x), float(y)) for x, y in o], True)
            s.c.drawPath(p, skia.Paint(AntiAlias=True, Color=col(c, a)))

        def clip(s, p):
            s.c.save()
            s.c.clipPath(p, skia.ClipOp.kIntersect, True)

        def fill(s, p, top, bot, deep=1.0):
            s.c.drawPath(p, skia.Paint(AntiAlias=True, Color=col(hair.DARK)))
            # faint scratches from top to bottom, so no part of the hair is flat
            x0, y0, x1, y1 = p.getBounds()
            s.clip(p)
            for _ in range(int((x1 - x0) * (y1 - y0) / (30 * F * F))):
                x, y, n = s.r.uniform(x0, x1), s.r.uniform(y0, y1), int(s.r.uniform(8, 26) * F)
                q = np.stack([np.full(n, x), y + np.arange(n)], 1) + wobble(s.r, n, F * 0.3)
                s.cut(q, F * s.r.uniform(0.6, 1.0), hair.BASE, 0.55)
            s.c.restore()

        def rim(s, p, w=26, a=0.55):
            pass

        def stroke(s, q, w, c, a, blur=0, peak=0.5):
            q = even(me.warp(q), 1)
            s.cut(q, F * 1.2, hair.SHINE, a)

        def ink(s, p, w=4.4):
            """The dark line around, and a glowing one inside it."""
            wide = me.B.WIDTH
            s.clip(p)
            k = skia.Paint(AntiAlias=True, Color=col(hair.SHINE), Style=skia.Paint.kStroke_Style)
            k.setStrokeWidth(float(wide + 2.2 * F))
            s.c.drawPath(p, k)
            s.c.restore()
            Base.ink(s, p, w)

        def strands(
            s, clip, curves, shine=(0.22, 0.42), n=1.0, lines=1.0, dash=(0.06, 0.17), fat=1.0
        ):
            """Scratches from the crown to the tips, close together where the light falls."""
            s.clip(clip)
            curves = [even(me.warp(q), 1.5) for q in curves]
            # past the first and last curve too, as far as the hair goes
            same = [q[np.linspace(0, len(q) - 1, 90).astype(int)] for q in curves]
            if len(same) > 3:
                for end, in_ in ((same[0], same[3]), (same[-1], same[-4])):
                    gap = np.median(np.linalg.norm(end - in_, axis=1)) + 1e-3
                    far = np.arange(1, 14) * 3 * F / gap
                    curves += [even(end + (end - in_) * f, 1.5) for f in far]
            lo, hi = shine
            for c, w, often, long, lit in (
                (hair.BASE, 1.5, 2.2, (0.3, 0.8), False),
                (hair.LIT, 1.15, 2.4, (0.2, 0.6), False),
                (hair.SHINE, 1.0, 1.7, (0.12, 0.4), True),
                (PALE, 0.8, 0.7, (0.08, 0.22), True),
            ):
                for q in curves:
                    for _ in range(int(often + s.r.rand())):
                        m = int(len(q) * s.r.uniform(*long))
                        at = s.r.normal((lo + hi) / 2, 0.16) if lit else s.r.uniform(0, 1)
                        i = int(np.clip(at * len(q) - m / 2, 0, max(0, len(q) - m)))
                        o = q[i : i + m]
                        if len(o) > 5:
                            o = o + s.r.uniform(-1.4, 1.4, 2) * F + wobble(s.r, len(o), F * 0.12)
                            s.cut(o, F * w * s.r.uniform(0.75, 1.2), c)
            s.c.restore()

        def curl(s, x, y, r, light=1.0):
            """One curl: a dark round lock with rings of light inside."""
            t = s.r.uniform(0, 6.3)
            c = skia.Path()
            c.addCircle(float(x), float(y), float(r))
            s.c.drawPath(c, skia.Paint(AntiAlias=True, Color=col(hair.INK)))
            n = max(2, int(r / (1.75 * F)))
            for i in range(n):
                g = np.linspace(0, s.r.uniform(3.4, 5.4), 40) + t + i * 0.5
                f = r * (0.9 - 0.8 * i / n) * np.linspace(1, 0.86, 40)
                q = np.stack([x + f * np.cos(g), y + f * np.sin(g)], 1)
                # lighter toward the upper left, where the light falls
                up = light - 0.35 * i / n + s.r.uniform(-0.25, 0.25)
                shade = hair.SHINE if up > 0.62 else hair.LIT if up > 0.3 else hair.BASE
                s.cut(q, F * 1.15, PALE if up > 1.05 else shade)

        def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
            k = me.k
            ring = even(me.warp(me.aside(ring)), 1)
            p = path(me.warp(me.aside(fillpoly)))
            s.fill(p, top, bot)
            x0, y0, x1, y1 = p.getBounds()
            R = 27 * k * getattr(me.B, "LOOP", 1)
            spots = []
            for _ in range(4000):
                q = np.array([s.r.uniform(x0, x1), s.r.uniform(y0, y1)])
                if p.contains(float(q[0]), float(q[1])) and all(
                    np.hypot(*(q - e)) > R * 1.02 for e in spots
                ):
                    spots.append(q)
            glow = lambda x, y: 0.95 - 0.55 * np.clip((y - y0) / (y1 - y0) * 1.1 - 0.05, 0, 1)
            # the rim first, then the rest from the bottom up, each over the one below
            d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
            at = 0.0
            while at < d[-1]:
                x, y = [np.interp(at, d, ring[:, i]) for i in (0, 1)]
                r = R * s.r.uniform(0.72, 0.98)
                s.curl(x, y, r, glow(x, y) + 0.12)
                at += r * 1.25
            for x, y in sorted(spots, key=lambda q: -q[1] + s.r.uniform(-8, 8) * k):
                s.curl(x, y, R * s.r.uniform(0.8, 1.15), glow(x, y))
            for q in front:
                x, y = me.one(me.aside([q[:2]])[0])
                s.curl(x, y, q[2] * k * 0.95, glow(x, y) + 0.1)
            return []

    return Sheet
