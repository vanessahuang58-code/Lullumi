import { findBlocked, isBlockedWord } from '@/safety/blockedWords';

import { rawDecks, rawSettings } from './ingredientsData';
import { storyText } from './storyText';
import { isStoryKind, type StoryKind } from './types';

/** The ingredient lists in `data/story-ingredients/`, by the name the mixer uses. */
export type DeckName =
  | 'animals'
  | 'creatures'
  | 'foods'
  | 'objects'
  | 'play'
  | 'weather'
  | 'cultures'
  | 'jobs'
  | 'plants'
  | 'travel'
  | 'music'
  | 'buildings'
  | 'clothes'
  | 'feelings'
  | 'sounds'
  | 'quirks';

export type RawDecks = Readonly<Record<DeckName, readonly (readonly [string, string])[]>>;

/** A row of `settings-sample.csv`. */
export interface RawSetting {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
  readonly at: string;
  readonly see: string;
  readonly hear: string;
  readonly smell: string;
  readonly food: string;
  /** `day`, `night` or `both`. */
  readonly time: string;
  /** Story kinds it suits, lowercase: silly, mystery, teamwork, galaxy, bedtime. */
  readonly fits: readonly string[];
}

/** One ingredient: "narwhal" in the Ocean group of the animals list. */
export interface Ingredient {
  readonly text: string;
  readonly group: string;
  readonly deck: DeckName;
}

/** Where an animal lives, so a story's place and its animals match (ocean stories meet dolphins). */
export type Habitat =
  | 'ocean'
  | 'water'
  | 'forest'
  | 'jungle'
  | 'savanna'
  | 'desert'
  | 'snow'
  | 'farm'
  | 'garden'
  | 'island'
  | 'space'
  | 'sky'
  | 'town'
  | 'home'
  | 'long-ago';

const animalHabitats: Readonly<Record<string, Habitat | undefined>> = {
  Ocean: 'ocean',
  'Rivers, lakes and wetlands': 'water',
  'Forest and woodland': 'forest',
  'Jungle and rainforest': 'jungle',
  'Savanna and grassland': 'savanna',
  Desert: 'desert',
  'Polar and mountain': 'snow',
  'Pets and farm': 'farm',
  'Insects and tiny creatures': 'garden',
  'Australia and islands': 'island',
  'Dinosaurs and prehistoric reptiles': 'long-ago',
  'Extinct (long ago and recent)': 'long-ago',
};

/** Sea animals listed in other groups (the narwhal is in "Polar and mountain"). */
const seaAnimal =
  /\b(whale|dolphin|narwhal|porpoise|seal|sea lion|walrus|shark|ray|octopus|squid|jellyfish|seahorse|manatee|dugong|orca|starfish|sea star|crab|lobster|coral|clam|oyster|eel|fish|puffin|penguin|otter)$/;

/** Where an animal lives; none for animals found in many places (birds, rare animals). */
export function habitatOfAnimal(animal: Pick<Ingredient, 'text' | 'group'>): Habitat | undefined {
  const own = animalHabitats[animal.group];
  if (own !== 'water' && seaAnimal.test(animal.text.toLowerCase())) return 'ocean';
  return own;
}

/** Animals only met in their own place, the way ocean friends stay in the sea. */
export function staysHome(habitat: Habitat | undefined): boolean {
  return habitat === 'ocean' || habitat === 'water' || habitat === 'long-ago';
}

/** Every ingredient that is safe for stories, by list. Items with a blocked word are left out. */
export const decks: Readonly<Record<DeckName, readonly Ingredient[]>> = Object.fromEntries(
  (Object.keys(rawDecks) as DeckName[]).map((deck) => [
    deck,
    rawDecks[deck]
      .filter(([text]) => !text.split(/[\s-]+/).some(isBlockedWord))
      .map(([text, group]) => ({ text, group, deck })),
  ]),
) as unknown as Record<DeckName, readonly Ingredient[]>;

/** The ingredients of one group of a list. */
export function group(deck: DeckName, name: string): readonly Ingredient[] {
  return decks[deck].filter((item) => item.group === name);
}

/** A place a story can happen, with what you see, hear and smell there. */
export interface Setting {
  readonly id: string;
  /** How the story says it is there: "at a coral reef", "in Japan". */
  readonly at: string;
  readonly see: string;
  readonly hear: string;
  readonly smell: string;
  readonly food: string;
  readonly time: 'day' | 'night' | 'both';
  /** The story kinds it suits. */
  readonly fits: readonly StoryKind[];
  readonly habitat?: Habitat;
  /** Words that point to it in a child's idea. */
  readonly words: readonly string[];
}

const settingHabitats: readonly (readonly [RegExp, Habitat])[] = [
  [/coral|sea|ocean|submarine|harbou?r|beach|ferry|island|underwater|lighthouse/i, 'ocean'],
  [/canal|river|lake|falls|oasis|bath/i, 'water'],
  [/rainforest|jungle/i, 'jungle'],
  [/bamboo|forest|meadow|firefly|canyon|yellowstone/i, 'forest'],
  [/glacier|snow|alaska|greenland|everest/i, 'snow'],
  [/desert|pyramid|egypt/i, 'desert'],
  [/farm|rodeo/i, 'farm'],
  [/moon|mars|venus|saturn|comet|nebula|space|star/i, 'space'],
  [/cloud|balloon|rooftop|flying/i, 'sky'],
  [/dinosaur|viking|medieval|long ago|old-time/i, 'long-ago'],
  [/kitchen|backyard|blanket fort|attic|house|car ride|dollhouse|teapot|music box/i, 'home'],
];

function settingFromRaw(raw: RawSetting): Setting {
  const habitat = settingHabitats.find(([pattern]) => pattern.test(raw.name))?.[1];
  return {
    id: `place:${raw.id}`,
    at: raw.at,
    see: raw.see,
    hear: raw.hear,
    smell: raw.smell.startsWith('nothing') ? '' : raw.smell,
    food: raw.food,
    time: raw.time === 'day' || raw.time === 'night' ? raw.time : 'both',
    fits: raw.fits.filter(isStoryKind),
    ...(habitat && { habitat }),
    words: raw.name
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length > 2 && !placeFillerWords.has(w)),
  };
}

/** Words in a place's name that don't point to it on their own. */
const placeFillerWords = new Set([
  'the',
  'and',
  'with',
  'for',
  'where',
  'after',
  'before',
  'day',
  'night',
  'time',
  'old',
  'long',
  'ago',
  'first',
  'great',
  'little',
  'new',
  'school',
  'house',
]);

/** The places from `settings-sample.csv`. */
/** The sample places, without any whose words have a blocked word. */
export const sampleSettings: readonly Setting[] = rawSettings
  .map(settingFromRaw)
  .filter((place) => !findBlocked(storyText(place).join('\n')).length);
