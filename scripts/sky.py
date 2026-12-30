"""Paints the skies behind the app: galaxy, sunrise and day.

Needs Pillow, NumPy, Node and the repository's packages (`yarn install`). Writes, in
assets/brand/sky/, the same mist and stars in three sets of colors:
  night.webp, sunrise.webp
  day.webp, day-tall.webp   with the castles and beanstalk that cloud-kingdom.mjs draws;
                            the tall one is for phones
  day-soft.webp             the day, smaller and a bit blurry, for behind words
  night-mist.webp           the galaxy without its stars, for the World page, where these
                            turn round on top of it (src/ui/Galaxy.tsx):
  swirl.webp                two arms of light winding out of the middle
  stars-near.webp, stars-far.webp   the stars, in two sheets that glow by turns
src/ui/Sky.tsx fades from one to the next. Everything is soft light with no drawn lines,
so the pictures on top stand out. Never edit these by hand.
"""

import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

SKY = Path(__file__).resolve().parent.parent / "assets/brand/sky"
WIDTH, HEIGHT = 2400, 1350
random = np.random.default_rng(3)

across, down = np.meshgrid(np.arange(WIDTH) / HEIGHT, np.arange(HEIGHT) / HEIGHT)


def color(code):
    return np.array([int(code[i : i + 2], 16) / 255 for i in (1, 3, 5)])


def soften(field, radius):
    """A Gaussian blur of `radius` pixels, wrapping at the edges."""
    y, x = np.fft.fftfreq(HEIGHT)[:, None], np.fft.rfftfreq(WIDTH)[None]
    keep = np.exp(-2 * (np.pi * radius) ** 2 * (x * x + y * y))
    return np.fft.irfft2(np.fft.rfft2(field) * keep, s=(HEIGHT, WIDTH))


def cloudiness(size, roughness):
    """Smooth random mist from 0 to 1, with shapes about `size` screen heights wide."""
    y, x = np.fft.fftfreq(HEIGHT)[:, None] * HEIGHT, np.fft.rfftfreq(WIDTH)[None] * HEIGHT
    waves = np.sqrt(x * x + y * y)
    power = (waves**2 + (1 / size) ** 2) ** (-roughness / 2)
    field = np.fft.irfft2(np.fft.rfft2(random.normal(size=(HEIGHT, WIDTH))) * power, s=(HEIGHT, WIDTH))
    return field.argsort(axis=None).argsort().reshape(field.shape) / field.size


def smooth(x, low, high):
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def swirl(field, reach):
    """Drags the mist about by up to `reach` screen heights, which draws it out into wisps."""
    x = np.arange(WIDTH)[None] + drift_x * reach * HEIGHT
    y = np.arange(HEIGHT)[:, None] + drift_y * reach * HEIGHT
    return soften(field[y.astype(int) % HEIGHT, x.astype(int) % WIDTH], 5)


drift_x, drift_y = cloudiness(0.8, 4) - 0.5, cloudiness(0.8, 4) - 0.5

# A river of light from the lower left to the upper right, with mist drifting out of it.
river = np.exp(-(((down - 0.95 + 0.42 * across + 0.5 * drift_y) / 0.3) ** 2))
violet = (0.3 + 0.7 * smooth(swirl(cloudiness(0.7, 2.7), 0.4), 0.0, 1.0)) * (0.12 + 0.88 * river)
rose = smooth(swirl(cloudiness(0.5, 2.6), 0.4), 0.2, 1.1) * river**1.5
blue = smooth(swirl(cloudiness(0.9, 2.8), 0.4), 0.1, 1.1) * (1 - 0.7 * river)
heart = river**4 * smooth(swirl(cloudiness(0.4, 2.5), 0.4), 0.2, 1.15)
# Low mist that glows along the bottom, like the tops of far clouds.
mist = smooth(down + 0.3 * (swirl(cloudiness(0.5, 2.7), 0.35) - 0.5), 0.72, 1.15)

points = np.zeros((HEIGHT, WIDTH))
glow = np.zeros((HEIGHT, WIDTH))
for _ in range(1500):
    # Most stars lie along the river.
    x, y = random.integers(WIDTH), random.integers(HEIGHT)
    if random.random() > 0.35 + 0.65 * river[y, x]:
        continue
    bright = random.random() ** 6
    radius = 0.8 + 2.1 * bright
    box = np.s_[max(0, y - 6) : y + 7, max(0, x - 6) : x + 7]
    away = np.hypot(across[box] - across[y, x], down[box] - down[y, x]) * HEIGHT
    points[box] = np.maximum(points[box], np.clip(radius + 0.7 - away, 0, 1) * (0.35 + 0.65 * random.random()))
    if bright > 0.2:
        glow[y, x] = bright
glow = np.clip(soften(glow, 9) * 420, 0, 1)
grain = random.normal(0, 0.004, (HEIGHT, WIDTH, 1))


def paint(sky, tints, stars, shine):
    """`sky` runs from top to bottom; each tint is (where, color, strength)."""
    places = [place for place, _ in sky]
    colors = np.array([color(code) for _, code in sky])
    picture = np.stack([np.interp(down, places, colors[:, i]) for i in range(3)], -1)
    for where, code, strength in tints:
        cover = np.clip(where * strength, 0, 1)[..., None]
        picture = picture * (1 - cover) + color(code) * cover
    light = np.clip(points + 0.5 * glow, 0, 1)[..., None] * shine
    picture = picture * (1 - light) + color(stars) * light + grain
    return Image.fromarray((np.clip(picture, 0, 1) * 255).astype("uint8"))


def save(name, image):
    image.save(SKY / f"{name}.webp", quality=80, method=6)


galaxy = (
    [(0, "#090b30"), (0.45, "#14154a"), (1, "#2a2068")],
    [(blue, "#1f4aa8", 0.5), (violet, "#6a4fd0", 0.75), (rose, "#b867cf", 0.55), (heart, "#f0b6e4", 0.5), (mist, "#8a6fdc", 0.6)],
)
save("night", paint(*galaxy, stars="#fff4da", shine=1))
save("night-mist", paint(*galaxy, stars="#fff4da", shine=0).resize((1600, 900), Image.LANCZOS))
save(
    "sunrise",
    paint(
        [(0, "#4a3b8c"), (0.45, "#9a62ad"), (1, "#f29a9c")],
        [(blue, "#6f74cc", 0.45), (violet, "#c57fc6", 0.6), (rose, "#ff9fb0", 0.6), (heart, "#ffe0c0", 0.7), (mist, "#ffd0a4", 0.75)],
        stars="#fff4da",
        shine=0.6,
    ),
)
day = paint(
    [(0, "#5fa4ea"), (0.45, "#93c8f6"), (1, "#d3dffb")],
    [(blue, "#74cdf0", 0.45), (violet, "#cfd2ff", 0.6), (rose, "#ffd0e2", 0.65), (heart, "#fff6ea", 0.8), (mist, "#ffe6dc", 0.8)],
    stars="#ffffff",
    shine=0.4,
)

with tempfile.TemporaryDirectory() as folder:
    subprocess.run(["node", Path(__file__).with_name("cloud-kingdom.mjs"), folder], check=True)
    for name in ("day", "day-tall"):
        kingdom = Image.open(Path(folder) / f"{name}.png")
        air = ImageOps.fit(day, kingdom.size, Image.LANCZOS).convert("RGBA")
        whole = Image.alpha_composite(air, kingdom).convert("RGB")
        save(name, whole)
        if name == "day":
            save("day-soft", whole.filter(ImageFilter.GaussianBlur(5)).resize((960, 540), Image.LANCZOS))


# The sheets that turn: squares that fade out before their edges, so no corner ever shows.
def sheet(name, picture, cover, size):
    layers = np.dstack([picture, cover])
    image = Image.fromarray((np.clip(layers, 0, 1) * 255).astype("uint8"))
    save(name, image.resize((size, size), Image.LANCZOS))


square = np.s_[:, (WIDTH - HEIGHT) // 2 : (WIDTH + HEIGHT) // 2]
right, low = across[square] - WIDTH / HEIGHT / 2, down[square] - 0.5
out = np.hypot(right, low) * 2
inside = 1 - smooth(out, 0.72, 1.0)
haze = swirl(cloudiness(0.35, 2.7), 0.25)[square]
# Each arm winds round as it goes out, and the haze frays it.
turn = np.arctan2(low, right) - 3.4 * np.log(out + 0.12) + 1.6 * (haze - 0.5)
arm = (0.5 + 0.5 * np.cos(2 * turn)) ** 2.6
light = arm * (0.35 + 0.65 * haze) * inside * (0.45 + 0.55 * np.exp(-((out / 0.55) ** 2)))
light += 0.35 * np.exp(-((out / 0.2) ** 2))
tint = smooth(haze + 0.25 * (1 - out), 0.25, 1.0)[..., None]
sheet("swirl", color("#7d63ea") * (1 - tint) + color("#eea6e6") * tint, 1.1 * light, 900)

for name, count, largest in (("stars-far", 420, 1.0), ("stars-near", 130, 2.4)):
    dots, halo = np.zeros((HEIGHT, HEIGHT)), np.zeros((HEIGHT, WIDTH))
    for _ in range(count):
        x, y = random.integers(8, HEIGHT - 8, 2)
        bright = random.random() ** 2.5
        box = np.s_[y - 6 : y + 7, x - 6 : x + 7]
        away = np.hypot(across[box] - across[y, x], down[box] - down[y, x]) * HEIGHT
        spot = np.clip(0.9 + largest * bright + 0.7 - away, 0, 1) * (0.5 + 0.5 * random.random())
        dots[box] = np.maximum(dots[box], spot)
        halo[y, x] = bright * (largest > 2)
    shine = dots + 0.5 * np.clip(soften(halo, 9)[:, :HEIGHT] * 420, 0, 1)
    sheet(name, np.broadcast_to(color("#fff4da"), (HEIGHT, HEIGHT, 3)), np.clip(shine, 0, 1) * inside, HEIGHT)
