"""Builds src/storyMaker/ingredientsData.ts from the story ingredient lists in data/story-ingredients/.

The Story mixer fills its story recipes with these: animals, foods, places and so on. Each list is a
CSV of `item,group`; settings-sample.csv has more columns (what you see, hear and smell there).
Notes in brackets ("troll (gentle)") are dropped from the item. Run it again after changing a list:

    python3 scripts/stories/build_ingredients.py
"""

import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'data/story-ingredients'
OUT = ROOT / 'src/storyMaker/ingredientsData.ts'

DECKS = {
    'animals': 'animals.csv',
    'creatures': 'magical-creatures.csv',
    'foods': 'foods.csv',
    'objects': 'objects.csv',
    'play': 'toys-games-play.csv',
    'weather': 'weather-and-time.csv',
    'cultures': 'cultures-and-celebrations.csv',
    'jobs': 'jobs-and-people.csv',
    'plants': 'plants.csv',
    'travel': 'vehicles-and-travel.csv',
    'music': 'music.csv',
    'buildings': 'homes-and-buildings.csv',
    'clothes': 'clothes-and-costumes.csv',
    'feelings': 'feelings-and-kindness.csv',
    'sounds': 'sounds.csv',
    'quirks': 'characters-and-twists.csv',
}

# How a story says it is somewhere, for places whose name doesn't read well after "at the".
PLACE_AT = {
    'dinosaur days': 'back in dinosaur days',
    'bath time': 'in the bath at bath time',
    'the long car ride': 'on the long car ride',
    'Venice canals at sunset': 'by the Venice canals at sunset',
    'Paris rooftops': 'up on the Paris rooftops',
    'Amsterdam bike lanes': 'in the Amsterdam bike lanes',
    'Naples pizza street': 'on a pizza street in Naples',
    'Kyoto bamboo path': 'on a bamboo path in Kyoto',
    'Marrakech night market': 'at the Marrakech night market',
    'Reykjavik harbour': 'at the harbour in Reykjavik',
    'Mexico City chocolate shop': 'in a chocolate shop in Mexico City',
    'Chinese paper workshop long ago': 'in a paper workshop in China, long ago',
    "Saturn's ring ice rink": "on Saturn's ring ice rink",
    'Yellowstone geysers': 'by the Yellowstone geysers',
    "Mom's house kitchen": "in the kitchen at Mom's house",
    "Dad's house backyard": "in the backyard at Dad's house",
    "Grandma's kitchen table": "at Grandma's kitchen table",
    'a blanket fort in the living room': 'in a blanket fort in the living room',
    'the attic': 'up in the attic',
    'the rainforest canopy': 'high in the rainforest canopy',
    'a glacier ice cave': 'in a glacier ice cave',
    'a bamboo forest with pandas': 'in a bamboo forest with pandas',
    'a mountain meadow': 'in a mountain meadow',
    'a firefly field at dusk': 'in a firefly field at dusk',
    'a comet\'s tail': 'riding on a comet\'s tail',
    'the Lullumi sleepy nebula': 'in the Lullumi sleepy nebula',
    'Venus slow-day station': 'at the slow-day station on Venus',
    'a Mars farm': 'on a farm on Mars',
    'Mount Everest base camp': 'at the base camp of Mount Everest',
    'the Grand Canyon at dawn': 'at the Grand Canyon at dawn',
    'an Alaska snow village': 'in a snow village in Alaska',
    'a New Orleans music street': 'on a music street in New Orleans',
    'a Texas rodeo fair': 'at a rodeo fair in Texas',
    'Hawaii volcano beach': 'on a volcano beach in Hawaii',
    'a Maine lighthouse': 'at a lighthouse in Maine',
    'an ant hill city': 'in an ant hill city',
    "a giant's shoe": "inside a giant's shoe",
    'a dollhouse at midnight': 'in a dollhouse at midnight',
    'a robot city': 'in a robot city',
    'an underwater school': 'in an underwater school',
    'a flying school bus': 'on a flying school bus',
    'a vertical farm tower': 'in a vertical farm tower',
    'the moon hotel': 'at the moon hotel',
    'a town where it rains jelly beans': 'in a town where it rains jelly beans',
    'the lost-sock kingdom': 'in the lost-sock kingdom',
    'the dream garden': 'in the dream garden',
    'a carnival on a cloud': 'at a carnival on a cloud',
    'a library where books fly south for winter': 'in a library where books fly south for winter',
    'sports day at school': 'at sports day at school',
    'moving day': 'on moving day',
    'a Diwali night': 'on a Diwali night',
    'a snow day with no school': 'on a snow day with no school',
    "a grandparent's surprise visit": "on the day of a grandparent's surprise visit",
    'ancient Egypt by the pyramids': 'in ancient Egypt by the pyramids',
    'the first hot-air balloon flight': 'on the very first hot-air balloon flight',
    'Machu Picchu': 'at Machu Picchu',
    'Niagara Falls': 'at Niagara Falls',
    'Netherlands': 'in the Netherlands',
}
# Places whose name is already a phrase that says where (inside a teapot).
PLACE_PREPOSITIONS = ('inside ', 'on ', 'in ', 'under ', 'at ')
PLACE_RIDES = ('Ride',)
PLACE_COUNTRIES = ('Country',)


def clean(text):
    """The item without notes in brackets, and with tidy spaces."""
    return re.sub(r'\s+', ' ', re.sub(r'\s*\([^)]*\)', '', text)).strip()


def place_at(kind, name):
    if name in PLACE_AT:
        return PLACE_AT[name]
    if name.startswith(PLACE_PREPOSITIONS):
        return name
    if kind in PLACE_COUNTRIES:
        return f'in {name}'
    if kind in PLACE_RIDES:
        return f'on {name}'
    if re.match(r'(a|an|the) ', name):
        return f'at {name}'
    return f'at the {name}'


def read_deck(file):
    with (SOURCE / file).open(newline='') as f:
        rows = list(csv.reader(f))[1:]
    seen, out = set(), []
    for row in rows:
        if len(row) < 2 or not row[0].strip():
            continue
        item, group = clean(row[0]), row[1].strip()
        if item.lower() in seen:
            continue
        seen.add(item.lower())
        out.append([item, group])
    return out


def read_settings():
    with (SOURCE / 'settings-sample.csv').open(newline='') as f:
        rows = list(csv.DictReader(f))
    out = []
    for row in rows:
        name = clean(row['setting'])
        out.append({
            'id': row['id'],
            'kind': row['kind'],
            'name': name,
            'at': place_at(row['kind'], name),
            'see': clean(row['you_see']),
            'hear': clean(row['you_hear']),
            'smell': clean(row['you_smell']),
            'food': clean(row['local_food']),
            'time': row['best_for'],
            'fits': [t.strip().lower() for t in row['fits_story_types'].split(';') if t.strip()],
        })
    return out


def main():
    decks = {name: read_deck(file) for name, file in DECKS.items()}
    settings = read_settings()
    lines = [
        '// Generated by scripts/stories/build_ingredients.py from data/story-ingredients/: do not',
        '// edit by hand.',
        '',
        "import type { RawDecks, RawSetting } from './ingredients';",
        '',
        '/** Every ingredient list, as `[item, group]` pairs. */',
        f'export const rawDecks: RawDecks = {json.dumps(decks, ensure_ascii=False)};',
        '',
        '/** Places with what you see, hear and smell there. */',
        f'export const rawSettings: readonly RawSetting[] = {json.dumps(settings, ensure_ascii=False)};',
        '',
    ]
    OUT.write_text('\n'.join(lines))
    count = sum(len(d) for d in decks.values()) + len(settings)
    print(f'{count} ingredients written to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
