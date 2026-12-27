"""Writes a book's hero pictures and where they go: export.py butterfly (flat books) or colors (toon)."""

import importlib, sys, os, json, hashlib, shutil, cv2, numpy as np, flat, toon
from functools import partial
from multiprocessing import Pool
from export_dino import crop, box, cut, soft, TONES, R

B = importlib.import_module(sys.argv[1])
ID = B.ID
D = f"{R}/assets/heroes/{ID}"
O = B.O
AT = B.AT
BACK = ("bob", "long")
STYLES = ("puffs", "curls", "short", "bob", "long", "big", "braids")
TOON = hasattr(B, "FIT")
Z = toon.Z if TOON else flat.Z
DOWN = B.DOWN if TOON else 0
COLORS = ("black", "dark", "light", "red", "blonde")
# where things stand before the hair, on the head's own page
# Where the hair of the flat book can reach; the other books trace only what stands before it.
PAD = np.array([(480, 150), (1080, 150), (1080, 860), (480, 860)], float)


_drawn = {}


def drawn(st):
    """A style in every color: color -> (behind, in front)."""
    if not TOON:
        return {c: flat.STYLES[st](c) for c in COLORS}
    if st not in _drawn:
        both = toon.Hair(B).draw(st)
        _drawn[st] = {c: toon.tinted(B, both, st, c) for c in COLORS}
    return _drawn[st]


def save(name, im, q=86, flip=False):
    im = im[:, ::-1] if flip else im
    cv2.imwrite(f"{D}/{name}.webp", im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])


def sheet(s):
    glasses = s.startswith("glasses")
    if glasses:
        p = int(s[8:]) if s != "glasses" else None
        ims = {"black": toon.Hair(B).glasses(p) if TOON else flat.glasses()[1]}
    else:
        ims = {c: im[1] for c, im in drawn(s).items()}
    x0, y0, x1, y1 = crop(ims["black"][..., 3], 4)
    x0 -= x0 % 2
    y0 -= y0 % 2
    x1 -= (x1 - x0) % 2
    y1 -= (y1 - y0) % 2
    b = [x0 // Z, y0 // Z - DOWN, (x1 - x0) // Z, (y1 - y0) // Z]
    for c, im in ims.items():
        t = im[y0:y1, x0:x1].astype(np.float32)
        k = cv2.resize(t, (b[2], b[3]), interpolation=cv2.INTER_AREA)
        save(s if glasses else f"hair-{s}-{c}", k, 90)
    return s, [int(v) for v in b]


def page(p):
    # Worked on as in a mirror: written the right way round, with the head as in the mirror.
    flip = p in getattr(B, "MIRRORED", ())
    W = cv2.imread(B.B % p).shape[1]
    pg = _page(p, partial(save, flip=flip))
    if flip:
        for b in [
            *(pg[k] for k in ("skin", "near", "hand") if k in pg),
            *sum(pg.get("back", {}).values(), []),
        ]:
            b[0] = W - b[0] - b[2]
        pg["mirrored"] = True
    return pg


def _page(p, save):
    if p in getattr(B, "PLACES", {}):
        a = cv2.imread(O + f"bald{p}.png")
        save(f"page-{p:02d}", a, 88)
        b = crop(cv2.imread(O + f"skin{p}.png", 0))
        for i in range(len(TONES)):
            k, m = toon.toned(B, p, a, i)
            save(f"skin-{p:02d}-{i}", cut(k, soft(m), b))
        return {"skin": box(b)}
    if p not in AT:
        save(f"page-{p:02d}", cv2.imread(B.B % p), 90)
        return {}
    a = cv2.imread(O + f"bald{p}.png")
    sh = a.shape[:2]
    m = cv2.imread(O + f"skin{p}.png", 0)
    pg = {"head": [round(float(v), 4) for v in AT[p]]}
    if p in getattr(B, "EYESAT", {}):
        pg["eyes"] = [round(float(v), 4) for v in B.EYESAT[p]]
    save(f"page-{p:02d}", a, 88)
    deep = cv2.imread(O + f"deep{p}.png", 0)
    m = m if deep is None else np.maximum(m, deep)
    b = crop(m)
    pg["skin"] = box(b)
    for i in range(len(TONES)):
        k, mask = toon.toned(B, p, a, i)
        save(f"skin-{p:02d}-{i}", cut(k, soft(mask), b))
    n = cv2.imread(O + f"near{p}.png", 0)
    if not TOON:
        q = np.zeros(sh, np.uint8)
        cv2.fillPoly(q, [np.int32(toon.put(PAD, AT[p]))], 1)
        n = n * q
    if n.max() > 0:
        b = crop(n)
        pg["near"] = box(b)
        save(f"near-{p:02d}", cut(a, n, b))
    q = cv2.imread(O + f"hand{p}.png", 0)
    if q.max() > 0:
        b = crop(q)
        pg["hand"] = box(b)
        for i in range(len(TONES)):
            save(f"hand-{p:02d}-{i}", cut(toon.toned(B, p, a, i)[0], q.astype(np.float32), b))
    h = cv2.imread(O + f"hero{p}.png", 0).astype(np.float32) / 255
    pg["back"] = {}
    for st in BACK:
        ws = {c: toon.layer(im[0], AT[p], sh, DOWN) for c, im in drawn(st).items()}
        b = crop(ws["black"][..., 3] * (1 - h))
        pg["back"][st] = [box(b)]
        for c, w in ws.items():
            save(
                f"back-{p:02d}-0-{st}-{c}",
                cut(w[..., :3] / np.maximum(w[..., 3:] / 255, 1e-3), w[..., 3] * (1 - h), b),
            )
    return pg


def job(j):
    cv2.setNumThreads(1)
    return page(j) if isinstance(j, int) else sheet(j)


if __name__ == "__main__":
    shutil.rmtree(D, ignore_errors=True)
    os.makedirs(D)
    P = range(1, B.COUNT + 1)
    # a page whose glasses have arms of their own
    own = {p: f"glasses-{p:02d}" for p in getattr(B, "ARMSAT", {})}
    with Pool(4) as e:
        got = e.map(job, [*P, *STYLES, "glasses", *own.values()], chunksize=1)
    n = len(P)
    sheets = dict(got[n:])
    for p, name in own.items():
        got[p - 1]["glasses"] = sheets.pop(name)
    F = f"{R}/src/heroes/books/{ID}.json"
    pieces = {
        f[:-5]: hashlib.sha256(open(f"{D}/{f}", "rb").read()).hexdigest()[:10]
        for f in sorted(os.listdir(D))
    }
    json.dump(
        {
            "views": B.VIEWS,
            "glasses": sheets.pop("glasses"),
            "hair": sheets,
            "pages": got[:n],
            "pieces": pieces,
        },
        open(F, "w"),
    )
    print(len(pieces), sum(os.path.getsize(f"{D}/{f}") for f in os.listdir(D)) / 1e6, "MB")
