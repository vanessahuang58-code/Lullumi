"""Makes the fire, water and shine in painted books move.

Someone looks at each painted page and marks what should move in
scripts/moving/marks/<story id>.json (scripts/moving/README.md says how). This
script cuts the marked flames and water out of the painting, with soft edges, into
one small sheet per page (assets/moving/<story id>/page-NN.webp), and lists every
moving detail in src/reader/moving/details.ts. Never edit that file by hand.

    pip install numpy pillow
    python3 scripts/moving/cut.py && yarn prettier --write src/reader/moving/details.ts

To check marks by eye, draw them over their paintings instead, as one picture per page:

    python3 scripts/moving/cut.py --show <folder>
"""

import json
import re
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
MARKS = ROOT / "scripts/moving/marks"
BOOKS = ROOT / "assets/books"
SHEETS = ROOT / "assets/moving"
LIGHT = ROOT / "assets/moving-light"
LISTING = ROOT / "src/reader/moving/details.ts"

SIZE = 1200
"""Every painted page is a square this many pixels wide; marks use the same pixels."""

GAP = 4
"""Empty pixels between two cut-outs on a sheet, so neither shows at the other's edge."""

KINDS = {"fire", "glow", "water", "shine"}


def erase(patch, hole):
    """Fills the hole in a patch smoothly from the pixels around it."""
    filled = patch.copy()
    filled[hole] = patch[~hole].mean(axis=0)
    for _ in range(max(patch.shape[:2]) * 12):
        edges = np.pad(filled, ((1, 1), (1, 1), (0, 0)), mode="edge")
        around = (edges[:-2, 1:-1] + edges[2:, 1:-1] + edges[1:-1, :-2] + edges[1:-1, 2:]) / 4
        filled[hole] = around[hole]
    return filled


def cut_flame(painting, x, y, w, h):
    """A flame on clear ground, and the ground without it, both around the flame's spot."""
    pad_x, pad_top, pad_bottom = round(w * 0.7), round(h * 0.25), round(h * 0.15)
    box = clip_box(x - w / 2 - pad_x, y - h - pad_top, x + w / 2 + pad_x, y + pad_bottom)
    left, top, right, bottom = box
    patch = painting[top:bottom, left:right]
    rows, columns = np.mgrid[top:bottom, left:right] + 0.5
    # A flame is widest low down and comes to a point at its tip.
    rise = (y - rows) / h
    half = np.where(rise < 0.3, w / 2, w / 2 * np.clip((1.1 - rise) / 0.8, 0, 1) ** 0.75)
    hole = (rise > -0.04) & (rise < 1.1) & (np.abs(columns - x) <= half + 1)
    ground = erase(patch, hole)
    difference = np.abs(patch - ground).max(axis=2)
    clear = np.clip(difference / 40, 0, 1) * hole
    soft = blur(clear, max(1, w * 0.04))
    ground_soft = blur(hole.astype(float), max(1, w * 0.05))
    return box, with_alpha(patch, soft), with_alpha(ground, np.clip(ground_soft * 1.6, 0, 1))


def cut_water(painting, area, holes, feather):
    """The water inside an area (less its holes), fading out toward the area's edges."""
    mask = Image.new("L", (SIZE, SIZE))
    draw = ImageDraw.Draw(mask)
    draw.polygon([tuple(point) for point in area], fill=255)
    for hole in holes:
        draw.polygon([tuple(point) for point in hole], fill=0)
    inside = np.asarray(mask, dtype=float) / 255
    # Blurred, then stretched so it reaches nothing right at the edge. Water that runs off
    # the page keeps its strength there, because the page's own edge hides it.
    grown = np.pad(inside, SIZE // 8, mode="edge")
    soft = blur(grown, feather / 2)[SIZE // 8 : -SIZE // 8, SIZE // 8 : -SIZE // 8]
    alpha = np.clip(soft * 2 - 1, 0, 1)
    rows, columns = np.nonzero(alpha > 0.01)
    if not len(rows):
        raise SystemExit(f"Nothing left of the water at {area[0]}: use a smaller feather")
    box = (columns.min(), rows.min(), columns.max() + 1, rows.max() + 1)
    left, top, right, bottom = (int(edge) for edge in box)
    return (left, top, right, bottom), with_alpha(
        painting[top:bottom, left:right], alpha[top:bottom, left:right]
    )


def glow_color(painting, x, y, r):
    """The color of a light at its brightest, as a full, bright hex color."""
    left, top, right, bottom = clip_box(x - r, y - r, x + r, y + r)
    pixels = painting[top:bottom, left:right].reshape(-1, 3)
    brightest = pixels[np.argsort(pixels.sum(axis=1))[-max(1, len(pixels) // 5) :]]
    color = brightest.mean(axis=0)
    return "#" + "".join(f"{round(c):02x}" for c in color * 255 / max(1, color.max()))


def blur(mask, radius):
    """A soft (Gaussian) blur; Pillow's own only takes whole-number pixels, which bands."""
    reach = max(1, int(radius * 3))
    offsets = np.arange(-reach, reach + 1)
    weights = np.exp(-(offsets**2) / (2 * radius**2))
    weights /= weights.sum()
    rows, columns = mask.shape
    down = np.pad(mask, ((reach, reach), (0, 0)), mode="edge")
    mask = sum(w * down[i : i + rows] for i, w in enumerate(weights))
    across = np.pad(mask, ((0, 0), (reach, reach)), mode="edge")
    return sum(w * across[:, i : i + columns] for i, w in enumerate(weights))


def with_alpha(colors, alpha):
    pixels = np.dstack([colors, alpha * 255])
    return Image.fromarray(np.clip(pixels, 0, 255).round().astype(np.uint8), "RGBA")


def clip_box(left, top, right, bottom):
    return tuple(int(min(SIZE, max(0, round(edge)))) for edge in (left, top, right, bottom))


class Sheet:
    """Cut-outs packed onto one picture, in rows."""

    def __init__(self):
        self.pieces = []

    def add(self, piece):
        self.pieces.append(piece)
        return len(self.pieces) - 1

    def pack(self):
        """The finished picture, and where each piece landed on it."""
        width = max([600, *(piece.width for piece in self.pieces)])
        spots = [(0, 0)] * len(self.pieces)
        x = y = row = 0
        for index in sorted(range(len(self.pieces)), key=lambda i: -self.pieces[i].height):
            piece = self.pieces[index]
            if x + piece.width > width:
                x, y, row = 0, y + row + GAP, 0
            spots[index] = (x, y)
            x += piece.width + GAP
            row = max(row, piece.height)
        sheet = Image.new("RGBA", (width, y + row))
        for piece, spot in zip(self.pieces, spots):
            sheet.paste(piece, spot)
        return sheet, spots


def page_details(book, page, marks):
    """Cuts one page's sheet; returns its details as TypeScript, and the sheet if it has one."""
    where = f"{book} page {page}"
    if unknown := set(marks) - KINDS:
        raise SystemExit(f"{where}: unknown kinds {sorted(unknown)}")
    with Image.open(BOOKS / book / f"page-{page:02d}.webp") as image:
        if image.size != (SIZE, SIZE):
            raise SystemExit(f"{where}: the painting is {image.size}, not {SIZE}px square")
        painting = np.asarray(image.convert("RGB"), dtype=float)

    sheet = Sheet()
    water, fire = [], []
    for mark in marks.get("water", []):
        dx, dy = mark["flow"]
        feather = mark.get("feather", 24)
        box, piece = cut_water(painting, mark["area"], mark.get("holes", []), feather)
        water.append((box, sheet.add(piece), dx, dy))
    for x, y, w, h in marks.get("fire", []):
        box, flame, ground = cut_flame(painting, x, y, w, h)
        color = glow_color(painting, x, y - h * 0.4, w * 0.4)
        fire.append((box, sheet.add(flame), sheet.add(ground), (x, y - h * 0.45, h * 1.5), color))

    picture, spots = sheet.pack() if sheet.pieces else (None, [])

    def cut(box, piece):
        left, top, right, bottom = box
        return f"[{left}, {top}, {right - left}, {bottom - top}, {spots[piece][0]}, {spots[piece][1]}]"

    parts = []
    if picture:
        size = f"[{picture.width}, {picture.height}]"
        parts.append(f"sheet: {{ picture: {sheet_name(book, page)}, size: {size} }}")
    if water:
        items = [f"{{ cut: {cut(b, p)}, flow: [{dx}, {dy}] }}" for b, p, dx, dy in water]
        parts.append(f"water: [{', '.join(items)}]")
    if fire:
        items = [
            f"{{ flame: {cut(b, f)}, ground: {cut(b, g)}, "
            f"glow: [{', '.join(str(round(n)) for n in glow)}, '{color}'] }}"
            for b, f, g, glow, color in fire
        ]
        parts.append(f"fire: [{', '.join(items)}]")
    if glows := marks.get("glow"):
        items = [f"[{x}, {y}, {r}, '{glow_color(painting, x, y, r * 0.4)}']" for x, y, r in glows]
        parts.append(f"glow: [{', '.join(items)}]")
    if shines := marks.get("shine"):
        parts.append(f"shine: [{', '.join(str(list(shine)) for shine in shines)}]")
    return "{ " + ", ".join(parts) + " }", picture


def make_light():
    """The two soft white pictures the app tints and moves: a round glow and a band of sheen."""
    LIGHT.mkdir(parents=True, exist_ok=True)
    rows, columns = (np.mgrid[:128, :128] + 0.5) / 64 - 1
    glow = np.clip(1 - np.hypot(rows, columns), 0, 1) ** 1.8
    save_white(glow, "glow")
    across = (np.arange(128) + 0.5) / 64 - 1
    band = 0.5 * np.cos(across * np.pi / 2) ** 4 + 0.35 * np.exp(-(((across - 0.45) / 0.07) ** 2))
    save_white(np.tile(band, (16, 1)), "sheen")


def save_white(alpha, name):
    white = np.full((*alpha.shape, 3), 255.0)
    with_alpha(white, alpha).save(LIGHT / f"{name}.webp", lossless=True)


def camel(book, page):
    return re.sub(r"-(.)", lambda m: m[1].upper(), f"{book}-page{page:02d}")


def sheet_name(book, page):
    return f"{camel(book, page)}Sheet"


def show(folder):
    """Draws every mark over its painting: fire red, glow yellow, water blue, shine green."""
    folder.mkdir(parents=True, exist_ok=True)
    for file in sorted(MARKS.glob("*.json")):
        for number, marks in json.loads(file.read_text()).items():
            with Image.open(BOOKS / file.stem / f"page-{int(number):02d}.webp") as image:
                page = image.convert("RGB")
            draw = ImageDraw.Draw(page)
            for x, y, w, h in marks.get("fire", []):
                draw.rectangle((x - w / 2, y - h, x + w / 2, y), outline="red", width=2)
            for x, y, r in marks.get("glow", []):
                draw.ellipse((x - r, y - r, x + r, y + r), outline="yellow", width=4)
            for water in marks.get("water", []):
                for outline in [water["area"], *water.get("holes", [])]:
                    draw.polygon([tuple(point) for point in outline], outline="cyan", width=4)
            for x, y, w, h, roundness in marks.get("shine", []):
                corner = min(w, h) / 2 * roundness
                draw.rounded_rectangle((x, y, x + w, y + h), corner, outline="lime", width=4)
            page.save(folder / f"{file.stem}-{int(number):02d}.jpg", quality=85)


def main():
    make_light()
    shutil.rmtree(SHEETS, ignore_errors=True)
    imports, rows = [], []
    for file in sorted(MARKS.glob("*.json")):
        book = file.stem
        for number, marks in sorted(json.loads(file.read_text()).items(), key=lambda p: int(p[0])):
            page = int(number)
            details, picture = page_details(book, page, marks)
            name = f"page-{page:02d}.webp"
            if picture:
                (SHEETS / book).mkdir(parents=True, exist_ok=True)
                picture.save(SHEETS / book / name, quality=82, alpha_quality=80, method=6)
                imports.append(f"import {sheet_name(book, page)} from '@/assets/moving/{book}/{name}';")
            imports.append(f"import {camel(book, page)} from '@/assets/books/{book}/{name}';")
            rows.append(f"  [{camel(book, page)}, {details}],")
    LISTING.write_text(
        "\n".join(
            [
                "// Made by scripts/moving/cut.py; do not edit.",
                *imports,
                "",
                "import type { MovingDetails } from './types';",
                "",
                "/** What moves in each painted page, keyed by its picture. */",
                "export const movingDetails: ReadonlyMap<number, MovingDetails> = new Map<number, MovingDetails>([",
                *rows,
                "]);",
                "",
            ]
        )
    )
    print(f"{len(rows)} pages with moving details")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--show"]:
        show(Path(sys.argv[2]))
    else:
        main()
