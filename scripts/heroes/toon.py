"""Outlined cartoon books: a hairless page, its masks, and the dinosaur book's hairstyles fitted to
another head. A book is a module with the values the functions read (`B`); colors.py is an example.
"""

import os
import sys
import zlib
import importlib
import cv2
import numpy as np
import skia
from scipy import ndimage as ni
from scipy.interpolate import RBFInterpolator
import hair
import clay
import cloth
import crayon
import scratch
import yarn
from hair import col, spline
from skin import recolor, TONES

# The dinosaur book's head (page 5), where all hair is drawn: skull from the left ear round to the
# right, brows, eyes, nose, left ear lobe, chin.
DINO = [(252, 608), (228, 505), (258, 400), (360, 331), (460, 320), (556, 336), (630, 418)]
DINO += [(641, 468), (626, 556), (398, 492), (576, 482), (407, 589), (574, 579), (513, 620)]
DINO = np.array(DINO + [(325, 690), (453, 714)], float)


def poly(q, sh):
    m = np.zeros(sh, np.uint8)
    for one in q if q and isinstance(q[0], list) else [q]:
        if len(one):
            cv2.fillPoly(m, [np.int32(np.round(np.array(one, float) * 16))], 1, shift=4)
    return m > 0


def put(q, at):
    a, b, x, y = at
    q = np.asarray(q, float)
    return np.stack([a * q[..., 0] + b * q[..., 1] + x, a * q[..., 1] - b * q[..., 0] + y], -1)


def fit(p, q):
    """The turn, size and place that best move points p onto q."""
    A, y = [], []
    for (u, v), (x, w) in zip(p, q):
        A += [[u, v, 1, 0], [v, -u, 0, 1]]
        y += [x, w]
    return tuple(np.linalg.lstsq(np.array(A, float), np.array(y, float), rcond=None)[0])


def face(B, p):
    """The outline of the face on a page."""
    own = getattr(B, "HEADS", {}).get(p)
    return own or [tuple(q) for q in put(B.HEAD, B.AT[p])]


def soft(m, s=0.8):
    return cv2.GaussianBlur(np.float32(m), (0, 0), s)


def hsv(a):
    return [c.astype(int) for c in cv2.split(cv2.cvtColor(a, cv2.COLOR_BGR2HSV))]


def felt(sh, deep, k, seed):
    """The fuzz of felt or plush, as light and dark over a page."""
    r = np.random.RandomState(seed).randn(2, *sh).astype(np.float32)
    a, b = cv2.GaussianBlur(r[0], (0, 0), 0.8), cv2.GaussianBlur(r[1], (0, 0), max(0.9, 2.2 * k))
    return (a / a.std() * 0.7 + b / b.std() * 0.7) * deep


def weave(f, seen, S, k, at):
    """The fibers of the face's own felt, to lay on new skin: each spot borrows from below it."""
    n = 6 * k
    w = soft(seen, n)[..., None]
    fine = (f - np.dstack([soft(f[..., i] * seen, n) for i in range(3)]) / np.maximum(w, 1e-3)) * (
        soft(ni.binary_erosion(seen, iterations=2), 1)[..., None]
    )
    out, have = np.zeros_like(fine), np.zeros(seen.shape, np.float32)
    good = np.float32(ni.binary_erosion(seen, iterations=2))
    for u, v in [(0, 60), (30, 80), (-30, 80), (0, 110), (50, 110), (-50, 110), (0, 150)]:
        x, y = put([u, v], (at[0], at[1], 0, 0)).round().astype(int)
        M = np.float32([[1, 0, -x], [0, 1, -y]])
        size = seen.shape[::-1]
        g = soft(cv2.warpAffine(good, M, size) * (1 - have), 1.5) * (1 - have)
        out += cv2.warpAffine(fine, M, size) * g[..., None]
        have = np.minimum(1, have + g)
    return out * S[..., None]


def small(a, m, f=0.4):
    """The room filled in from half afar, where LaMa sees all of it at once."""
    from lama import lama

    q = ni.binary_dilation(m, iterations=2)
    n = np.float32(~q)[..., None]
    w = cv2.resize(n, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
    c = cv2.resize(a * n, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
    c = c / np.maximum(w, 1e-3)[..., None]
    o = cv2.resize(
        lama(c.clip(0, 255).astype(np.uint8), w < 0.6),
        a.shape[1::-1],
        interpolation=cv2.INTER_CUBIC,
    )
    e = soft(q, 1.5)[..., None]
    return (o * e + a * (1 - e)).astype(np.uint8)


def bald(B, p):
    """The page without the hair: its room behind, and the top of the head drawn in."""
    a = cv2.imread(B.B % p)
    sh = a.shape[:2]
    at = B.AT[p]
    k = np.hypot(*at[:2])
    P = lambda q: poly(q, sh)
    C = lambda q: poly([tuple(v) for v in put(q, at)], sh)
    h, s, v = hsv(a)
    # her hair: the dark pieces that reach the top of the head
    brows = P(B.KEEP.get(p, []))
    if getattr(B, "NEAT", False):
        # the brow alone, without a curl in a corner of its box
        only = np.zeros(sh, bool)
        for q in B.KEEP.get(p, []):
            lab, _ = ni.label((v < getattr(B, "BROWV", 135)) & P([q]))
            only |= lab == np.bincount(lab[lab > 0]).argmax()
        brows &= ni.binary_dilation(only, iterations=2)
    dark = B.dark(h, s, v) & C(B.HULL) & ~brows
    if hasattr(B, "DRESSED"):
        # clothes of the same color as the hair
        dark &= ~P(B.BODY[p])
    if hasattr(B, "AROUND"):
        # no dark room beyond the hair
        dark &= P(B.AROUND[p])
    lab, _ = ni.label(dark if getattr(B, "LOOPS", False) else ni.binary_opening(dark))
    top = ni.binary_erosion(C(B.SKULL), iterations=3) & C(B.TOP)
    seeds = top | P(B.HAIR.get(p, []))
    big = np.bincount(lab[seeds & (lab > 0)], minlength=lab.max() + 1)
    big[0] = 0
    H = np.isin(lab, np.where(big > 12)[0])
    H |= P(getattr(B, "MORE", {}).get(p, []))
    H = ni.binary_fill_holes(ni.binary_closing(np.pad(H, 20), iterations=2)[20:-20, 20:-20])
    line = B.line(h, s, v) & ~H & ni.binary_dilation(P(face(B, p)), iterations=3)
    grow = lambda n: ni.binary_dilation(H, iterations=n)
    ends = getattr(B, "ENDS", {}).get(p, [])
    skull = spline([tuple(q) for q in put(B.SKULL[: len(B.SKULL) - len(ends)], at)] + ends)
    under = getattr(B, "UNDERS", {}).get(p) or [tuple(q) for q in put(B.UNDER, at)]
    S = P([tuple(q) for q in skull] + under)
    friends = P(B.NEAR.get(p, []))
    room = (grow(9) | ni.binary_dilation(S, iterations=6)) | (
        ni.binary_dilation(P(B.BODY[p]) | P(face(B, p)) | friends, iterations=6)
    )
    clear = P(getattr(B, "CLEAR", {}).get(p, []))
    room |= clear | ni.binary_dilation(P(B.HANDS.get(p, [])), iterations=6)
    # the rest of the child, whose colors would spill into the background
    room |= P(getattr(B, "HIDE", {}).get(p, []))
    c = f"{B.O}bg{p}-{zlib.crc32(room.tobytes())}.png"
    if not os.path.exists(c):
        cv2.imwrite(c, small(a, room, getattr(B, "AFAR", {}).get(p, 0.4)))
    bg = cv2.imread(c).astype(np.float32)
    if hasattr(B, "scene"):
        # a background simple enough to make again from what is around it
        old, bg = bg, B.scene(p, a, bg, room)
        clear |= ni.binary_dilation((np.abs(bg - old).max(-1) > 2) & ~room, iterations=2)
    cv2.imwrite(f"{B.O}room{p}.png", bg.astype(np.uint8))
    ear = getattr(B, "EARAT", {}).get(p, at)
    ears = P([tuple(v) for v in put(B.EARS[0], ear)]) | C(B.EARS[1])
    ears &= ~P(getattr(B, "CHINKS", {}).get(p, []))
    clear &= ~(ears & ~H | friends | brows)
    if getattr(B, "WORN", False):
        # clothes are never background
        clear &= ~(ni.binary_dilation(P(B.BODY[p])) & ni.binary_opening(B.cloth(h, s, v)))
    ears = ears & (B.tan(h, s, v) | line) if not hasattr(B, "EARLINES") else ears
    if hasattr(B, "SOLID"):
        # no wisps of the field around a small ear
        ears = ni.binary_opening(ears, iterations=2)
    keep = ears | P(B.HANDS.get(p, []))
    for q, _ in B.TOUCH.get(p, []):
        keep &= ~P(q)
    patch = P(getattr(B, "SKIN", {}).get(p, []))
    keep &= ~patch
    # the ear on the far side stays, but hair may cover it
    behind = P(getattr(B, "FAREAR", {}).get(p, []))
    keep |= behind
    out = a.astype(np.float32)
    over = lambda m, x, b=0.7: out * (1 - soft(m, b)[..., None]) + x * soft(m, b)[..., None]
    keep &= cv2.absdiff(a, bg.astype(np.uint8)).max(-1) > 18
    if hasattr(B, "sky"):
        keep = ni.binary_opening(keep & ~B.sky(p, h, s, v))
    if hasattr(B, "pale"):
        keep &= ~B.pale(h, s, v)
    if getattr(B, "WORN", False):
        keep |= P(B.HANDS.get(p, []))
    inside = ni.binary_dilation(P(face(B, p)) | P(B.BODY[p]) | friends, iterations=3)
    # soft toward the room, but never into the face
    far = soft(clear & ~keep, 2) * (1 - soft(P(face(B, p)) & B.tan(h, s, v) & ~grow(1)))
    out = out * (1 - far[..., None]) + bg * far[..., None]
    edge = grow(4)
    if getattr(B, "FIRM", False):
        # clothes right beside the hair keep their edge
        edge &= ~P(B.BODY[p]) | grow(1)
    out = over((edge | grow(9) & ~inside) & ~line & ~keep & ~brows, bg)
    # skin: what shows of the face, spread upward
    f = a.astype(np.float64)
    tan = B.tan(h, s, v)
    x, y = put(B.BASE_AT, at).astype(int)
    r = int(14 * k)
    base = np.median(f[y - r : y + r, x - r : x + r].reshape(-1, 3), 0)
    away, like = getattr(B, "SEEN", (14, 16))
    seen = tan & ~grow(int(away * k)) & P(face(B, p)) & (np.abs(f - base).max(-1) < like)
    g = soft(seen, 14 * k)
    skin = np.dstack([soft(f[..., i] * seen, 14 * k) for i in range(3)])
    if hasattr(B, "FAR"):
        # the back of the head goes on from the nearest cheek, not from the middle of the face
        w = soft(seen, 45 * k) + 1e-4
        wide = np.dstack([soft(f[..., i] * seen, 45 * k) for i in range(3)]) + 1e-4 * base
        skin = (skin + 0.05 * wide / w[..., None]) / (g + 0.05)[..., None]
    else:
        skin = (skin + 0.05 * base) / (g + 0.05)[..., None]
    d = ni.distance_transform_edt(S)
    e = np.exp(-((d / (26 * k)) ** 1.5))[..., None]
    skin = skin * (1 - e * np.array(getattr(B, "EDGE", (0.10, 0.075, 0.03))))
    if hasattr(B, "GRAIN"):
        skin = skin + felt(sh, B.GRAIN, k, p)[..., None]
    if getattr(B, "WEAVE", False):
        skin = skin + weave(f, seen, S, k, at)
    if hasattr(B, "scribble"):
        skin = B.scribble(p, skin, S, k)
    # brows too pale to stand out: all that is in their outlines stays
    pale = brows & getattr(B, "BROWS", False)
    lashes = ~H & ~tan & ~grow(3) | brows
    wipe = P(getattr(B, "WIPE", {}).get(p, []))
    lashes &= ~(C(B.FOREHEAD) | wipe | clear) | brows
    if hasattr(B, "EYES"):
        lashes &= C(B.EYES) | brows
    # brows and lids: dark pieces of their own, not crumbs of hair
    part, _ = ni.label(lashes & (v < B.INKV))
    size = np.bincount(part.ravel())
    size[0] = 0
    lashes &= ni.binary_dilation(size[part] > 90 * k * k, iterations=2) | pale
    near = S & (grow(max(int(B.SHADE * k), getattr(B, "LEAST", 0))) | C(B.FOREHEAD) | wipe) | patch
    # with FAR the skin goes on under an ear, whose soft edge then shows no wall
    near &= ~keep | hasattr(B, "FAR")
    lashes &= ~patch
    brow = np.clip((B.INKV - v) / 60.0, 0, 1) * (lashes & (~grow(1) | pale & ~H))
    fresh = near & ~(lashes & (v > B.INKV))
    if hasattr(B, "FEATHER"):
        # the new skin runs softly into the old, but not over the edge of the head
        neat = getattr(B, "NEAT", False)
        head = S | P(face(B, p)) & ~(neat & H) | patch
        m = (soft(fresh, B.FEATHER * k) / np.maximum(soft(head, B.FEATHER * k), 0.05)).clip(0, 1)
        m = np.maximum(m * soft(head, 1.0), soft(patch & fresh, 1.0) * getattr(B, "PATCH", 1))[
            ..., None
        ]
        if neat:
            # nor over the brows
            m *= (
                1
                - soft(ni.binary_dilation(brows & (v < getattr(B, "BROWV", 135)) & ~H), 0.7)[
                    ..., None
                ]
            )
        out = out * (1 - m) + skin * m
    else:
        out = over(fresh, skin, 1.0)
    # the line around the head, under ears and hands
    ink = np.zeros((*sh, 4), np.uint8)
    sf = skia.Surface(ink, colorType=skia.kBGRA_8888_ColorType)
    pen = skia.Paint(AntiAlias=True, Color=col(B.LINE), Style=skia.Paint.kStroke_Style)
    # a thin line is soft in the painting, so no thinner than the book's own
    pen.setStrokeWidth(max(B.WIDTH * k, getattr(B, "THIN", 0)))
    pen.setStrokeCap(skia.Paint.kRound_Cap)
    sk = skia.Path()
    sk.addPoly([skia.Point(float(x), float(y)) for x, y in skull], False)
    sf.getCanvas().drawPath(sk, pen)
    al = ink[..., 3:].astype(np.float32) / 255 * (1 - soft(keep)[..., None])
    out = out * (1 - al) + np.float32([int(B.LINE[i : i + 2], 16) for i in (4, 2, 0)]) * al
    out = out * (1 - brow[..., None]) + a * brow[..., None]
    out = over(ni.binary_erosion(keep), a) if keep.any() else out
    out = over(ni.binary_erosion(friends), a) if friends.any() else out
    ink[:] = 0
    sf = skia.Surface(ink, colorType=skia.kBGRA_8888_ColorType)
    for q in B.EARTOPS + B.JAW.get(p, []):
        sk = skia.Path()
        q = spline([tuple(v) for v in put(np.array(q, float), ear)])
        sk.addPoly([skia.Point(float(x), float(y)) for x, y in q], False)
        sf.getCanvas().drawPath(sk, pen)
    al = ink[..., 3:].astype(np.float32) / 255
    out = out * (1 - al) + np.float32([int(B.LINE[i : i + 2], 16) for i in (4, 2, 0)]) * al
    if getattr(B, "RINGED", False):
        # the line over the ear goes along in front of the hair
        keep = keep | (al[..., 0] > 0.5) | patch
    for q, (x, y) in B.TOUCH.get(p, []):
        out = over(P(q), np.median(out[y - 2 : y + 3, x - 2 : x + 3].reshape(-1, 3), 0))
    ink[:] = 0
    sf = skia.Surface(ink, colorType=skia.kBGRA_8888_ColorType)
    for q in getattr(B, "LINES", {}).get(p, []):
        # clothes can have lines of their own color
        cloth = isinstance(q[0], str)
        pen.setColor(col(q[0] if cloth else B.LINE))
        sk = skia.Path()
        q = spline(q[1:] if cloth else q)
        sk.addPoly([skia.Point(float(x), float(y)) for x, y in q], False)
        sf.getCanvas().drawPath(sk, pen)
    al = ink[..., 3:].astype(np.float32) / 255
    out = out * (1 - al) + ink[..., :3] * al
    return out.clip(0, 255).astype(np.uint8), S, keep & ~behind, base


def skinmask(B, p, b):
    sh = b.shape[:2]
    P = lambda q: poly(q, sh)
    h, s, v = hsv(b)
    where = P(face(B, p)) | P(B.REACH.get(p, []))
    where |= cv2.imread(f"{B.O}S{p}.png", 0) > 90
    where |= P([tuple(q) for q in put(B.EARS[0], getattr(B, "EARAT", {}).get(p, B.AT[p]))])
    if hasattr(B, "limbs"):
        # face, arms and legs, found by the ink around them
        where = B.limbs(p, b) | P(B.REACH.get(p, []))
    never = P(B.NOTSKIN.get(p, []))
    m = B.tan(h, s, v) & where & ~(never & (B.tongue(h, s, v) if hasattr(B, "tongue") else True))
    if hasattr(B, "EYED"):
        hands = P(B.HANDS.get(p, []))
        m &= ~(P(B.EYED[p]) & ~hands & B.glint(h, s, v))
        for q in B.KEEP[p]:
            # a brow is darker or grayer than the skin around it
            q = P([q]) & ~hands
            m &= ~(q & ((v < 0.76 * np.percentile(v[q], 92)) | (s < 100)))
    m = ni.binary_opening(m)
    if hasattr(B, "rind"):
        # skin so deep in shade that its color says little, around the face, neck and hands
        edge = P(face(B, p)) | P(
            B.NECK[p] + B.HANDS.get(p, []) + getattr(B, "FAREAR", {}).get(p, [])
        )
        edge = ni.binary_dilation(edge, iterations=4)
        eyes = B.EYES.mean(0) + (B.EYES - B.EYES.mean(0)) * 0.82
        edge &= ~poly([tuple(q) for q in put(eyes, B.AT[p])], sh) & ~never
        m |= edge & B.rind(h, s, v)
    # limbs traced so well that all in them but the clothes is skin
    if hasattr(B, "SOLID"):
        m |= P(B.SOLID.get(p, [])) & ~B.cloth(h, s, v)
    # skin so bright beside a lamp that its color looks like the lamp's
    m |= P(getattr(B, "BRIGHT", {}).get(p, [])) & (v > 150) & (h < 25) & ~never
    lab, _ = ni.label(m)
    z = np.bincount(lab.ravel())
    z[0] = 0
    if hasattr(B, "FAR"):
        # no rim of the wall, which would light up around fair skin
        z[~np.isin(np.arange(len(z)), lab[ni.binary_erosion(where, iterations=3)])] = 0
        lab[~ni.binary_erosion(where)] = 0
    m = soft(ni.binary_closing(z[lab] > min(40, 40 * np.hypot(*B.AT[p][:2]) ** 2)))
    cv2.imwrite(f"{B.O}deep{p}.png", (m * 255).astype(np.uint8))
    if getattr(B, "INKED", False):
        # brown lines on brown skin stay as they are, or fair skin turns them into dashes; on
        # darker skin they darken with it (deep)
        n = int(9 * np.hypot(*B.AT[p][:2])) * 2 + 1
        rise = cv2.medianBlur(b.max(-1), n).astype(float) - b.max(-1)
        if hasattr(B, "THREAD"):
            # only what is thin: a shadow under the chin or on an arm is skin
            n = max(3, int(B.THREAD * np.hypot(*B.AT[p][:2])) // 2 * 2 + 1)
            e = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
            thin = cv2.morphologyEx(b.max(-1), cv2.MORPH_BLACKHAT, e).astype(float)
            rise = np.minimum(rise, thin)
        rise[P(getattr(B, "PLAIN", {}).get(p, []))] = 0
        if hasattr(B, "INKS"):
            # only beside real ink: the grain of the paper is skin
            rise[~ni.binary_dilation(b.max(-1) < B.INKS, iterations=2)] = 0
        if hasattr(B, "LINED"):
            # only the one real line in each place, not the fibers around it
            line = np.zeros(sh, bool)
            for q in B.LINED[p]:
                lab, _ = ni.label((rise > 14) & P([q]))
                z = np.bincount(lab.ravel())
                z[0] = 0
                line |= lab == z.argmax()
            rise[~ni.binary_dilation(line)] = 0
        m = m * (1 - np.clip((rise - 8) / 14, 0, 1))
    return np.float32(m)


def toned(B, p, b, t):
    """The page with the child's skin in a tone, and the mask it used."""
    places = getattr(B, "PLACES", {})
    x, y = places[p] if p in places else put(B.BASE_AT, B.AT[p]).astype(int)
    base = np.median(b[y - 8 : y + 8, x - 8 : x + 8].reshape(-1, 3), 0)
    dark = sum(int(TONES[t][i : i + 2], 16) for i in (0, 2, 4)) < base.sum() + 20
    f = f"{B.O}{'deep' if dark else 'skin'}{p}.png"
    m = cv2.imread(f if os.path.exists(f) else f"{B.O}skin{p}.png", 0)
    tone = TONES[t]
    if hasattr(B, "LIGHTING"):
        # a tone as it looks in this book's light
        rgb = [int(tone[i : i + 2], 16) * q for i, q in zip((0, 2, 4), B.LIGHTING)]
        tone = "".join(f"{round(q):02x}" for q in rgb)
    return recolor(b, m.astype(np.float32) / 255, tone, base, getattr(B, "WARM", 0)), m


def pieces(B, p, b, m, keep):
    """Who the hair behind falls behind, what stands before it, and ears and hands."""
    sh = b.shape[:2]
    near = poly(B.NEAR.get(p, []), sh)
    head = ni.binary_fill_holes(poly(face(B, p), sh) | (cv2.imread(f"{B.O}S{p}.png", 0) > 90))
    if hasattr(B, "limbs"):
        # no farther than the ink around the face
        head &= ni.binary_dilation(ni.binary_fill_holes(B.limbs(p, b)), iterations=4)
    room = cv2.imread(f"{B.O}room{p}.png")
    body = poly(B.BODY[p], sh)
    if hasattr(B, "cloth"):
        # the traced outline moved to where the color of the clothes ends
        about = ni.binary_dilation(body, iterations=9) & B.cloth(*hsv(b))
        lab, _ = ni.label(ni.binary_opening(about | ni.binary_erosion(body, iterations=9)))
        body = lab == np.bincount(lab[body & (lab > 0)]).argmax()
        body |= poly(getattr(B, "RIMS", {}).get(p, []), sh)
        # smooth, and out to the end of its line
        n = max(1, round(3 * np.hypot(*B.AT[p][:2])))
        body = ni.binary_dilation(
            soft(ni.binary_closing(body, iterations=3), 2) > 0.5, iterations=n
        )
        kid = head & (cv2.absdiff(b, room).max(-1) > 30) | body
    else:
        other = cv2.absdiff(b, room).max(-1)
        kid = head & (other > (40 if getattr(B, "FIRM", False) else 14)) | body & (other > 14)
    whole = ni.binary_erosion(ni.binary_fill_holes(ni.binary_closing(kid, iterations=2)))
    if hasattr(B, "sky"):
        sky = ni.binary_dilation(B.sky(p, *hsv(b)))
        whole = ni.binary_opening(ni.binary_fill_holes(whole & ~sky))
    if hasattr(B, "pale"):
        whole &= ~(poly(B.HANDS.get(p, []), sh) & B.pale(*hsv(b)))
    if getattr(B, "FIRM", False):
        # the ink around the child stays in front of the hair behind
        rim = ni.binary_dilation(head | body, iterations=3)
        ink = rim & (b.max(-1) < 130) & (cv2.absdiff(b, room).max(-1) > 40)
        ink &= ni.binary_dilation(whole, iterations=5)
        whole |= ink if hasattr(B, "cloth") else ni.binary_dilation(ink)
    whole |= poly(getattr(B, "FULL", {}).get(p, []), sh)
    hero = whole | keep | near | (m > 0.5)
    for name, q in ("hero", hero), ("near", near), ("hand", keep & ~near):
        cv2.imwrite(f"{B.O}{name}{p}.png", (soft(q) * 255).astype(np.uint8))


def limb(B, p):
    """A page with an arm or a leg of the child, but no head: only its skin changes."""
    a = cv2.imread(B.B % p)
    cv2.imwrite(f"{B.O}bald{p}.png", a)
    m = B.limbs(p, a) & B.tan(*hsv(a))
    if hasattr(B, "rind"):
        # and the light along its edge
        m |= poly(B.NECK[p], a.shape[:2]) & B.rind(*hsv(a))
    m = soft(m)
    cv2.imwrite(f"{B.O}skin{p}.png", (m * 255).astype(np.uint8))


def make(B, pages):
    os.makedirs(B.O, exist_ok=True)
    for p in pages:
        if p in getattr(B, "PLACES", {}):
            limb(B, p)
            continue
        o, S, keep, _ = bald(B, p)
        cv2.imwrite(f"{B.O}bald{p}.png", o)
        cv2.imwrite(f"{B.O}S{p}.png", S.astype(np.uint8) * 255)
        m = skinmask(B, p, o)
        cv2.imwrite(f"{B.O}skin{p}.png", (m * 255).astype(np.uint8))
        pieces(B, p, o, m, keep)


# --- hair -------------------------------------------------------------------------------------
PEN = hair.Sheet
Z = 2
SIDE = 1200


class Hair:
    """The dinosaur book's hairstyles, bent to fit a book's own head and drawn with its own pen."""

    def __init__(self, B):
        self.B = B
        q = np.array(B.FIT, float)
        at = fit(DINO, q)
        self.k = np.hypot(*at[:2])
        bend = RBFInterpolator(DINO, q - put(DINO, at), smoothing=B.BEND, kernel="linear")

        def warp(xy):
            xy = np.asarray(xy, float)
            c = np.array([440.0, 520.0])
            far = np.linalg.norm(xy - c, axis=-1)
            fade = np.clip(1.6 - far / 420, 0.25, 1)[:, None]
            return self.inside(put(xy, at) + bend(xy) * fade)

        self.warp = warp

    def inside(self, q):
        """Hair in a round helmet, pressed along the glass where it is too long."""
        if not hasattr(self.B, "GLASS"):
            return q
        x, y, r = self.B.GLASS
        d = np.linalg.norm(q - (x, y), axis=-1)
        near = r * 0.7
        held = near + (r - near) * np.tanh(np.maximum(d - near, 0) / (r - near))
        k = np.where(d > near, held / np.maximum(d, 1), 1)
        return (q - (x, y)) * k[..., None] + (x, y)

    def one(self, q):
        return self.warp([q])[0]

    def aside(self, q):
        """Curls beside the far eye, moved off it on a head that is turned more than the dinosaur book's."""
        q = np.array(q, float)
        q[:, 0] += (
            getattr(self.B, "ASIDE", 0) * (q[:, 0] > 590) * np.clip((q[:, 1] - 440) / 90, 0, 1)
        )
        # and beside the jaw, no lower than the book wants
        lows = np.broadcast_to(getattr(self.B, "LOW", 1), 2)
        for side, y, k in ((q[:, 0] < 420), 590, lows[0]), ((q[:, 0] > 590), 540, lows[1]):
            low = side & (q[:, 1] > y)
            q[low, 1] = y + (q[low, 1] - y) * k
        return q

    def draw(self, style):
        me = self
        me.style = style
        plain = hair.path

        class Sheet(hair.Sheet):
            def __init__(s):
                s.s = skia.Surface(SIDE * Z, SIDE * Z)
                s.c = s.s.getCanvas()
                s.c.clear(0)
                s.c.scale(Z, Z)
                s.c.translate(0, me.B.DOWN)
                s.r = np.random.RandomState(4)

            def fill(s, p, top, bot, deep=1.0):
                a, b = me.one((560, top)), me.one((420, bot))
                shades = [col(q) for q in me.B.SHADES]
                g = skia.GradientShader.MakeLinear(
                    [skia.Point(*map(float, a)), skia.Point(*map(float, b))],
                    shades,
                    [0, 0.28, 0.6, 1],
                )
                s.c.drawPath(p, skia.Paint(AntiAlias=True, Shader=g))

            def rim(s, p, w=26, a=0.55):
                PEN.rim(s, p, w * me.k, a * me.B.RIM)

            def ink(s, p, w=4.4):
                if style == "braids" and w < 4.2:
                    # finer lines in thin braids, or no hair shows between them
                    w *= getattr(me.B, "PLAIT", 1)
                PEN.ink(s, p, me.B.WIDTH * getattr(me.B, "OUTLINE", 1) * w / 4.4)

            def strands(
                s, clip, curves, shine=(0.22, 0.42), n=1.0, lines=1.0, dash=(0.06, 0.17), fat=1.0
            ):
                PEN.strands(s, clip, curves, shine, n * me.B.SHINE, lines * me.B.STRANDS, dash, fat)

            def tie(s, m, w):
                x, y = me.one(m)
                thin = 0.6 if hasattr(me.B, "PLAIT") else 1
                me.band(s, x, y, 0, w * 0.42 * me.k * thin, 9 * me.k)

            def curly(s, ring, fillpoly, r0, r1, top, bot, front=()):
                k = me.k
                ring = me.warp(me.aside(ring))
                p = plain(me.warp(me.aside(fillpoly)))
                cs = []
                d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
                x = 0
                while x < d[-1]:
                    r = s.r.uniform(r0, r1) * k
                    cs.append((*[np.interp(x, d, ring[:, i]) for i in (0, 1)], r))
                    x += r * 1.35
                front = [(*me.one(me.aside([q[:2]])[0]), q[2] * k) for q in front]
                for x, y, r in [*cs, *front]:
                    c = skia.Path()
                    c.addCircle(float(x), float(y), float(r))
                    p = skia.Op(p, c, skia.PathOp.kUnion_PathOp)
                a, b = me.one((600, top)), me.one((400, bot))
                shades = [col(q) for q in me.B.SHADES]
                g = skia.GradientShader.MakeLinear(
                    [skia.Point(*map(float, a)), skia.Point(*map(float, b))],
                    shades,
                    [0, 0.28, 0.6, 1],
                )
                s.c.drawPath(p, skia.Paint(AntiAlias=True, Shader=g))
                PEN.rim(s, p, 30 * k, 0.5 * me.B.RIM)
                s.c.save()
                s.c.clipPath(p, skia.ClipOp.kIntersect, True)
                me.coils(s, p, 34 * k)
                s.c.restore()
                s.ink(p, 4.6)
                return cs

        old = hair.path, hair.Sheet, hair.INK
        hair.path = lambda xy, close=True: plain(me.warp(xy), close)
        hair.Sheet = Sheet
        if hasattr(me.B, "YARN"):
            hair.Sheet = yarn.sheet(me, SIDE, Z)
        elif hasattr(me.B, "CLAY"):
            hair.Sheet = clay.sheet(me, SIDE, Z)
        elif hasattr(me.B, "CLOTH"):
            hair.Sheet = cloth.sheet(me, SIDE, Z)
        elif hasattr(me.B, "CRAYON"):
            hair.Sheet = crayon.sheet(me, Sheet, Z)
        elif hasattr(me.B, "SCRATCH"):
            hair.Sheet = scratch.sheet(me, Sheet, Z)
        hair.INK = me.B.INK
        try:
            back, front = {**hair.STYLES, "puffs": self.puffs, "long": self.long}[style]()
        finally:
            hair.path, hair.Sheet, hair.INK = old
        return back, front

    def coils(self, s, p, step):
        """Loose C-shaped curls, light and dark, drawn with the book's pen."""
        x0, y0, x1, y1 = p.getBounds()
        r = np.random.RandomState(9)
        for j, y in enumerate(np.arange(y0, y1, step * 0.74)):
            for x in np.arange(x0 + (j % 2) * step / 2, x1, step):
                if r.rand() < 0.1:
                    continue
                a, b = x + r.uniform(-0.3, 0.3) * step, y + r.uniform(-0.26, 0.26) * step
                k, u = step * r.uniform(0.26, 0.44), r.uniform(-1.0, 1.0)
                high = 1 - np.clip((b - y0) / (y1 - y0), 0, 1)
                for t0, t1, c, w, al in (
                    (-2.7, r.uniform(-0.8, 0.2), hair.LIT, 0.13, 0.35 + 0.4 * high),
                    (0.3, 2.4, hair.INK, 0.085, 0.45),
                ):
                    t = np.linspace(t0, t1, 18) + u
                    q = np.stack([a + k * np.cos(t), b + k * np.sin(t)], 1)
                    pen = skia.Paint(
                        AntiAlias=True, Color=col(c, al), Style=skia.Paint.kStroke_Style
                    )
                    pen.setStrokeWidth(step * w)
                    pen.setStrokeCap(skia.Paint.kRound_Cap)
                    pt = skia.Path()
                    pt.addPoly([skia.Point(float(m), float(n)) for m, n in q], False)
                    s.c.drawPath(pt, pen)

    def band(self, s, x, y, turn, w, h):
        if hasattr(self.B, "CLAY") or hasattr(self.B, "CLOTH"):
            return s.band(x, y, turn, w, h)
        s.c.save()
        s.c.translate(float(x), float(y))
        s.c.rotate(turn)
        box = skia.Rect.MakeLTRB(-w, -h, w, h)
        s.c.drawRoundRect(box, h, h, skia.Paint(AntiAlias=True, Color=col(self.B.BAND[0])))
        pen = skia.Paint(AntiAlias=True, Color=col(self.B.BAND[1]), Style=skia.Paint.kStroke_Style)
        pen.setStrokeWidth(self.B.WIDTH * 0.75)
        s.c.drawRoundRect(box, h, h, pen)
        s.c.restore()

    def long(self):
        """Long hair, parted, tucked behind the ears and down to the chest."""
        b = hair.Sheet()
        B = [(214, 480), (200, 600), (192, 720), (184, 800), (204, 846), (246, 838), (270, 862, 1)]
        B += [(330, 846), (420, 830), (520, 820), (600, 806), (664, 776), (690, 690), (684, 560)]
        p = hair.path(spline(B + [(640, 430), (430, 380)], True))
        b.fill(p, 200, 640)
        b.rim(p, 46)
        b.ink(p)
        s = hair.Sheet()
        c = (486, 300)
        L = [
            (484, 392, 1),
            (486, 340),
            (480, 290),
            (488, 272, 1),
            (424, 270),
            (340, 290),
            (274, 332),
        ]
        L += [(228, 394), (206, 470), (198, 560), (190, 660), (184, 740), (194, 800), (222, 836, 1)]
        I = [(254, 796), (274, 730), (268, 670), (262, 620), (266, 590), (300, 556), (330, 510)]
        I += [(364, 464), (420, 428)]
        R = [
            (484, 392, 1),
            (486, 340),
            (482, 290),
            (488, 272, 1),
            (552, 274),
            (610, 302),
            (654, 356),
        ]
        R += [(676, 430), (684, 520), (690, 620), (694, 700), (684, 766), (662, 800, 1)]
        J = [
            (640, 762),
            (630, 700),
            (628, 640),
            (630, 580),
            (630, 530),
            (614, 486),
            (586, 448),
            (540, 414),
        ]
        gl = [[c, (420, 330), (360, 390), (310, 490), (272, 580), (268, 700)]]
        gl += [[c, (380, 300), (280, 380), (236, 500), (224, 640), (222, 830)]]
        gl += [[c, (360, 286), (250, 370), (212, 480), (200, 640), (190, 760)]]
        gr = [[c, (560, 370), (616, 450), (632, 540), (640, 690)]]
        gr += [[c, (590, 320), (660, 420), (676, 560), (680, 740)]]
        for o, i, g, n in ((L, I, gl, 40), (R, J, gr, 26)):
            p = hair.path(spline(o + i, True))
            s.fill(p, 262, 780)
            s.rim(p, 24)
            s.strands(p, hair.between(g, n), (0.16, 0.3))
            s.ink(p)
        return b.done(), s.done()

    def puffs(self):
        s = hair.Sheet()
        for x, y, r in ((214, 330, 92), (640, 268, 86)):
            t = np.linspace(0, 2 * np.pi, 60)
            q = np.stack([x + r * np.cos(t), y + r * 0.95 * np.sin(t)], 1)
            s.curly(q, q, 24, 32, y - r, y + r)
        c = (440, 318)
        L = [(250, 640, 1), (226, 572), (215, 500), (228, 440), (254, 390), (300, 345), (360, 316)]
        L += [(440, 304), (520, 312), (580, 336), (626, 384), (650, 440), (652, 495), (638, 546, 1)]
        I = [(624, 525), (614, 498), (594, 470), (550, 444), (490, 434), (430, 440), (374, 460)]
        I += [(334, 500), (314, 545), (300, 604, 1), (276, 622)]
        p = hair.path(spline(L + I, True))
        s.fill(p, 290, 640)
        s.rim(p, 24)
        g = [[(240, 392), (250, 460), (262, 580)], [(258, 372), (300, 420), (318, 520)]]
        g += [[(280, 350), (360, 380), (400, 448)]]
        s.strands(p, hair.between(g, 26), (0.2, 0.6), 0.8)
        g = [[(610, 330), (640, 420), (644, 540)], [(596, 326), (610, 390), (616, 480)]]
        g += [[(570, 320), (540, 370), (500, 430)]]
        s.strands(p, hair.between(g, 26), (0.2, 0.6), 0.8)
        s.ink(p)
        for x, y, turn in ((272, 372, -42), (598, 334, 38)):
            x, y = self.one((x, y))
            self.band(s, x, y, turn, 30 * self.k, 11 * self.k)
        return None, s.done()

    def glasses(self, p=None):
        """The glasses, or those of a page whose head needs other arms."""
        wide = getattr(self.B, "FRAMES", self.B.WIDTH)
        arms = getattr(self.B, "ARMSAT", {}).get(p, self.B.ARMS)
        if hasattr(self.B, "CLAY"):
            s = clay.sheet(self, SIDE, Z)()
            return clay.glasses(s, self.B.LENSES, arms, wide)
        sf = skia.Surface(SIDE * Z, SIDE * Z)
        c = sf.getCanvas()
        c.clear(0)
        c.scale(Z, Z)
        c.translate(0, self.B.DOWN)

        def pen(q, w, al=1.0):
            k = skia.Paint(AntiAlias=True, Color=col(q, al), Style=skia.Paint.kStroke_Style)
            k.setStrokeWidth(w)
            k.setStrokeCap(skia.Paint.kRound_Cap)
            return k

        lens = self.B.LENSES
        for q, w in (("1c2450", wide * 2.1), ("3f5fa8", wide * 1.15)):
            for arm in arms:
                pt = skia.Path()
                pt.addPoly([skia.Point(float(x), float(y)) for x, y in spline(arm)], False)
                c.drawPath(pt, pen(q, w))
            for x, y, rx, ry in lens:
                c.drawOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry), pen(q, w * 1.1))
        for x, y, rx, ry in lens:
            box = skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry)
            c.drawOval(box, skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, 24)))
            c.drawArc(box.makeInset(1, 1), 195, 60, False, pen("a9c1f2", wide * 0.45))
        return sf.toarray(colorType=skia.kBGRA_8888_ColorType).copy()


CURLY = "puffs", "curls", "big"


def tinted(B, both, st, c):
    """A style's two drawings, behind and in front, in one hair color."""
    hair.COLORS = {**hair.COLORS, **getattr(B, "COLORS", {})}
    back, front = [None if i is None else hair.tint(i, c, st in CURLY) for i in both]
    return [back, seated(B, front) if hasattr(B, "SEAT") else front]


def seated(B, im):
    """Hair with the soft shadow it throws on the face, so it lies on the head and not in front of it."""
    head = np.zeros(im.shape[:2], np.uint8)
    for q in (np.vstack([B.SKULL, B.UNDER]), B.HEAD):
        cv2.fillPoly(head, [np.int32((q + (0, B.DOWN)) * Z)], 1)
    head = soft(cv2.erode(head, np.ones((7, 7))), 2)
    a = im[..., 3].astype(np.float32) / 255
    k = np.hypot(*fit(DINO, np.array(B.FIT, float))[:2])
    low = cv2.warpAffine(a, np.float32([[1, 0, 0], [0, 1, 14 * k * Z]]), a.shape[::-1])
    under = soft(low, 9 * k * Z) * head * B.SEAT * (1 - a)
    both = a + under
    c = im[..., :3] * a[..., None] + np.float32([38, 44, 96]) * under[..., None]
    c /= np.maximum(both, 1e-3)[..., None]
    return np.dstack([c, both * 255]).clip(0, 255).astype(np.uint8)


def layer(im, at, sh, down=0):
    """A drawing moved to a page's head, premultiplied."""
    q = im.astype(np.float32)
    q[..., :3] *= q[..., 3:] / 255
    a, b, x, y = at
    M = [[a / Z, b / Z, x - b * down], [-b / Z, a / Z, y - a * down]]
    # softer first the smaller it gets, or fine strokes break into dots
    q = cv2.GaussianBlur(q, (0, 0), max(0.7, 0.35 / np.hypot(a, b)))
    return cv2.warpAffine(q, np.float32(M), sh[::-1], flags=cv2.INTER_AREA)


if __name__ == "__main__":
    sys.path.insert(0, ".")
    book = importlib.import_module(sys.argv[1])
    make(book, list(map(int, sys.argv[2:])) or book.PAGES)
