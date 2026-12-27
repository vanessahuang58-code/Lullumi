"""Writes one book's hero pictures to assets/heroes/<id>/ and where they go to src/heroes/books/<id>.json."""

from pathlib import Path
import cv2, numpy as np, os, json, hashlib, shutil
from multiprocessing import Pool
from dino import AT, put
from skin import recolor, TONES
from hair import tint, Y0, Z, COLORS

ROOT = str(Path(__file__).parents[2])
R = ROOT
ID = "dinosaur-who-ate-the-homework"
D = f"{R}/assets/heroes/{ID}"
STY = ["puffs", "curls", "short", "bob", "long", "big", "braids"]
COL = list(COLORS)
PAGES = range(1, 9)
VIEWS = {"face": [5, 95, 130, 690], "whole": [4, 60, 190, 980]}  # page, then the square on it


def save(name, im, q=84):
    cv2.imwrite(f"{D}/{name}.webp", im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])


def crop(al, pad=3):
    y, x = np.where(al > 2)
    return (
        max(0, x.min() - pad),
        max(0, y.min() - pad),
        min(al.shape[1], x.max() + pad + 1),
        min(al.shape[0], y.max() + pad + 1),
    )


def box(b):
    return [int(b[0]), int(b[1]), int(b[2] - b[0]), int(b[3] - b[1])]


def cut(rgb, al, b):
    return np.dstack([rgb, al])[b[1] : b[3], b[0] : b[2]]


def soft(m):
    return cv2.GaussianBlur(cv2.dilate(m, np.ones((3, 3))).astype(np.float32), (0, 0), 0.6)


def sheet(s):
    im = cv2.imread(f"out/hair-{s}-front.png", -1)
    x0, y0, x1, y1 = crop(im[..., 3], 4)
    x0 -= x0 % 2
    y0 -= y0 % 2
    x1 -= (x1 - x0) % 2
    y1 -= (y1 - y0) % 2
    b = [int(v) for v in (x0 // Z, y0 // Z + Y0, (x1 - x0) // Z, (y1 - y0) // Z)]
    for c in (COL if s != "glasses" else ["dark"]):
        t = (tint(im, c, s in ("big", "curls", "puffs")) if s != "glasses" else im)[
            y0:y1, x0:x1
        ].astype(np.float32)
        a = t[..., 3:] / 255
        k = cv2.resize(np.dstack([t[..., :3] * a, a]), (b[2], b[3]), interpolation=cv2.INTER_AREA)
        rgb = k[..., :3] / np.maximum(k[..., 3:], 1e-3)
        save(
            f"hair-{s}-{c}" if s != "glasses" else "glasses", np.dstack([rgb, k[..., 3] * 255]), 88
        )
    return s, b


def warp(l, at, sh):
    M = np.float32(
        [[at[0] / Z, at[1] / Z, at[2] + at[1] * Y0], [-at[1] / Z, at[0] / Z, at[3] + at[0] * Y0]]
    )
    k = l.astype(np.float32)
    k[..., :3] *= k[..., 3:] / 255
    return cv2.warpAffine(cv2.GaussianBlur(k, (0, 0), 0.7), M, sh[::-1], flags=cv2.INTER_AREA)


def page(p):
    a = cv2.imread(f"out/bald{p}.png")
    sh = a.shape[:2]
    m = cv2.imread(f"out/skin{p}.png", 0)
    pg = {"head": [round(float(v), 4) for v in AT[p]]}
    save(f"page-{p:02d}", a, 86)
    x, y = put(np.array((490.0, 430.0)), AT[p]).astype(int)
    base = np.median(a[y - 15 : y + 15, x - 15 : x + 15].reshape(-1, 3), 0)
    b = crop(m)
    pg["skin"] = box(b)
    for i, t in enumerate(TONES):
        save(
            f"skin-{p:02d}-{i}",
            cut(recolor(a, m.astype(np.float32) / 255, t, base), soft(m), b),
            86,
        )
    # the second outfit, then the skin it leaves bare
    s = cv2.imread(f"out/bald{p}s.png")
    d = (np.abs(s.astype(int) - a).max(-1) > 5).astype(np.uint8)
    d = cv2.morphologyEx(
        cv2.dilate(cv2.morphologyEx(d, cv2.MORPH_OPEN, np.ones((3, 3))), np.ones((5, 5))),
        cv2.MORPH_CLOSE,
        np.ones((9, 9)),
    )
    A = cv2.GaussianBlur(d.astype(np.float32) * 255, (0, 0), 1.0)
    b = crop(A)
    pg["outfit"] = box(b)
    save(f"outfit-{p:02d}", cut(s, A, b))
    ms = cv2.imread(f"out/skin{p}s.png", 0)
    bare = np.where(cv2.dilate(d, np.ones((5, 5))) > 0, ms, 0).astype(np.uint8)
    if bare.max() > 40:
        b = crop(bare)
        pg["bare"] = box(b)
        for i, t in enumerate(TONES):
            save(
                f"bare-{p:02d}-{i}",
                cut(recolor(s, ms.astype(np.float32) / 255, t, base), soft(bare), b),
                86,
            )
    n = cv2.imread(f"out/near{p}.png", 0)
    reach = np.zeros(sh, np.uint8)
    cv2.fillPoly(
        reach,
        [
            put(np.array([[60, 180], [800, 180], [800, 920], [60, 920]], float), AT[p]).astype(
                np.int32
            )
        ],
        1,
    )
    n = (n * (reach > 0)).astype(np.uint8)
    if n.max() > 0:
        b = crop(n)
        pg["near"] = box(b)
        save(f"near-{p:02d}", cut(a, n, b))
    q = cv2.imread(f"out/hand{p}.png", 0)
    if q is not None and q.max() > 0:
        b = crop(q)
        pg["hand"] = box(b)
        for i, t in enumerate(TONES):
            save(
                f"hand-{p:02d}-{i}",
                cut(recolor(a, m.astype(np.float32) / 255, t, base), q.astype(np.float32), b),
                86,
            )
    h = cv2.imread(f"out/hero{p}.png", 0).astype(np.float32) / 255
    pg["back"] = {}
    # Behind the shorts' outfit hair can hang where the skirt was.
    hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV).astype(int)
    cloth = (hsv[..., 0] > 95) & (hsv[..., 0] < 125) & (hsv[..., 1] > 70)
    cloth = cv2.morphologyEx(cloth.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9)))
    worn = cv2.GaussianBlur(
        np.maximum(cloth, (ms > 100).astype(np.uint8)).astype(np.float32), (0, 0), 0.8
    )
    hs = np.minimum(h, np.maximum(1 - d, worn))
    for st in ("bob", "long"):
        im = cv2.imread(f"out/hair-{st}-back.png", -1)
        pg["back"][st] = []
        for o, hh in enumerate((h, hs)):
            al = warp(im, AT[p], sh)[..., 3]
            if o and np.abs(al * (hs - h)).max() < 8:
                break  # the same as with the first outfit
            b = crop(al * (1 - hh))
            pg["back"][st].append(box(b))
            for c in COL:
                w = warp(tint(im, c), AT[p], sh)
                save(
                    f"back-{p:02d}-{o}-{st}-{c}",
                    cut(w[..., :3] / np.maximum(w[..., 3:] / 255, 1e-3), w[..., 3] * (1 - hh), b),
                    82,
                )
    return pg


def job(j):
    cv2.setNumThreads(1)
    return page(j) if isinstance(j, int) else sheet(j)


if __name__ == "__main__":
    shutil.rmtree(D, ignore_errors=True)
    os.makedirs(D)
    with Pool(4) as e:
        got = e.map(job, [*PAGES, *STY, "glasses"], chunksize=1)
    n = len(PAGES)
    sheets = dict(got[n:])
    F = f"{R}/src/heroes/books/{ID}.json"
    os.makedirs(os.path.dirname(F), exist_ok=True)
    pieces = {
        f[:-5]: hashlib.sha256(open(f"{D}/{f}", "rb").read()).hexdigest()[:10]
        for f in sorted(os.listdir(D))
    }
    json.dump(
        {
            "views": VIEWS,
            "outfits": ["Dress", "Shirt and shorts"],
            "glasses": sheets.pop("glasses"),
            "hair": sheets,
            "pages": got[:n],
            "pieces": pieces,
        },
        open(F, "w"),
    )
    print(
        len(pieces),
        sum(os.path.getsize(f"{D}/{f}") for f in os.listdir(D)) / 1e6,
        "MB",
        os.path.getsize(F),
    )
