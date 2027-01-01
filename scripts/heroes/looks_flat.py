"""Every page with a look: looks_flat.py style,color,tone,glasses ... on page 7, or page:style,..."""

import sys, cv2, numpy as np, flat
from butterfly import *
from skin import recolor, TONES


def wear(im, l, at):
    k = l.astype(np.float32)
    k[..., :3] *= k[..., 3:] / 255
    M = np.float32([[at[0] / 2, at[1] / 2, at[2]], [-at[1] / 2, at[0] / 2, at[3]]])
    w = cv2.warpAffine(cv2.GaussianBlur(k, (0, 0), 0.7), M, im.shape[1::-1], flags=cv2.INTER_AREA)
    return w


def look(p, st, c, t, g):
    b = cv2.imread(O + f"bald{p}.png")
    m = cv2.imread(O + f"skin{p}.png", 0).astype(np.float32) / 255
    x, y = np.int32(put(np.array((770.0, 460.0)), AT[p]))
    base = np.median(b[y - 8 : y + 8, x - 8 : x + 8].reshape(-1, 3), 0)
    o = recolor(b, m, TONES[t], base)
    bk, fr = flat.STYLES[st](c) if st != "none" else (None, None)
    if bk is not None:
        w = wear(b, bk, AT[p])
        h = cv2.imread(O + f"hero{p}.png", 0).astype(np.float32)[..., None] / 255
        o = o * (1 - w[..., 3:] / 255 * (1 - h)) + w[..., :3] * (1 - h)
    for l in ([flat.glasses()[1]] if g else []) + ([fr] if fr is not None else []):
        w = wear(b, l, AT[p])
        o = o * (1 - w[..., 3:] / 255) + w[..., :3]
    n = cv2.imread(O + f"near{p}.png", 0).astype(np.float32)[..., None] / 255
    o = o * (1 - n) + b * n
    h = cv2.imread(O + f"hand{p}.png", 0).astype(np.float32)[..., None] / 255
    o = o * (1 - h) + recolor(b, m, TONES[t], base) * h
    return o.clip(0, 255).astype(np.uint8)


if __name__ == "__main__":
    t = []
    for a in sys.argv[1:]:
        p, st, c, tn, g = a.split(",")
        p = int(p)
        o = look(p, st, c, int(tn), int(g))
        s = int(360 * np.hypot(*AT[p][:2]))
        x, y = np.int32(put(np.array((775.0, 590.0)), AT[p]))
        o = cv2.copyMakeBorder(o, s, s, s, s, cv2.BORDER_CONSTANT)
        t.append(
            cv2.resize(o[y : y + 2 * s, x : x + 2 * s], (660, 660), interpolation=cv2.INTER_AREA)
        )
    while len(t) % 3:
        t.append(t[0] * 0)
    cv2.imwrite("o.jpg", np.vstack([np.hstack(t[i : i + 3]) for i in range(0, len(t), 3)]))
