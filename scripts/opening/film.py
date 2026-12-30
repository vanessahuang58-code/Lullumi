"""Films the 3D figures of figures.py, moment by moment, for the opening and the star game.

Usage: python scripts/opening/film.py [samples]. Needs `pip install bpy pillow numpy scipy`.
Makes in assets/brand/opening/: kid-moves, pair-moves and star-moves (.webp), sheets of moments, six
to a row, in the order below, and stills: kid (the first moment), striding, leaping and star.
src/opening/clips.ts gets where each clip starts. Never edit any of these by hand.
"""

import math
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.interpolate import PchipInterpolator

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "assets/brand/opening"
COLUMNS = 6
STAR = 1.25
# The kid is this much smaller than in figures.py. Hand in hand, the star's point and the kid's hand
# are in the middle, and the star's own middle is this high.
SMALL, STAR_HIGH = 0.76, 2.54

mix = lambda a, b, s: a + (b - a) * s
ease = lambda s: s * s * (3 - 2 * s)
wave = lambda turns: math.sin(turns * math.tau)


def between(a, b, s):
    """Halfway poses: numbers and nested tuples of numbers."""
    if isinstance(a, tuple):
        return tuple(between(x, y, s) for x, y in zip(a, b))
    return mix(a, b, s)


def pose(**changes):
    return {
        "hands": ((-1.32, -0.12, 2.10), (1.36, -0.12, 2.24)),
        "feet": ((-0.37, -0.02, 0.86), (0.37, -0.02, 0.86)),
        "toes": ((-10, 0), (10, 0)),
        **dict(yaw=0, lean=0, roll=0, nod=0, look=0, tilt=0, lift=0, squash=1, face=0, blink=0),
        **changes,
    }


def blend(a, b, s):
    return {key: between(a[key], b[key], s) for key in a}


def running(phase):
    """A bouncy run to the right; a foot lands at 0 and the other one at 0.5."""
    feet, toes, hands = [], [], []
    for n, side in enumerate((-1, 1)):
        a = (phase + n / 2) * math.tau
        ahead, up = math.cos(a), max(0, -math.sin(a))
        feet.append((side * 0.33, -0.52 * ahead - 0.05, 0.90 + 0.30 * up + 0.24 * max(0, -ahead)))
        # The toes point down as a foot pushes off behind, and come up again for the landing.
        toes.append((0, -6 * max(0, ahead) + 40 * max(0, -ahead) + 22 * up))
        # Each arm swings with the other side's leg.
        hands.append((side * 0.92, 0.62 * ahead - 0.18, 2.02 + 0.30 * abs(ahead) + 0.12 * max(0, -ahead)))
    return pose(
        feet=tuple(feet), toes=tuple(toes), hands=tuple(hands), yaw=40, lean=11,
        roll=8 * wave(phase), look=16, nod=-8 - 7 * math.cos(2 * phase * math.tau), tilt=9 * wave(phase - 0.1), face=1,
    )  # fmt: skip


FLYING = pose(
    hands=((-0.98, 0.1, 1.72), (1.16, -0.14, 3.42)),
    feet=((-0.24, 0.10, 0.80), (0.30, 0.04, 0.86)),
    toes=((-6, 42), (6, 36)),
    yaw=180, lean=5, nod=-10, face=1,
)  # fmt: skip
HIGH = pose(
    hands=((-1.30, -0.2, 3.02), (1.30, -0.2, 3.02)),
    feet=((-0.42, -0.30, 1.10), (0.42, -0.30, 1.10)),
    toes=((-16, 26), (16, 26)),
    nod=-7, face=1,
)  # fmt: skip
CROUCH = pose(
    hands=((-1.02, 0.42, 1.72), (1.02, 0.42, 1.72)),
    feet=((-0.42, -0.10, 1.04), (0.42, -0.10, 1.04)),
    lean=13, nod=-14, lift=-0.18, face=1,
)  # fmt: skip
TOGETHER = pose(hands=((-1.30, -0.16, 2.62), (1.36, -0.12, 2.24)), face=1)


def flying(phase):
    kick = 0.13 * wave(phase)
    return {
        **FLYING,
        "feet": ((-0.24, 0.10 + kick, 0.80), (0.30, 0.04 - kick, 0.86)),
        "roll": 2.5 * wave(phase),
    }


def bouncing(part):
    """From the last step of the run: up high with open arms, down, and into a deep crouch."""
    landed = running(0)
    if part < 0.36:
        return blend(landed, HIGH, ease(part / 0.36))
    if part < 0.5:
        return HIGH
    if part < 0.78:
        return blend(HIGH, pose(face=1), ease((part - 0.5) / 0.28))
    return blend(pose(face=1), CROUCH, ease((part - 0.78) / 0.22))


def launching(part):
    """Out of the crouch, turning to fly away from us."""
    return blend(CROUCH, FLYING, ease(part))


def arriving(part):
    """Turns to face us, the way the two are about to spin, and takes the star's hand without slowing down."""
    return blend(FLYING, TOGETHER, part**1.3)


def spread(count, clip, last=True):
    """`count` moments of a clip; a loop leaves out its last, which is its first."""
    return [clip(n / max(count - 1 if last else count, 1)) for n in range(count)]


KID = {
    "idle": [pose()],
    "turn": spread(4, lambda s: blend(pose(), running(0), 0.2 + 0.7 * ease(s))),
    "run": spread(12, running, last=False),
    "bounce": spread(15, bouncing),
    "launch": spread(6, lambda s: launching(0.15 + 0.85 * s)),
    "fly": spread(4, flying, last=False),
    "arrive": spread(9, arriving),
}


# How far the two have swung around each other, in degrees, at a time in seconds: off at
# once, five times around, a bit too far, and back to where they stop.
TWIRL = ((0, 0), (0.1, -60), (0.25, -210), (0.45, -450), (1.1, -1250), (1.3, -1490), (1.5, -1680), (1.7, -1796), (1.88, -1818), (2.05, -1796), (2.2, -1800))  # fmt: skip
FULL = 1230  # Degrees a second at its fastest.


def twirling(count):
    """The two whirl around each other, hand in hand. Legs, arms, head and the star's points hang on
    loose springs: they trail, fly out as the two speed up, and wobble when they stop. A moment is
    several poses close together where it's fast, for the blur."""
    turned = PchipInterpolator(*zip(*TWIRL))
    end, step = TWIRL[-1][0], 1 / 480

    def spring(pull, stiff, damp):
        """Where something loose is over time, when `pull(t)` is where it's drawn to."""
        at, speed, path = 0.0, 0.0, []
        for n in range(round(end / step) + 1):
            speed += (stiff * (pull(n * step) - at) - damp * speed) * step
            at += speed * step
            path.append(at)
        return lambda t: path[min(round(t / step), len(path) - 1)]

    fast = lambda t: float(turned(t, 1)) / FULL
    out = spring(lambda t: abs(fast(t)), 130, 13)
    legs = spring(lambda t: abs(fast(t)), 85, 8)
    trail = spring(fast, 100, 10)
    head = spring(fast, 60, 9)
    air = spring(lambda t: max(0, abs(fast(t)) - 0.25) / 0.75, 160, 22)

    def at(t):
        o, g, b, h = out(t), legs(t), trail(t), head(t)
        gone = min(1, t / 0.15) * min(1, (end - t) / 0.4)
        kick = 7 * math.sin(t * 7.5) * gone
        feet, toes = [], []
        for side, wide in ((-1, 30), (1, 50)):
            swing = math.radians(wide * g + side * kick)
            back = -0.30 * b + side * 0.16 * math.sin(t * 7.5) * gone
            long = 0.56 - 0.10 * abs(g)
            feet.append((side * 0.33 + long * math.sin(swing), -0.02 + back, 1.42 - long * math.cos(swing)))
            toes.append((side * 10 + 12 * g, 26 * g + side * kick))
        kid = pose(
            hands=((-1.30 - 0.05 * o, -0.16, 2.62 + 0.10 * o), (1.36 + 0.05 * g, -0.12 - 0.42 * b, 2.24 + 0.72 * g + 0.08 * math.sin(t * 6) * gone)),
            feet=tuple(feet), toes=tuple(toes), yaw=-22 * abs(h), lean=6 * b, roll=-16 * o, look=-20 * abs(h), tilt=-7 * o + 6 * (h - b),
            nod=-7 * o, lift=0.10 * o, squash=1 + 0.05 * o - 0.08 * max(0, b), face=1,
        )  # fmt: skip
        star = dict(tilt=8 + 14 * o + 5 * (h - b), yaw=16 * abs(h), swirl=16 * (g - o) - 16 * b, flap=0.42 * b, stretch=1 + 0.08 * o)
        sway = 4 * math.sin(math.radians(float(turned(t)))) * min(1, abs(o))
        return dict(turn=float(turned(t)), sway=sway, apart=0.20 * o, kid=kid, star=star, air=air(t))

    moments = []
    for n in range(count):
        # The last moment is the first one of what follows.
        t = n / count * end
        poses = min(9, max(1, math.ceil(abs(fast(t)) * 9)))
        moments.append([at(min(end, t + k / poses * 0.4 * end / count)) for k in range(poses)])
    return moments


def waving(part, raised=1.0):
    hand = between((1.36, -0.12, 2.24), (1.24 + 0.17 * wave(part), -0.24, 3.0 - 0.07 * abs(wave(part))), raised)
    kid = pose(hands=((-1.30, -0.16, 2.62), hand), tilt=(4 + 2.5 * wave(part)) * raised, roll=1.5 * wave(part) * raised, face=1)
    return [dict(kid=kid, star=dict(tilt=8 + 3 * wave(part) * raised, swirl=5 * wave(part - 0.2) * raised))]


PAIR = {
    "twirl": twirling(60),
    "raise": [waving(0, s) for s in (0.3, 0.75)],
    "wave": spread(10, waving, last=False),
}
SPIN = 24
# The box around the two, in the units of figures.py. It stands on the ground.
WIDE, HIGH = 6.5, 4.6


# --- Rendering, in several Blenders at once ----------------------------------------------------


def shots():
    """Every picture to take: its name, and what to take it of."""
    for clip in KID.values():
        for moment in clip:
            yield "kid", moment
    for clip in PAIR.values():
        for moment in clip:
            yield "pair", moment
    for n in range(SPIN):
        yield "star", n * 360 / SPIN


def render(folder, samples, worker, workers, only):
    import figures
    from mathutils import Matrix  # Blender brings it, so it comes after.

    scene = figures.studio(samples)
    for n, (kind, moment) in enumerate(shots()):
        if n % workers != worker or (only and n not in only):
            continue
        figures.clear()
        scene.cycles.samples = samples
        if kind == "kid":
            figures.kid(**moment)
            figures.shoot(folder / f"{n}.png", pixels=320)
            figures.trace(folder / f"{n}-parts.png")
        elif kind == "star":
            figures.star(yaw=moment, size=STAR)
            figures.shoot(folder / f"{n}.png", middle=(0, 0), size=(3.67, 3.67), pixels=320)
        else:
            # The poses of a blur are laid over each other, so each needs less care.
            scene.cycles.samples = max(8, samples // len(moment))
            middle = Matrix.Translation((0, 0, 2.4))
            for k, one in enumerate(moment):
                figures.clear()
                around = (
                    middle
                    @ Matrix.Rotation(math.radians(one.get("sway", 0)), 4, "Y")
                    @ Matrix.Rotation(math.radians(one.get("turn", 0)), 4, "Z")
                    @ middle.inverted()
                )
                out = one.get("apart", 0) / 2
                view = dict(middle=(0, HIGH / 2), size=(WIDE, HIGH), pixels=512)
                figures.move(figures.star(at=(-1.28 - out, 0, STAR_HIGH), size=STAR, **one["star"]), around)
                figures.shoot(folder / f"{n}.{k}-star.png", **view)
                held = Matrix.Translation((-0.02 + 1.30 * SMALL + out, 0, 2.62 * (1 - SMALL))) @ Matrix.Scale(SMALL, 4)
                figures.move(figures.kid(**one["kid"]), around @ held)
                figures.shoot(folder / f"{n}.{k}.png", **view)
                figures.trace(folder / f"{n}.{k}-parts.png")
        print(n, flush=True)


# --- The sheets --------------------------------------------------------------------------------


# The line around the kid is a little stronger than the ones inside.
INK, OUTER, INNER = (84, 64, 148), 2.1, 1.4


def lit(picture, light, far, strength, tint):
    """Lights the air around `light`; painted in, since an iPhone draws shadows on moving pictures badly."""
    pixels = np.asarray(picture, float) / 255
    alpha = pixels[..., 3:]
    glow = np.clip(ndimage.gaussian_filter(light, far) * strength, 0, 1)[..., None]
    both = alpha + glow * (1 - alpha)
    colors = (pixels[..., :3] * alpha + np.array(tint) / 255 * glow * (1 - alpha)) / np.maximum(both, 1e-3)
    return Image.fromarray((np.dstack([colors, both]) * 255).clip(0, 255).astype("uint8"))


def warm(picture, star, scale):
    return lit(picture, np.asarray(star, float)[..., 3] / 255, 20 * scale, 1.45, (255, 158, 48))


def outlined(picture, parts, thin=1.0):
    """Inks a line wherever two parts of the kid meet, and around the kid, with a thin pale glow."""
    codes = np.asarray(parts.convert("RGBA"), int)
    star = (codes[..., :3] > 250).all(axis=-1) & (codes[..., 3] > 128)
    codes = np.where(codes[..., 3] > 128, codes[..., 0] * 65536 + codes[..., 1] * 256 + codes[..., 2], 0)
    kid = (codes > 0) & ~star
    if star.any():  # No ink on a sliver of the kid that peeps out from behind the star.
        kid &= ndimage.binary_opening(kid, iterations=5)
    codes = np.where(kid, codes, 0)
    finer = codes.shape[1] / picture.width

    def around(areas, thick):
        edge = np.zeros(areas.shape, bool)
        edge[:, 1:] |= areas[:, 1:] != areas[:, :-1]
        edge[1:] |= areas[1:] != areas[:-1]
        return np.clip(thick * finer + 0.5 - ndimage.distance_transform_edt(~edge), 0, 1)

    line = np.maximum(around(codes, INNER * thin), around(kid, OUTER * thin))

    def small(mask):
        return np.asarray(Image.fromarray((mask * 255).astype("uint8")).resize(picture.size, Image.BOX), float) / 255

    line = small(line)[..., None]
    pixels = np.asarray(picture, float) / 255
    alpha = pixels[..., 3:]
    both = line + alpha * (1 - line)
    colors = (np.array(INK) / 255 * line + pixels[..., :3] * alpha * (1 - line)) / np.maximum(both, 1e-3)
    drawn = Image.fromarray((np.dstack([colors, both]) * 255).clip(0, 255).astype("uint8"))
    return lit(drawn, np.maximum(small(kid), line[..., 0]), 3.5, 0.9, (240, 236, 255))


def average(pictures):
    """Several pictures as one: a blur, smeared sideways so the copies melt together."""
    pixels = np.mean([np.asarray(p.convert("RGBa"), float) for p in pictures], axis=0)
    pixels = ndimage.gaussian_filter1d(pixels, 0.31 * (len(pictures) - 1) + 1e-6, axis=1)
    return Image.fromarray(pixels.round().astype("uint8"), "RGBa").convert("RGBA")


# The streaks of air that whirl around the two: how far out, how high, where, how long (degrees), how thick.
STREAKS = (
    (3.22, 2.05, 0, 200, 0.075), (3.05, 2.32, 150, 170, 0.055), (3.30, 1.80, 235, 150, 0.045),
    (2.80, 2.62, 60, 140, 0.040), (3.12, 1.50, 110, 120, 0.032), (2.60, 1.20, 300, 130, 0.036),
    (2.92, 2.90, 260, 110, 0.026), (2.35, 0.92, 40, 120, 0.024),
)  # fmt: skip


def whirl(size, turn, air, front):
    """The half of the air ring that's in front of the two, or behind them."""
    finer = 2
    wide, high = size[0] * finer, size[1] * finer
    unit = wide / WIDE
    paint_ = np.zeros((high, wide))
    rows, columns = np.mgrid[0:high, 0:wide]
    for reach, height, at, long, thick in STREAKS:
        reach *= 0.76 + 0.17 * air
        for part in np.linspace(0, 1, round(long * 5)):
            a = math.radians(turn * 0.72 + at + part * long)  # The tail is behind: it turns to the left.
            if (math.sin(a) < 0) != front:
                continue
            x, y = (reach * math.cos(a) + WIDE / 2) * unit, (HIGH - height - 0.27 * reach * math.sin(a)) * unit
            r = 1.2 * thick * unit * (math.sin(math.pi * (1 - part) ** 1.6) ** 0.8 + 0.02) * (1.15 if front else 0.75)
            box = np.s_[max(0, int(y - r - 2)) : int(y + r + 3), max(0, int(x - r - 2)) : int(x + r + 3)]
            far = np.hypot(columns[box] - x, rows[box] - y)
            paint_[box] = np.maximum(paint_[box], np.clip(r + 0.5 - far, 0, 1) * (0.95 - 0.55 * part))
    paint_ = np.maximum(paint_, ndimage.gaussian_filter(paint_, 7) * 1.1) * min(1, air) * (0.9 if front else 0.6)
    colors = np.dstack([np.full_like(paint_, 238), np.full_like(paint_, 236), np.full_like(paint_, 255), paint_.clip(0, 1) * 255])
    return Image.fromarray(colors.astype("uint8")).resize(size, Image.BOX)


def drawing(folder, n, kind, moment):
    """The finished picture `n`."""
    if kind == "star":
        picture = Image.open(folder / f"{n}.png").convert("RGBA")
        return warm(picture, picture, 1.0)
    if kind == "kid":
        return outlined(Image.open(folder / f"{n}.png").convert("RGBA"), Image.open(folder / f"{n}-parts.png"))

    def both(k):
        picture = outlined(Image.open(folder / f"{n}.{k}.png").convert("RGBA"), Image.open(folder / f"{n}.{k}-parts.png"), 0.66)
        return warm(picture, Image.open(folder / f"{n}.{k}-star.png").convert("RGBA"), 0.85)

    picture = average([both(k) for k in range(len(moment))])
    air = moment[0].get("air", 0)
    if air < 0.02:
        return picture
    turn = moment[0]["turn"]
    whole = whirl(picture.size, turn, air, front=False)
    whole.alpha_composite(picture)
    whole.alpha_composite(whirl(picture.size, turn, air, front=True))
    return whole


def finish(folder):
    films = {"kid": [], "pair": [], "star": []}
    for n, (kind, moment) in enumerate(shots()):
        films[kind].append(drawing(folder, n, kind, moment))
    for kind, film in films.items():
        wide, high = film[0].size
        sheet = Image.new("RGBA", (COLUMNS * wide, math.ceil(len(film) / COLUMNS) * high))
        for n, picture in enumerate(film):
            sheet.paste(picture, (n % COLUMNS * wide, n // COLUMNS * high))
        if kind == "pair":
            # Its blur takes a lot of room in every file but one with fewer steps from clear to solid.
            sheet.putalpha(sheet.getchannel("A").point(lambda clear: min(255, round(clear / 4) * 4)))
        sheet.save(OUT / f"{kind}-moves.webp", quality=62 if kind == "pair" else 82, method=6)

    def start(clips, name):
        names = list(clips)
        return sum(len(clips[before]) for before in names[: names.index(name)])

    run = start(KID, "run")
    for name, picture in {
        "kid": films["kid"][0],
        "striding": films["kid"][run + 1],
        "leaping": films["kid"][run + 7],
        "star": films["star"][0],
    }.items():
        picture.save(OUT / f"{name}.webp", quality=90, method=6)

    def table(clips):
        return ", ".join(f"{name}: [{start(clips, name)}, {len(clip)}]" for name, clip in clips.items())

    (REPO / "src/opening/clips.ts").write_text(
        "// Written by scripts/opening/film.py. Never edit by hand.\n\n"
        f"/** How many moments a sheet has in a row. */\nexport const columns = {COLUMNS};\n\n"
        "/** The first moment of each clip in kid-moves.webp, and how many it has. */\n"
        f"export const kidClips = {{ {table(KID)} }} as const;\n\n"
        "/** The same for the kid and the star together, in pair-moves.webp. */\n"
        f"export const pairClips = {{ {table(PAIR)} }} as const;\n\n"
        "/** How many moments star-moves.webp has of the star turning around once. */\n"
        f"export const starTurns = {SPIN};\n"
    )


if __name__ == "__main__":
    samples = int(sys.argv[1]) if len(sys.argv) > 1 else 24
    if len(sys.argv) > 2:
        only = {int(n) for n in sys.argv[5].split(",")} if len(sys.argv) > 5 else None
        render(Path(sys.argv[2]), samples, int(sys.argv[3]), int(sys.argv[4]), only)
    else:
        with tempfile.TemporaryDirectory() as folder:
            workers = os.cpu_count() or 1
            command = [sys.executable, __file__, str(samples), folder]
            films = [subprocess.Popen([*command, str(n), str(workers)]) for n in range(workers)]
            if any([film.wait() for film in films]):
                sys.exit("A render failed.")
            finish(Path(folder))
