"""Makes faces easy to read on the deepest skins: deepen.py <story id> ...

Works on the finished pieces, once after each export (export.py calls it). The lines of mouth, nose, brows, ears
and fingers go toward black, for brown lines vanish on brown skin, and pink cheeks turn a warm red.
"""

import hashlib
import json
import os
import sys
from multiprocessing import Pool
from pathlib import Path
import cv2
import numpy as np
from scipy import ndimage as ni

R = str(Path(__file__).parents[2])
# its threads would hang the workers
cv2.setNumThreads(1)
# tone -> how much darker its lines get, and how much redder its cheeks
DEEP = {3: (0.35, 0.2), 4: (0.8, 0.5), 5: (1.5, 0.8)}


def ramp(x, a, b):
    return np.clip((x - a) / (b - a), 0, 1)


def deeper(im, skin, tone):
    """The page `im` (BGR, 0-255) with the child's skin where `skin` is above a half."""
    line, blush = DEEP[tone]
    on = skin > 0.5
    lab, _ = ni.label(on)
    size = np.bincount(lab.ravel())[1:].max(initial=0)
    if size < 60:
        return im
    n = int(np.clip(0.05 * np.sqrt(size), 5, 27)) // 2 * 2 + 1
    L = cv2.cvtColor(np.float32(im) / 255, cv2.COLOR_BGR2LAB)
    # mouth and brows are holes in the skin
    face = ni.binary_fill_holes(ni.binary_closing(np.pad(on, 9), iterations=3))[9:-9, 9:-9]
    # its outline is dark enough already, and crumbs of it would look like stitches
    face = np.float32(ni.binary_erosion(face, iterations=2 + n // 4))
    face = cv2.GaussianBlur(face, (0, 0), 0.7)
    e = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
    base = np.median(L[on], 0)
    # as if all else were skin, or the dark between tongue and teeth would turn into a gap
    thin = cv2.morphologyEx(np.minimum(L[..., 0], base[0]), cv2.MORPH_BLACKHAT, e)
    # above the grain of felt, wax or scratches
    grain = max(3, np.percentile(thin[on], 88))
    w = ramp(thin, grain, grain + 7) * face
    # whole lines, not freckles or fibers
    lab, _ = ni.label(w > 0.25, np.ones((3, 3)))
    long = [False] + [max(q.stop - q.start for q in b) > 1.3 * n for b in ni.find_objects(lab)]
    w *= cv2.GaussianBlur(np.float32(ni.binary_dilation(np.array(long)[lab])), (0, 0), 0.6)
    w = cv2.GaussianBlur(np.float32(w), (0, 0), 0.6)
    red = np.clip(cv2.GaussianBlur(L[..., 1], (0, 0), n / 9) - base[1] - 1.5, 0, 14)
    red *= skin * (1 - w)
    o = L.copy()
    o[..., 0] -= np.minimum(thin * line, 0.72 * L[..., 0]) * w
    o[..., 1:] *= 1 - 0.35 * min(1, line) * w[..., None]
    o[..., 0] += red * blush * 0.35
    o[..., 1] += red * blush
    o[..., 2] += red * blush * 0.35
    return (cv2.cvtColor(np.float32(o), cv2.COLOR_LAB2BGR) * 255).clip(0, 255)


def read(id, name):
    im = cv2.imread(f"{R}/assets/heroes/{id}/{name}.webp", cv2.IMREAD_UNCHANGED).astype(np.float32)
    return im if im.shape[2] == 4 else np.dstack([im, np.full(im.shape[:2], 255, np.float32)])


def page(job):
    id, p, place, tones = job
    x, y, w, h = place["skin"]
    whole = read(id, f"page-{p:02d}")[..., :3]
    out = {}
    for t in tones:
        piece = read(id, f"skin-{p:02d}-{t}")
        al = piece[..., 3:] / 255
        full = whole.copy()
        at = np.s_[y : y + h, x : x + w]
        full[at] = full[at] * (1 - al) + piece[..., :3] * al
        skin = np.zeros(full.shape[:2], np.float32)
        skin[at] = al[..., 0]
        new = deeper(full, skin, t)
        more = (new - full)[at]
        # what changes where the skin has a hole becomes part of the piece
        changed = np.float32(np.abs(more).max(-1) > 1.5)
        a = np.maximum(al, cv2.GaussianBlur(changed, (0, 0), 0.6)[..., None])
        rgb = np.where(al > 0.02, piece[..., :3], full[at])
        rgb = (rgb * al + full[at] * (a - al)) / np.maximum(a, 1e-3)
        out[f"skin-{p:02d}-{t}"] = np.dstack([rgb + more / np.maximum(a, 0.3), a * 255])
        if "hand" in place:
            u, v, c, d = place["hand"]
            q = read(id, f"hand-{p:02d}-{t}")
            q[..., :3] += (new - full)[v : v + d, u : u + c]
            out[f"hand-{p:02d}-{t}"] = q
    return out


def pieces(id, places, tones=tuple(DEEP)):
    jobs = [(id, i + 1, q, tones) for i, q in enumerate(places) if "skin" in q]
    with Pool(4) as e:
        for out in e.imap(page, jobs):
            yield from out.items()


def book(id, places):
    for name, im in pieces(id, places):
        cv2.imwrite(
            f"{R}/assets/heroes/{id}/{name}.webp",
            im.clip(0, 255).astype(np.uint8),
            [cv2.IMWRITE_WEBP_QUALITY, 90],
        )


def prints(id):
    """A fingerprint of each piece, which the app asks for by it."""
    d = f"{R}/assets/heroes/{id}"
    return {
        f[:-5]: hashlib.sha256(open(f"{d}/{f}", "rb").read()).hexdigest()[:10]
        for f in sorted(os.listdir(d))
    }


if __name__ == "__main__":
    for id in sys.argv[1:]:
        f = f"{R}/src/heroes/books/{id}.json"
        data = json.load(open(f))
        book(id, data["pages"])
        data["pieces"] = prints(id)
        json.dump(data, open(f, "w"))
