"""Makes the fire, water, vapor and shine in painted books move.

Someone looks at each painted page and marks what should move in
scripts/moving/marks/<story id>.json (scripts/moving/README.md says how). This
script puts everything a page needs on one small sheet (assets/moving/<story id>/
page-NN.webp): flames and water cut out of the painting with soft edges, and soft light
and vapor in the painting's own colors. It lists every moving detail in
src/reader/moving/books/<story id>.ts, with an index beside that folder. Never edit
those files by hand.

    pip install numpy pillow
    python3 scripts/moving/cut.py && yarn prettier --write src/reader/moving

To check marks by eye, draw them over their paintings instead, as one picture per page:

    python3 scripts/moving/cut.py --show <folder>
"""

import json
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
LISTING = ROOT / "src/reader/moving"
PRINTS = ROOT / "src/reader/paintedPages.json"
"""Every painted page's fingerprint, listed by scripts/painted-pages.mjs."""
PAINTINGS = ROOT / "scripts/moving/paintings.json"
"""Which painting each page's marks were made for, so a repainted page can't go unnoticed."""

SIZE = 1200
"""Every painted page is a square this many pixels wide; marks use the same pixels."""

GAP = 4
"""Empty pixels between two cut-outs on a sheet, so neither shows at the other's edge."""

LIGHT_SIZE = 64
"""A soft light's width on the sheet; so soft that it can be shown much larger."""

WISP_SIZE = (80, 240)
"""A wisp of vapor's height and width on the sheet, also shown larger, and stretched to fit its place."""

KINDS = {"fire", "glow", "water", "vapor", "shine"}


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


def cut_water(painting, area, holes, feather, flow, glints):
    """The water inside an area (less its holes), fading out toward the area's edges.

    Thin glints of light are painted onto it along its flow. They run with it, so even
    calm, even-colored water shows that it moves.
    """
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
    if not (alpha > 0.5).any():
        raise SystemExit(f"Nothing left of the water at {area[0]}: use a smaller feather")
    box = (columns.min(), rows.min(), columns.max() + 1, rows.max() + 1)
    left, top, right, bottom = (int(edge) for edge in box)
    patch, alpha = painting[top:bottom, left:right], alpha[top:bottom, left:right]
    light = 0.5 * brightest(patch[alpha > 0.5]) + 0.5 * 255
    streaks = glints * ripples(alpha.shape, falling=abs(flow[1]) > abs(flow[0]))[..., None]
    return (left, top, right, bottom), with_alpha(patch + (light - patch) * streaks, alpha)


def ripples(shape, falling):
    """Scattered thin streaks, from 0 to 1, lying the way the water runs."""
    noise = np.random.default_rng(1).normal(size=shape)
    noise = blur(noise, *((14, 1.6) if falling else (1.6, 14)))
    return np.clip(noise / noise.std() - 1.2, 0, 1)


def around(painting, x, y, r):
    left, top, right, bottom = clip_box(x - r, y - r, x + r, y + r)
    return painting[top:bottom, left:right]


def brightest(pixels):
    """The average color of the brightest fifth of some pixels."""
    pixels = pixels.reshape(-1, 3)
    return pixels[np.argsort(pixels.sum(axis=1))[-max(1, len(pixels) // 5) :]].mean(axis=0)


def make_light(pixels):
    """A soft round light in the color that these pixels shine in."""
    color = brightest(pixels)
    # Rounded, so that lights that look the same share one piece of the sheet.
    color = (color / max(1, color.max()) * 16).round() / 16 * 255
    half = LIGHT_SIZE / 2
    rows, columns = (np.mgrid[:LIGHT_SIZE, :LIGHT_SIZE] + 0.5) / half - 1
    alpha = np.clip(1 - np.hypot(rows, columns), 0, 1) ** 1.8
    return with_alpha(np.broadcast_to(color, (*alpha.shape, 3)), alpha)


def make_wisp(pixels, nth):
    """A curling wisp of vapor to drift over these pixels; the page's `nth` wisp curls its own way."""
    height, width = WISP_SIZE
    rows, columns = np.mgrid[:height, :width] + 0.5
    along, up = columns / width, rows / height
    alpha = np.zeros(WISP_SIZE)
    turn = nth * 2.1
    # Strands side by side that swell and thin out as one curl, and never cross.
    for offset, strength in ((-0.17, 0.6), (0, 1), (0.16, 0.7)):
        sway = np.sin(2 * np.pi * along * 0.9 + turn + offset * 3)
        middle = 0.5 + offset + 0.15 * sway
        thickness = 0.08 + 0.04 * np.sin(2 * np.pi * along * 1.3 + turn + offset * 20)
        alpha = np.maximum(alpha, strength * np.exp(-(((up - middle) / thickness) ** 2)))
    ends = np.sin(np.pi * along) ** 1.2 * np.sin(np.pi * up) ** 0.7
    alpha = blur(alpha * ends, 2.5, 5)
    sky = np.median(pixels.reshape(-1, 3), axis=0)
    # White vapor can't be seen on a nearly white page: there it is a soft shadow.
    pale = sky.min() > 215
    color = sky * (0.72, 0.8, 0.88) if pale else 0.4 * brightest(pixels) + 0.6 * 255
    return with_alpha(np.broadcast_to(color, (*alpha.shape, 3)), alpha)


def blur(mask, down, across=None):
    """A soft (Gaussian) blur; Pillow's own only takes whole-number pixels, which bands."""
    for axis, radius in enumerate((down, down if across is None else across)):
        reach = max(1, int(radius * 3))
        offsets = np.arange(-reach, reach + 1)
        weights = np.exp(-(offsets**2) / (2 * radius**2))
        lines = np.moveaxis(mask, axis, 0)
        padded = np.pad(lines, ((reach, reach), (0, 0)), mode="edge")
        lines = sum(w * padded[i : i + len(lines)] for i, w in enumerate(weights / weights.sum()))
        mask = np.moveaxis(lines, 0, axis)
    return mask


def with_alpha(colors, alpha):
    pixels = np.dstack([colors, alpha * 255])
    return Image.fromarray(np.clip(pixels, 0, 255).round().astype(np.uint8), "RGBA")


def clip_box(left, top, right, bottom):
    return tuple(int(min(SIZE, max(0, round(edge)))) for edge in (left, top, right, bottom))


class Sheet:
    """Pieces packed onto one picture, in rows."""

    def __init__(self):
        self.pieces = []
        self.crops = []

    def add(self, piece):
        """The piece's box on the sheet, filled in by `pack`; pieces that look alike share one."""
        for index, other in enumerate(self.pieces):
            if other.size == piece.size and other.tobytes() == piece.tobytes():
                return self.crops[index]
        self.pieces.append(piece)
        self.crops.append([0, 0, *piece.size])
        return self.crops[-1]

    def pack(self):
        """Gives each piece its spot, and returns the finished picture."""
        width = max([600, *(piece.width for piece in self.pieces)])
        x = y = row = 0
        for index in sorted(range(len(self.pieces)), key=lambda i: -self.pieces[i].height):
            piece = self.pieces[index]
            if x + piece.width > width:
                x, y, row = 0, y + row + GAP, 0
            self.crops[index][:2] = x, y
            x += piece.width + GAP
            row = max(row, piece.height)
        picture = Image.new("RGBA", (width, y + row))
        for piece, crop in zip(self.pieces, self.crops):
            picture.paste(piece, tuple(crop[:2]))
        return picture


def cut_page(painting, marks):
    """What moves on one page, as the app's MovingDetails, and its sheet if it needs one."""
    sheet = Sheet()
    cut_outs = {"water": [], "glow": [], "fire": [], "vapor": []}

    def light(x, y, r, core):
        crop = sheet.add(make_light(around(painting, x, y, core)))
        return {"box": page_box(x - r, y - r, x + r, y + r), "crop": crop}

    for mark in marks.get("water", []):
        box, piece = cut_water(
            painting,
            mark["area"],
            holes=mark.get("holes", []),
            feather=mark.get("feather", 24),
            flow=mark["flow"],
            glints=mark.get("glints", 0.5),
        )
        cut_outs["water"].append(
            {"box": page_box(*box), "crop": sheet.add(piece), "flow": mark["flow"]}
        )
    for x, y, r in marks.get("glow", []):
        cut_outs["glow"].append(light(x, y, r, r * 0.4))
    for x, y, w, h in marks.get("fire", []):
        box, flame, ground = cut_flame(painting, x, y, w, h)
        cut_outs["fire"].append(
            {
                "box": page_box(*box),
                "flame": sheet.add(flame),
                "ground": sheet.add(ground),
                "light": light(x, y - h * 0.45, h * 1.5, w * 0.4),
            }
        )
    for nth, (x, y, w, h) in enumerate(marks.get("vapor", [])):
        wisp = make_wisp(painting[y : y + h, x : x + w], nth)
        # It drifts a third of its place and fills the rest, so it never leaves it.
        if h > w:
            rise = round(h / 3)
            box, flow = page_box(x, y + rise / 2, x + w, y + h - rise / 2), [0, -rise]
            wisp = wisp.transpose(Image.Transpose.ROTATE_90)
        else:
            drift = round(w / 3)
            box, flow = page_box(x + drift / 2, y, x + w - drift / 2, y + h), [drift, 0]
        cut_outs["vapor"].append({"box": box, "crop": sheet.add(wisp), "flow": flow})

    details = {}
    picture = None
    if sheet.pieces:
        picture = sheet.pack()
        details["cutOuts"] = {
            "sheet": {"picture": None, "size": list(picture.size)},
            **{kind: found for kind, found in cut_outs.items() if found},
        }
    if shine := marks.get("shine"):
        details["shine"] = shine
    return details, picture


def page_box(left, top, right, bottom):
    """A box as the app reads it: left, top, width and height."""
    return [round(left), round(top), round(right - left), round(bottom - top)]


def read_painting(book, page):
    with Image.open(painting_file(book, page)) as image:
        if image.size != (SIZE, SIZE):
            raise SystemExit(f"{book} page {page}: the painting is {image.size}, not {SIZE}px square")
        return np.asarray(image.convert("RGB"), dtype=float)


def painting_file(book, page):
    return BOOKS / book / f"page-{page:02d}.webp"


def read_marks():
    """Every marked book's pages: (story id, {page number: marks})."""
    for file in sorted(MARKS.glob("*.json")):
        pages = {int(number): marks for number, marks in json.loads(file.read_text()).items()}
        for page, marks in pages.items():
            if unknown := set(marks) - KINDS:
                raise SystemExit(f"{file.stem} page {page}: unknown kinds {sorted(unknown)}")
        yield file.stem, dict(sorted(pages.items()))


def make_sheen():
    """The soft white band of light that glides over shiny things."""
    LIGHT.mkdir(parents=True, exist_ok=True)
    across = (np.arange(128) + 0.5) / 64 - 1
    band = 0.5 * np.cos(across * np.pi / 2) ** 4 + 0.35 * np.exp(-(((across - 0.45) / 0.07) ** 2))
    alpha = np.tile(band, (16, 1))
    white = np.full((*alpha.shape, 3), 255.0)
    with_alpha(white, alpha).save(LIGHT / "sheen.webp", lossless=True)


def show(folder):
    """Draws the marks over their paintings: fire red, glow yellow, water blue, vapor white, shine green."""
    folder.mkdir(parents=True, exist_ok=True)
    for book, pages in read_marks():
        for number, marks in pages.items():
            with Image.open(painting_file(book, number)) as image:
                page = image.convert("RGB")
            draw = ImageDraw.Draw(page)
            for x, y, w, h in marks.get("fire", []):
                draw.rectangle((x - w / 2, y - h, x + w / 2, y), outline="red", width=2)
            for x, y, r in marks.get("glow", []):
                draw.ellipse((x - r, y - r, x + r, y + r), outline="yellow", width=4)
            for water in marks.get("water", []):
                for outline in [water["area"], *water.get("holes", [])]:
                    draw.polygon([tuple(point) for point in outline], outline="cyan", width=4)
            for x, y, w, h in marks.get("vapor", []):
                draw.rectangle((x, y, x + w, y + h), outline="white", width=4)
            for x, y, w, h, roundness in marks.get("shine", []):
                corner = min(w, h) / 2 * roundness
                draw.rounded_rectangle((x, y, x + w, y + h), corner, outline="lime", width=4)
            page.save(folder / f"{book}-{number:02d}.jpg", quality=85)


def main():
    make_sheen()
    shutil.rmtree(SHEETS, ignore_errors=True)
    shutil.rmtree(LISTING / "books", ignore_errors=True)
    (LISTING / "books").mkdir()
    prints = json.loads(PRINTS.read_text())
    paintings = {}
    for book, pages in read_marks():
        paintings[book] = {}
        imports, rows = [], []
        for page, marks in pages.items():
            paintings[book][page] = prints[book].split()[page - 1]
            details, picture = cut_page(read_painting(book, page), marks)
            text = json.dumps(details)
            if picture:
                file = f"{book}/page-{page:02d}.webp"
                (SHEETS / book).mkdir(parents=True, exist_ok=True)
                picture.save(SHEETS / file, quality=82, alpha_quality=80, method=6)
                imports.append(f"import sheet{page} from '@/assets/moving/{file}';")
                text = text.replace('"picture": null', f'"picture": sheet{page}')
            rows.append(f"  [{page}, {text}],")
        write_listing(
            LISTING / "books" / f"{book}.ts",
            *imports,
            "",
            "import type { MovingPages } from '../types';",
            "",
            "const pages: MovingPages = new Map([",
            *rows,
            "]);",
            "export default pages;",
        )
    write_listing(
        LISTING / "index.ts",
        "import type { MovingPages } from './types';",
        "",
        "/** What moves in each painted book, by story id, loaded only when the book is opened. */",
        "export const movingBooks: ReadonlyMap<",
        "  string,",
        "  () => Promise<{ readonly default: MovingPages }>",
        "> = new Map([",
        *(f"  ['{book}', () => import('./books/{book}')]," for book in paintings),
        "]);",
    )
    PAINTINGS.write_text(json.dumps(paintings, indent=2) + "\n")
    print(f"{sum(map(len, paintings.values()))} pages with moving details")


def write_listing(file, *lines):
    header = "// Made by scripts/moving/cut.py; do not edit."
    file.write_text("\n".join([header, *lines, ""]))


if __name__ == "__main__":
    if sys.argv[1:2] == ["--show"]:
        show(Path(sys.argv[2]))
    else:
        main()
