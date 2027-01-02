"""Picks each book's frame and cover colors to match the book, into src/reader/bookTones.json.

Never edit that file by hand. After adding or painting books, run

    python3 scripts/book-tones.py        (needs Pillow)

A book about the sea gets silver (Vanessa, 2027-01-01). Any other book goes by its
painted pages: the color it has most more of than the other books do, since nearly
every painting is full of warm skin and wood. An unpainted one goes by its words,
then its shelf. Gold is what the app uses for a book that isn't listed.
"""

import colorsys
import json
import re
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parent.parent
out = root / 'src/reader/bookTones.json'

sea = r"mermaid|ocean|\bsea|\breef|\bcoral|whale|dolphin|octopus|seahorse|\bshark|\bfish\b|jellyfish|\bpearl|submarine|\btide|narwhal|lighthouse"
words = {
    'rose': r'princess|ballet|\brose|cupcake|\bcake|heart|love|unicorn|fairy|candy|\bpink',
    'leaf': r'garden|forest|\btree|jungle|frog|dinosaur|\bleaf|\bseed|turtle|caterpillar|\bdragon|meadow|\bfarm',
    'sky': r'snow|\bice|winter|cloud|\brain|robot|rocket|\bsky|penguin|blue|train\b',
    'violet': r'\bmoon|\bstar|night|dream|magic|galaxy|planet|space|sleep|wizard|witch|shadow',
}
shelves = {
    'sleepy': 'violet', 'magic': 'violet', 'mysteries': 'violet', 'sparkle': 'rose',
    'fairytales': 'rose', 'robots': 'sky', 'learn': 'sky', 'adventure': 'leaf',
}
# Vanessa said yes to these colors on this book's own pictures.
picked = {'how-lumis-tail-learned-to-glow': 'violet'}
# The twelfths of the color wheel, from red, that make each tone.
hues = {'gold': (0, 1), 'leaf': (2, 3, 4, 5), 'sky': (6, 7), 'violet': (8, 9), 'rose': (10, 11)}
# Lifts colors that hardly show anywhere, so a speck of one doesn't decide.
floor = 0.06


def shares(folder):
    """How much of a book's color is each tone's, from a handful of its pages."""
    weight = dict.fromkeys(hues, 0.0)
    pages = sorted(folder.glob('*.webp'))
    for page in pages[:: max(1, len(pages) // 4)]:
        for r, g, b in Image.open(page).convert('RGB').resize((24, 24)).getdata():
            strength = max(r, g, b) - min(r, g, b)
            hue = int(colorsys.rgb_to_hsv(r, g, b)[0] * 12) % 12
            tone = next(name for name, bins in hues.items() if hue in bins)
            weight[tone] += strength
    total = sum(weight.values()) or 1
    return folder.name, {tone: amount / total for tone, amount in weight.items()}


def library():
    """Each book's id, its title and blurb, and its shelf."""
    text = (root / 'src/stories/library.ts').read_text()
    for entry in re.split(r'\n  \{\n', text)[1:]:
        book = re.search(r"id: '([^']+)'", entry).group(1)
        said = entry[entry.index('title:') : entry.index('pages:')].lower()
        shelf = re.search(r"genre: '([^']+)'", entry)
        yield book, said, shelf and shelf.group(1)


def main():
    with ProcessPoolExecutor() as pool:
        painted = dict(pool.map(shares, sorted((root / 'assets/books').iterdir()), chunksize=8))
    usual = {t: sum(s[t] for s in painted.values()) / len(painted) for t in hues}

    def tone(book, said, shelf):
        if book in picked:
            return picked[book]
        if len(re.findall(sea, said)) >= 2 or re.search(sea, said[: said.find('\n')]):
            return 'silver'
        if book in painted:
            return max(hues, key=lambda t: (painted[book][t] + floor) / (usual[t] + floor))
        return next((t for t, match in words.items() if re.search(match, said)), None) or shelves.get(shelf, 'gold')

    tones = {book: tone(book, said, shelf) for book, said, shelf in library()}
    listed = {book: t for book, t in sorted(tones.items()) if t != 'gold'}
    out.write_text(json.dumps(listed, indent=2) + '\n')
    for name in ('gold', 'silver', *list(hues)[1:]):
        books = [b for b, t in tones.items() if t == name]
        print(len(books), name, ', '.join(books[:: max(1, len(books) // 9)]))


if __name__ == '__main__':
    main()
