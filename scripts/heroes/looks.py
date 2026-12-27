"""Tries hair on the pages before the export: looks.py <book> page,style,color,tone,glasses ... -> o.jpg.
Three to a row, around the head; add ,wide for the whole page."""

import importlib
import sys
import cv2
import numpy as np
import toon
from skin import recolor, TONES

_made = {}


def drawn(B, st, c):
    if (st, c) not in _made:
        im = B.H.draw(st)
        import hair

        hair.COLORS = {**hair.COLORS, **getattr(B, "COLORS", {})}
        _made[st, c] = [None if i is None else hair.tint(i, c, st in toon.CURLY) for i in im]
    return _made[st, c]


def look(B, p, st, c, t, g):
    O, at = B.O, B.AT[p]
    b = cv2.imread(f"{O}bald{p}.png")
    m, near, hand, hero = [
        cv2.imread(f"{O}{n}{p}.png", 0).astype(np.float32) / 255
        for n in ("skin", "near", "hand", "hero")
    ]
    x, y = toon.put(B.BASE_AT, at).astype(int)
    base = np.median(b[y - 8 : y + 8, x - 8 : x + 8].reshape(-1, 3), 0)
    kid = o = recolor(b, m, TONES[t], base)
    back, front = drawn(B, st, c) if st != "none" else (None, None)
    lay = lambda o, w, a=1.0: o * (1 - w[..., 3:] / 255 * a) + w[..., :3] * a
    if back is not None:
        o = lay(o, toon.layer(back, at, b.shape[:2], B.DOWN), 1 - hero[..., None])
    for i in [B.H.glasses() if g else None, front]:
        if i is not None:
            o = lay(o, toon.layer(i, at, b.shape[:2], B.DOWN))
    o = o * (1 - near[..., None]) + b * near[..., None]
    o = o * (1 - hand[..., None]) + kid * hand[..., None]
    return o.clip(0, 255).astype(np.uint8)


if __name__ == "__main__":
    sys.path.insert(0, ".")
    B = importlib.import_module(sys.argv[1])
    B.H = toon.Hair(B)
    t = []
    for a in sys.argv[2:]:
        p, st, c, tn, g, *wide = a.split(",")
        p = int(p)
        o = look(B, p, st, c, int(tn), int(g))
        if not wide:
            s = int(B.VIEW[2] * np.hypot(*B.AT[p][:2]))
            x, y = toon.put(np.array(B.VIEW[:2], float), B.AT[p]).astype(int)
            o = cv2.copyMakeBorder(o, s, s, s, s, cv2.BORDER_CONSTANT)[y : y + 2 * s, x : x + 2 * s]
        t.append(cv2.resize(o, (900, 900), interpolation=cv2.INTER_AREA))
    while len(t) % (N := 2 if len(t) < 5 else 3):
        t.append(t[0] * 0)
    cv2.imwrite("o.jpg", np.vstack([np.hstack(t[i : i + N]) for i in range(0, len(t), N)]))
