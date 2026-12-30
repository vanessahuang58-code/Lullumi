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

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "assets/brand/opening"
COLUMNS = 6
STAR = 1.25
# The star's middle above the kid's, as in story.ts, and how far apart the two are.
ABOVE, APART = 0.24, 2.56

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
        feet.append((side * 0.33, -0.52 * ahead - 0.05, 0.90 + 0.36 * up + 0.10 * max(0, -ahead)))
        toes.append((0, 18 * ahead - 30 * up - 24 * max(0, -ahead)))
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
    """Turns on around to face us, and takes the star's hand."""
    return blend(FLYING, {**TOGETHER, "yaw": 360}, ease(part))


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


def twirling(part):
    """The two swing around each other, hand in hand, leaning out as they go."""
    out = 0.5 - 0.5 * math.cos(part * math.tau)
    free = (mix(1.36, 1.44, out), mix(-0.12, 0.0, out), mix(2.24, 2.62, out))
    feet = ((mix(-0.37, -0.20, out), 0.02, 0.86 + 0.04 * out), (mix(0.37, 0.50, out), 0.02, 0.86 + 0.10 * out))
    return part * 360, pose(hands=((-1.30, -0.16, 2.62), free), feet=feet, roll=-7 * out, tilt=-5 * out, face=1), 8 + 6 * out


def waving(part, raised=1.0):
    hand = between((1.36, -0.12, 2.24), (1.24 + 0.17 * wave(part), -0.24, 3.0 - 0.07 * abs(wave(part))), raised)
    kid = pose(hands=((-1.30, -0.16, 2.62), hand), tilt=(4 + 2.5 * wave(part)) * raised, roll=1.5 * wave(part) * raised, face=1)
    return 0, kid, 8 + 3 * wave(part) * raised


PAIR = {
    "twirl": spread(24, twirling, last=False),
    "raise": [waving(0, s) for s in (0.3, 0.75)],
    "wave": spread(10, waving, last=False),
}
SPIN = 24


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

    figures.studio(samples)
    for n, (kind, moment) in enumerate(shots()):
        if n % workers != worker or (only and n not in only):
            continue
        figures.clear()
        if kind == "kid":
            figures.kid(**moment)
            figures.shoot(folder / f"{n}.png", pixels=320)
            figures.trace(folder / f"{n}-parts.png")
        elif kind == "star":
            figures.star(yaw=moment, size=STAR)
            figures.shoot(folder / f"{n}.png", middle=(0, 0), size=(3.67, 3.67), pixels=320)
        else:
            turn, kid, tilt = moment
            around = Matrix.Rotation(math.radians(turn), 4, "Z")

            def star():
                figures.move(figures.star(at=(-APART / 2, 0, 2.3 + ABOVE), tilt=tilt, size=STAR), around)

            view = dict(middle=(0, 2.3), size=(6.4, 4.6), pixels=512)
            star()
            figures.shoot(folder / f"{n}-star.png", **view)
            figures.move(figures.kid(at=(APART / 2, 0, 0), **kid), around)
            figures.shoot(folder / f"{n}.png", **view)
            figures.trace(folder / f"{n}-parts.png")
        print(n, flush=True)


# --- The sheets --------------------------------------------------------------------------------


INK, LINE = (84, 64, 148), 1.7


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


def outlined(picture, parts):
    """Inks a line wherever two parts of the kid meet, and around the kid, with a thin pale glow."""
    codes = np.asarray(parts.convert("RGBA"), int)
    star = (codes[..., :3] > 250).all(axis=-1) & (codes[..., 3] > 128)
    codes = np.where(codes[..., 3] > 128, codes[..., 0] * 65536 + codes[..., 1] * 256 + codes[..., 2], 0)
    kid = (codes > 0) & ~star
    codes = np.where(kid, codes, 0)
    edge = np.zeros(codes.shape, bool)
    edge[:, 1:] |= codes[:, 1:] != codes[:, :-1]
    edge[1:] |= codes[1:] != codes[:-1]
    finer = codes.shape[1] / picture.width
    line = np.clip(LINE * finer + 0.5 - ndimage.distance_transform_edt(~edge), 0, 1)

    def small(mask):
        return np.asarray(Image.fromarray((mask * 255).astype("uint8")).resize(picture.size, Image.BOX), float) / 255

    line = small(line)[..., None]
    pixels = np.asarray(picture, float) / 255
    alpha = pixels[..., 3:]
    both = line + alpha * (1 - line)
    colors = (np.array(INK) / 255 * line + pixels[..., :3] * alpha * (1 - line)) / np.maximum(both, 1e-3)
    drawn = Image.fromarray((np.dstack([colors, both]) * 255).clip(0, 255).astype("uint8"))
    return lit(drawn, np.maximum(small(kid), line[..., 0]), 3.5, 0.9, (240, 236, 255))


def drawing(folder, n, kind):
    """The finished picture `n`."""
    picture = Image.open(folder / f"{n}.png").convert("RGBA")
    if kind == "star":
        return warm(picture, picture, 1.0)
    picture = outlined(picture, Image.open(folder / f"{n}-parts.png"))
    if kind == "pair":
        picture = warm(picture, Image.open(folder / f"{n}-star.png").convert("RGBA"), 0.9)
    return picture


def finish(folder):
    films = {"kid": [], "pair": [], "star": []}
    for n, (kind, _) in enumerate(shots()):
        films[kind].append(drawing(folder, n, kind))
    for kind, film in films.items():
        wide, high = film[0].size
        sheet = Image.new("RGBA", (COLUMNS * wide, math.ceil(len(film) / COLUMNS) * high))
        for n, picture in enumerate(film):
            sheet.paste(picture, (n % COLUMNS * wide, n // COLUMNS * high))
        sheet.save(OUT / f"{kind}-moves.webp", quality=82, method=6)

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
            workers = max(1, (os.cpu_count() or 2) // 2)
            command = [sys.executable, __file__, str(samples), folder]
            films = [subprocess.Popen([*command, str(n), str(workers)]) for n in range(workers)]
            if any([film.wait() for film in films]):
                sys.exit("A render failed.")
            finish(Path(folder))
