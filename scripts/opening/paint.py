"""Paints the pictures of the opening (src/opening/Opening.tsx) into assets/brand/opening/.

Needs Pillow, NumPy, SciPy, scikit-image, Node and the repository's packages (`yarn install`).
  cloud-word.webp, gold-word.webp   "Lullumi" in white clouds and in gold light, the same shapes in
                                    the same places. The letters are Vanessa's own lettering
                                    (assets/brand/source/lullum-lettering.png); the "i" is added here.
  star-word.webp                    little stars along the same letters
  day.webp, night.webp              the pink and blue sky, and the purple galaxy
  cloud-bank.webp                   the clouds along the bottom of the day
  smiling, laughing, striding, leaping, arm, flying, star (.webp)   the astronaut kid and the star
  spark.webp                        a golden spark
  hi.webp                           "Hi!" in the same gold
  trail.webp, puff.webp             the stardust behind them, and a puff of cloud they kick up
  writing/<n>.webp, writing.ts      the gold word cut into pieces in the order a pen writes it, with
                                    their places and the path of the pen
Never edit these by hand.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
from scipy.interpolate import CubicSpline, PchipInterpolator
from skimage.morphology import medial_axis

BRAND = Path(__file__).resolve().parents[2] / "assets/brand"
OUT = BRAND / "opening"
WIDTH, HEIGHT = 1900, 580
random = np.random.default_rng(7)


def mist(shape, size):
    """Smooth random patches from 0 to 1, about `size` pixels wide."""
    field = ndimage.gaussian_filter(random.standard_normal(shape), size, mode="wrap")
    low, high = np.percentile(field, [1, 99])
    return np.clip((field - low) / (high - low), 0, 1)


def chalk(shape):
    """A brushed, grainy surface around 0, from -1 to 1."""
    streaks = ndimage.gaussian_filter(random.standard_normal(shape), (1.2, 7), mode="wrap")
    blots = ndimage.gaussian_filter(random.standard_normal(shape), 3, mode="wrap")
    both = streaks / streaks.std() + blots / blots.std()
    return np.clip(both / 4, -1, 1)


def blend(low, high, amount):
    return np.asarray(low) + (np.asarray(high, float) - np.asarray(low)) * amount[..., None]


def save(name, pixels, alpha=None, quality=88):
    layers = pixels if alpha is None else np.dstack([pixels, alpha * 255])
    Image.fromarray(np.clip(layers, 0, 255).astype("uint8")).save(
        OUT / f"{name}.webp", quality=quality, method=6
    )


# --- The letters -------------------------------------------------------------------------------


def curve(points, count=160):
    """A smooth line through `points` (x, y, thickness)."""
    points = np.array(points, float)
    along = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(points[:, :2], axis=0).T))])
    t = np.linspace(0, along[-1], count)
    line = CubicSpline(along, points[:, :2])(t)
    return np.column_stack([line, PchipInterpolator(along, points[:, 2])(t)])


# The "m" runs on into the "i": up to its top, back down its stem, and out in a little curl.
I_UP = curve([(1480, 372, 27), (1535, 342, 25), (1580, 304, 25), (1614, 268, 30)])
I_DOWN = curve(
    [(1618, 270, 42), (1602, 312, 45), (1592, 356, 45), (1608, 394, 41), (1652, 394, 32), (1706, 350, 20)]
)
# The end of the big L's loop, darker in the lettering than the rest.
LOOP = curve([(352, 206, 20), (338, 240, 18), (308, 276, 18), (276, 300, 16)])


def stroke(line):
    drawing = Image.new("L", (WIDTH * 2, HEIGHT * 2))
    pen = ImageDraw.Draw(drawing)
    for x, y, thick in line:
        pen.ellipse([2 * x - thick, 2 * y - thick, 2 * x + thick, 2 * y + thick], fill=255)
    return np.asarray(drawing.resize((WIDTH, HEIGHT), Image.LANCZOS)) / 255


lettering = np.zeros((HEIGHT, WIDTH, 4))
source = np.asarray(Image.open(BRAND / "source/lullum-lettering.png").convert("RGBA"), float)
lettering[: source.shape[0], : source.shape[1]] = source
# The lettering stops partway up the last stroke, where the "i" takes over.
lettering[..., 3] *= np.clip((1520 - np.arange(WIDTH)) / 40, 0, 1)
ink = lettering[..., 3] / 255
body = ndimage.binary_opening(ink > 0.93, iterations=2)
labels, count = ndimage.label(body)
body = labels == 1 + np.argmax(ndimage.sum(body, labels, range(1, count + 1)))
letter_i = np.maximum(stroke(I_UP), stroke(I_DOWN))
shape = body | (letter_i > 0.5) | (stroke(LOOP) > 0.5)


def gold_word():
    """The lettering as it is, with an "i" in the same gold light."""
    inside = ndimage.distance_transform_edt(letter_i > 0.5)
    outside = ndimage.distance_transform_edt(letter_i <= 0.5)
    # Lighter along the upper left of the stroke, as if lit from there.
    lit = ndimage.shift(ndimage.gaussian_filter((inside > 9).astype(float), 3), (-4, -4))
    grain = chalk((HEIGHT, WIDTH))
    colors = blend([252, 178, 48], [255, 226, 142], np.clip(lit * 0.95 + grain * 0.25, 0, 1))
    glow = np.clip(1 - outside / 46, 0, 1) ** 1.6 * 0.62 * (1 + 0.35 * grain)
    colors = np.where((outside > 0)[..., None], blend([214, 104, 30], [250, 160, 50], glow), colors)
    alpha = np.maximum(letter_i, np.clip(glow, 0, 1))
    under = ink
    both = alpha + under * (1 - alpha)
    mixed = (colors * alpha[..., None] + lettering[..., :3] * (under * (1 - alpha))[..., None]) / (
        np.maximum(both, 1e-3)[..., None]
    )
    save("gold-word", mixed, both, 90)


def sparkle(pixels, x, y, size, color, strength=1.0):
    """Adds a soft four-pointed star to `pixels` (color times light, light)."""
    reach = int(size * 1.2) + 2
    left, top = int(x) - reach, int(y) - reach
    if left < 0 or top < 0 or left + 2 * reach >= pixels.shape[1] or top + 2 * reach >= pixels.shape[0]:
        return
    down, across = np.mgrid[top : top + 2 * reach + 1, left : left + 2 * reach + 1]
    dx, dy = np.abs(across - x) / size, np.abs(down - y) / size
    arms = np.clip(1 - (np.sqrt(dx) + np.sqrt(dy)), 0, 1) * 2.4
    halo = np.exp(-((dx**2 + dy**2) * 14)) * 0.55
    light = np.clip(arms + halo, 0, 1)[..., None] * strength
    spot = pixels[top : top + 2 * reach + 1, left : left + 2 * reach + 1]
    spot[..., :3] = spot[..., :3] * (1 - light) + np.array(color) * light
    spot[..., 3:] = spot[..., 3:] + light * (1 - spot[..., 3:])


def star_word():
    """Stars of many sizes along the middle of every letter."""
    spine = np.argwhere(medial_axis(shape))
    random.shuffle(spine)
    pixels = np.zeros((HEIGHT, WIDTH, 4))
    pixels[..., :3] = [255, 226, 150]
    placed = []
    for y, x in spine:
        size = random.choice([9, 12, 16, 24], p=[0.4, 0.32, 0.2, 0.08])
        if all(np.hypot(x - a, y - b) > size * 0.75 for a, b in placed):
            placed.append((x, y))
            sway = random.normal(0, 5, 2)
            sparkle(pixels, x + sway[0], y + sway[1], size, [255, 246, 214])
    save("star-word", pixels[..., :3], pixels[..., 3], 85)


def smooth(low, high, x):
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def cloud(puffs, height, width, haze=0.0):
    """Airbrushed round puffs (x, y, radius), from the back one to the front one, as (colors, cover).
    Each is white where the light falls and melts into the shade of the cloud at its bottom."""
    shade, blush, white = np.array([[190, 182, 236], [250, 220, 240], [255, 255, 255]], float)
    colors = np.empty((height, width, 3))
    colors[:] = shade * 0.55 + blush * 0.45
    cover = np.zeros((height, width))
    for x, y, r in puffs:
        x0, x1 = max(int(x - r) - 1, 0), min(int(x + r) + 3, width)
        y0, y1 = max(int(y - r) - 1, 0), min(int(y + r) + 3, height)
        if x0 >= x1 or y0 >= y1:
            continue
        down, across = np.mgrid[y0:y1, x0:x1]
        dx, dy = (across - x) / r, (down - y) / r
        away = np.hypot(dx, dy)
        disc = 1 - smooth(1 - max(0.1, 2.2 / r), 1, away)
        away_from_light = dy * 0.85 + dx * 0.4
        lit = blend(white, blush, smooth(-0.35, 0.45, away_from_light))
        lit = lit + (shade - lit) * (smooth(0.35, 1.05, away_from_light) * 0.75)[..., None]
        paint = (disc * (1 - 0.8 * smooth(0.1, 0.95, away_from_light)))[..., None]
        colors[y0:y1, x0:x1] = colors[y0:y1, x0:x1] * (1 - paint) + lit * paint
        cover[y0:y1, x0:x1] = np.maximum(cover[y0:y1, x0:x1], disc)
    colors = colors + (np.array([244, 200, 230]) - colors) * haze
    return colors + chalk((height, width))[..., None] * 3, cover


def cloud_word():
    spine, half = medial_axis(shape, return_distance=True)
    spots = np.argwhere(spine & (half > 6))
    random.shuffle(spots)
    puffs, middles = [], []
    for y, x in spots:
        r = half[y, x]
        if all(np.hypot(x - a, y - b) > r * 0.62 for a, b in middles):
            middles.append((x, y))
            puffs.append((x, y, r * random.uniform(1.05, 1.3) + 3))
            # Smaller puffs peek out at the sides, more of them on top.
            for _ in range(2):
                angle, out = random.uniform(-1.15, 0.25) * np.pi, r * random.uniform(0.6, 0.95)
                puffs.append((x + np.cos(angle) * out, y + np.sin(angle) * out, r * random.uniform(0.5, 0.85) + 2))
    # Lower ones in front, so every puff shows its bright top.
    puffs.sort(key=lambda puff: puff[1] + random.uniform(-12, 12))
    colors, cover = cloud(puffs, HEIGHT, WIDTH)
    # A soft shade under the letters lifts them off the sky.
    shade = ndimage.gaussian_filter(ndimage.shift(cover, (9, 0)), 9) * 0.5
    alpha = cover + shade * (1 - cover)
    mixed = (colors * cover[..., None] + np.array([112, 104, 190]) * (shade * (1 - cover))[..., None]) / (
        np.maximum(alpha, 1e-3)[..., None]
    )
    save("cloud-word", mixed, alpha, 90)


# --- The skies ---------------------------------------------------------------------------------

SIDE = 1600


def day():
    down = np.linspace(0, 1, SIDE)
    stops = [0, 0.3, 0.55, 0.8, 1]
    colors = np.array([[104, 170, 240], [142, 184, 246], [196, 176, 240], [248, 172, 208], [255, 200, 212]], float)
    sky = np.dstack([np.repeat(np.interp(down, stops, colors[:, i])[:, None], SIDE, 1) for i in range(3)])
    shape_ = (SIDE, SIDE)
    pink = ndimage.gaussian_filter(random.standard_normal(shape_), (60, 200), mode="wrap")
    pink = np.clip(pink / pink.std() * 0.5, 0, 1)
    sky = blend(sky, [255, 186, 218], pink * 0.55)
    wisps = ndimage.gaussian_filter(random.standard_normal(shape_), (22, 110), mode="wrap")
    sky = blend(sky, [255, 250, 255], np.clip(wisps / wisps.std() - 0.7, 0, 1) * 0.3)
    save("day", sky + chalk(shape_)[..., None] * 3, quality=82)


def cloud_bank():
    width, height = 2000, 420
    colors, alpha = np.zeros((height, width, 3)), np.zeros((height, width))
    down = np.mgrid[0:height, 0:width][0]
    # From the back row to the front one, each lower, bigger and brighter.
    for top, size, haze in ((150, 62, 0.45), (235, 84, 0.2), (335, 110, 0.0)):
        puffs = []
        for x in np.arange(-size, width + size, size * 0.5):
            hill = np.sin(x / size / 1.9 + top) * size * 0.4
            for low, r in ((0, 1), (0.8, 1.1), (1.9, 1.2)):
                spread = random.uniform(-0.3, 0.3, 2) * size
                puffs.append((x + spread[0], top + hill + low * size + spread[1], r * size * random.uniform(0.55, 0.95)))
        puffs.sort(key=lambda puff: puff[1])
        lit, cover = cloud(puffs, height, width, haze)
        cover = np.maximum(cover, smooth(top + size * 0.9, top + size * 1.2, down))
        colors = colors * (1 - cover[..., None]) + lit * cover[..., None]
        alpha = alpha + cover * (1 - alpha)
    save("cloud-bank", colors / np.maximum(alpha, 1e-3)[..., None], alpha, 82)


def night():
    shape_ = (SIDE, SIDE)
    sky = blend([52, 8, 92], [92, 30, 142], mist(shape_, 70))
    sky = blend(sky, [48, 26, 118], mist(shape_, 130) * 0.55)
    sky = blend(sky, [150, 62, 170], np.clip(mist(shape_, 160) - 0.62, 0, 1) * 1.1)
    sky += chalk(shape_)[..., None] * [9, 6, 12]
    layer = np.dstack([sky, np.ones(shape_)])
    for _ in range(520):
        x, y = random.uniform(0, SIDE, 2)
        color = [[255, 206, 110], [170, 112, 240], [255, 240, 210]][random.choice(3, p=[0.4, 0.4, 0.2])]
        sparkle(layer, x, y, random.choice([4, 7, 13, 26], p=[0.45, 0.33, 0.17, 0.05]), color, 0.9)
    save("night", layer[..., :3], quality=84)


# --- The astronaut -----------------------------------------------------------------------------


def characters():
    with tempfile.TemporaryDirectory() as folder:
        subprocess.run(["node", str(Path(__file__).with_name("astronaut.mjs")), folder], check=True)
        for name in ("smiling", "laughing", "striding", "leaping", "arm", "flying", "star"):
            picture = Image.open(Path(folder) / f"{name}.png").convert("RGBA")
            pixels = np.asarray(picture, float)
            grain = chalk(pixels.shape[:2])
            alpha = pixels[..., 3] / 255
            colors = pixels[..., :3] + grain[..., None] * (26 if name == "star" else 13)
            # A warm rim of light for the astronaut, a wide glow for the star; painted in, because
            # an iPhone draws shadows on moving pictures badly.
            far = 46 if name == "star" else 9
            tint = [255, 176, 60] if name == "star" else [255, 250, 240]
            glow = np.clip(ndimage.gaussian_filter(alpha, far) * (1.3 if name == "star" else 0.9), 0, 1)
            if name == "arm":
                glow = glow * 0
            both = alpha + glow * (1 - alpha)
            mixed = (np.clip(colors, 0, 255) * alpha[..., None] + np.array(tint) * (glow * (1 - alpha))[..., None]) / (
                np.maximum(both, 1e-3)[..., None]
            )
            finished = Image.fromarray(np.dstack([mixed, both * 255]).clip(0, 255).astype("uint8"))
            finished.resize((picture.width * 2 // 3, picture.height * 2 // 3), Image.LANCZOS).save(
                OUT / f"{name}.webp", quality=90, method=6
            )


# The way a pen writes the word, through the middle of its strokes.
PEN = [
    (283, 293), (344, 237), (363, 190), (345, 160), (308, 170), (272, 211), (242, 278), (211, 349),
    (175, 416), (129, 448), (93, 436), (93, 405), (134, 377), (196, 375), (257, 390), (334, 402),
    (390, 385), (441, 339), (477, 283), (457, 329), (457, 380), (482, 400), (523, 375), (564, 318),
    (587, 278), (564, 329), (559, 375), (584, 395), (625, 375), (666, 339), (717, 278), (763, 226),
    (774, 180), (753, 170), (712, 201), (682, 278), (671, 349), (687, 390), (723, 402), (769, 380),
    (815, 334), (866, 278), (912, 226), (920, 180), (902, 170), (861, 201), (825, 278), (818, 349),
    (835, 390), (866, 402), (912, 385), (958, 339), (999, 278), (973, 329), (971, 380), (994, 400),
    (1035, 375), (1075, 318), (1106, 278), (1081, 329), (1075, 375), (1101, 395), (1142, 370),
    (1183, 313), (1219, 269), (1239, 283), (1224, 339), (1206, 390), (1229, 344), (1260, 293),
    (1300, 267), (1326, 288), (1316, 334), (1319, 359), (1346, 324), (1382, 278), (1408, 265),
    (1428, 293), (1428, 349), (1449, 385),
]
PIECES = 34


def writing():
    word = np.asarray(Image.open(OUT / "gold-word.webp").convert("RGBA"), float)
    path = curve([(x, y, 0) for x, y in PEN + [tuple(p[:2]) for p in I_UP[::53]]], 4000)[:, :2]
    path = np.vstack([path, I_DOWN[:, :2]])
    # Even steps along the whole way.
    along = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(path, axis=0).T))])
    steps = np.linspace(0, along[-1], 1400)
    path = np.column_stack([np.interp(steps, along, path[:, i]) for i in (0, 1)])
    down, across = np.mgrid[0:HEIGHT, 0:WIDTH]
    # Each pixel shows when the pen first comes over it, or for the glow, comes nearest.
    when, nearest = np.full((HEIGHT, WIDTH), 9.0), np.full((HEIGHT, WIDTH), 1e9)
    for i, (x, y) in enumerate(path):
        x0, x1, y0, y1 = max(int(x) - 130, 0), int(x) + 130, max(int(y) - 130, 0), int(y) + 130
        away = np.hypot(across[y0:y1, x0:x1] - x, down[y0:y1, x0:x1] - y)
        # Everything under the pen counts as equally near, so the first pass wins.
        away = np.maximum(away, 24)
        closer = away < nearest[y0:y1, x0:x1] - 1e-6
        nearest[y0:y1, x0:x1][closer] = away[closer]
        when[y0:y1, x0:x1][closer] = i / len(path)
    folder = OUT / "writing"
    folder.mkdir(exist_ok=True)
    places, imports = [], []
    soft = 0.35 / PIECES
    for n in range(PIECES):
        start, end = n / PIECES, (n + 1) / PIECES
        here = np.where(when < start, 0, np.clip((end + soft - when) / soft, 0, 1)) * (when < 9)
        alpha = word[..., 3] * here
        rows, columns = np.where((alpha > 6).any(1))[0], np.where((alpha > 6).any(0))[0]
        x0, x1, y0, y1 = columns[0], columns[-1] + 1, rows[0], rows[-1] + 1
        piece = np.dstack([word[..., :3], alpha])[y0:y1, x0:x1]
        Image.fromarray(piece.astype("uint8")).save(folder / f"{n}.webp", quality=84, method=6)
        imports.append(f"import piece{n} from '@/assets/brand/opening/writing/{n}.webp';")
        places.append(f"  [piece{n}, {x0}, {y0}, {x1 - x0}, {y1 - y0}],")
    pen = ", ".join(f"[{x:.0f}, {y:.0f}]" for x, y in path[:: len(path) // 140])
    (OUT.parents[2] / "src/opening/writing.ts").write_text(
        "// Written by scripts/opening/paint.py. Never edit by hand.\n"
        + "\n".join(imports)
        + "\n\n/** The gold word in pieces, as a pen writes them: picture, left, top, width, height. */\n"
        + "export const pieces = [\n"
        + "\n".join(places)
        + "\n] as const;\n\n/** Where the pen is, in even steps from its start to its end. */\n"
        + f"export const pen: readonly (readonly [number, number])[] = [{pen}];\n"
    )


def puff():
    circles = [(110, 120, 52), (190, 120, 52), (75, 145, 34), (225, 145, 34), (150, 105, 60), (150, 145, 55)]
    save("puff", *cloud(circles, 220, 300), 85)


def trail():
    """Stardust: bright and narrow at the top, wide and scattered at the bottom."""
    height, width = 900, 300
    down, across = np.mgrid[0:height, 0:width]
    t = down / height
    away = np.abs(across - width / 2) / (14 + 70 * t)
    streaks = ndimage.gaussian_filter(random.standard_normal((height, width)), (60, 2.2))
    streaks = streaks / streaks.std()
    light = np.exp(-(away**2) * 1.4) * (1 - t) ** 1.25 * np.clip(0.85 + streaks * 0.3, 0, 1)
    colors = blend([255, 160, 50], [255, 240, 190], np.clip(1.2 - away - t, 0, 1))
    layer = np.dstack([colors, light])
    for _ in range(150):
        y = random.uniform(30, height - 40)
        x = width / 2 + random.normal(0, 10 + 48 * y / height)
        sparkle(layer, x, y, random.choice([5, 8, 14]), [255, 236, 170], 1 - 0.75 * y / height)
    save("trail", layer[..., :3], layer[..., 3], 82)


def spark():
    layer = np.zeros((160, 160, 4))
    layer[..., :3] = [255, 190, 80]
    down, across = np.mgrid[0:160, 0:160]
    layer[..., 3] = np.exp(-(np.hypot(across - 80, down - 80) / 34) ** 2) * 0.55
    sparkle(layer, 80, 80, 62, [255, 240, 190])
    save("spark", layer[..., :3], layer[..., 3], 85)


def hi():
    drawing = Image.new("L", (420, 300))
    font = ImageFont.truetype(str(BRAND.parents[1] / "public/fonts/MacondoSwashCaps_400Regular.ttf"), 190)
    ImageDraw.Draw(drawing).text((210, 150), "Hi!", font=font, fill=255, anchor="mm", stroke_width=5)
    letters = np.asarray(drawing.rotate(7, Image.BICUBIC)) / 255
    glow = ndimage.gaussian_filter(letters, 16) * 0.9
    lit = np.linspace(1, 0.1, 300)[:, None] + chalk(letters.shape) * 0.2
    colors = blend([250, 168, 52], [255, 240, 190], np.clip(lit, 0, 1))
    alpha = letters + glow * (1 - letters)
    mixed = colors * letters[..., None] + np.array([236, 140, 50]) * (glow * (1 - letters))[..., None]
    save("hi", mixed / np.maximum(alpha, 1e-3)[..., None], alpha, 85)


PICTURES = (gold_word, star_word, cloud_word, day, cloud_bank, night, characters, trail, puff, spark, hi, writing)

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for picture in PICTURES:
        # Name some to paint only those: python3 scripts/opening/paint.py day night
        if len(sys.argv) == 1 or picture.__name__ in sys.argv:
            random = np.random.default_rng(7)
            picture()
