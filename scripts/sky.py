"""Makes the sunrise and daytime skies behind the app.

Needs Pillow, NumPy, Node and the repository's packages (`yarn install`). Writes, in
assets/brand/sky/, beside night.webp:
  sunrise.webp             the night galaxy, line for line, in sunrise colors
  day.webp, day-tall.webp  the fairy tale above the clouds that cloud-kingdom.mjs draws,
                           with a watercolor-on-paper texture; the tall one is for phones
src/ui/Sky.tsx fades from one to the next. Never edit these by hand.
"""

import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SKY = Path(__file__).resolve().parent.parent / "assets/brand/sky"


def ramp(x, stops):
    """Colors for brightness `x`, from (brightness, hex) stops, dark to light."""
    colors = np.array([[int(c[i : i + 2], 16) / 255 for i in (1, 3, 5)] for _, c in stops])
    return np.stack([np.interp(x, [p for p, _ in stops], colors[:, i]) for i in range(3)], -1)


night = np.asarray(Image.open(SKY / "night.webp").convert("RGB")).astype(float) / 255
red, green, blue = night[..., 0], night[..., 1], night[..., 2]
light = night @ [0.2126, 0.7152, 0.0722]
# The night painting is dark, so its shades are stretched over the whole ramp.
shade = np.clip(light / 0.55, 0, 1) ** 0.62
# How much of each spot is gold (stars, moon, the galaxy's heart) or violet (the nebula).
gold = np.clip((red - blue) * 3.2 + 0.15, 0, 1)
gold = Image.fromarray((gold * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1))
gold = (np.asarray(gold).astype(float) / 255)[..., None]
violet = (np.clip((red - green) * 2.6, 0, 1) * 0.6)[..., None]
height = np.linspace(0, 1, night.shape[0])[:, None, None]


def repaint(name, high, middle, low, nebula, stars):
    down = np.clip(height * 2, 0, 1)
    below = np.clip(height * 2 - 1, 0, 1)
    sky = ramp(shade, high) * (1 - down) + ramp(shade, middle) * (down - below)
    sky = sky + ramp(shade, low) * below
    sky = sky * (1 - violet) + ramp(shade, nebula) * violet
    sky = sky * (1 - gold) + ramp(np.clip(light / 0.9, 0, 1), stars) * gold
    image = Image.fromarray((np.clip(sky, 0, 1) * 255).astype("uint8"))
    image.save(SKY / f"{name}.webp", quality=78, method=6)


repaint(
    "sunrise",
    high=[(0, "#3b2a5e"), (0.25, "#6a4a96"), (0.6, "#b377b4"), (1, "#ffd9d2")],
    middle=[(0, "#4a2c5d"), (0.25, "#a0599a"), (0.6, "#dd8ba0"), (1, "#ffdec5")],
    low=[(0, "#5a2f5c"), (0.25, "#d0708a"), (0.6, "#f79f84"), (1, "#ffe3b8")],
    nebula=[(0, "#4a2a5e"), (0.25, "#b0609c"), (0.6, "#f093a0"), (1, "#ffe0d0")],
    stars=[(0, "#5a2f3c"), (0.4, "#f08a4b"), (0.8, "#ffd27a"), (1, "#fff3cf")],
)


def noise(shape, cell, random):
    """Soft blotches from -1 to 1, each about `cell` pixels wide."""
    height, width = shape
    grid = random.uniform(-1, 1, (height // cell + 3, width // cell + 3)).astype("float32")
    soft = Image.fromarray(grid).resize((width + 2 * cell, height + 2 * cell), Image.BICUBIC)
    return np.asarray(soft)[cell : cell + height, cell : cell + width]


def watercolor(drawing):
    """The drawing as if painted: pools of pigment, a paper grain and flecks of light paint."""
    pixels = np.asarray(drawing.convert("RGB")).astype("float32") / 255
    shape = pixels.shape[:2]
    random = np.random.default_rng(12)
    pools = noise(shape, 120, random) * 0.5 + noise(shape, 40, random) * 0.35
    # Pigment gathers in thin rims where a wash dried.
    rims = np.exp(-((np.abs(noise(shape, 60, random) + noise(shape, 22, random) * 0.5)) / 0.05) ** 2)
    grain = noise(shape, 5, random) * 0.6 + noise(shape, 2, random) * 0.6
    down, across = np.mgrid[: shape[0], : shape[1]]
    weave = np.sin(across * 1.9) * 0.5 + np.sin(down * 1.9) * 0.5
    wash = pools * 0.05 - rims * 0.022 + grain * 0.042 + weave * 0.012
    # Paint shows most in the middle tones; ink and white paper stay clean.
    light = pixels @ np.array([0.2126, 0.7152, 0.0722], "float32")
    strength = (0.5 + 1.6 * light * (1 - light) * 2)[..., None]
    painted = pixels * (1 + wash[..., None] * strength)
    painted += noise(shape, 90, random)[..., None] * np.array([0.022, 0.002, -0.02], "float32")
    flecks = Image.fromarray(((random.random(shape) > 0.99965) * 255).astype("uint8"))
    flecks = np.asarray(flecks.filter(ImageFilter.MaxFilter(3))).astype("float32")[..., None] / 255
    painted += (np.array([1, 0.97, 0.86], "float32") - painted) * flecks * 0.75
    return Image.fromarray((np.clip(painted, 0, 1) * 255).astype("uint8"))


with tempfile.TemporaryDirectory() as folder:
    subprocess.run(["node", Path(__file__).with_name("cloud-kingdom.mjs"), folder], check=True)
    for name in ("day", "day-tall"):
        painting = watercolor(Image.open(Path(folder) / f"{name}.png"))
        painting.save(SKY / f"{name}.webp", quality=74, method=6)
