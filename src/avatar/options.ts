import garmentBoxes from './garments.json';
import petLayersJson from './pet-layers.json';
import petThings from './pet-things.json';
import sprites from './sprites.json';

/** The three painted kids a child can start from. */
export type Kid = 'girl' | 'boy' | 'boy2';
export interface KidInfo {
  readonly id: Kid;
  readonly name: string;
  readonly thumb: string;
  /** What the painting wears, for the outfit rows' titles. */
  readonly top: string;
  readonly bottom: string;
  /** The thumbnail of the painted outfit, for the "Painted" colour. */
  readonly outfitThumb: string;
  /** How many freckles the painting starts with (0 to 3). */
  readonly freckles: number;
}
export const kids: readonly KidInfo[] = [
  {
    id: 'girl',
    name: 'Long waves',
    thumb: 'look1',
    top: 'Shirt',
    bottom: 'Skirt',
    outfitThumb: 'of1',
    freckles: 2,
  },
  {
    id: 'boy',
    name: 'Cosy hoodie',
    thumb: 'blook1',
    top: 'Hoodie',
    bottom: 'Pants',
    outfitThumb: 'bof1',
    freckles: 0,
  },
  {
    id: 'boy2',
    name: 'Star cap',
    thumb: 'blook2',
    top: 'Hoodie',
    bottom: 'Pants',
    outfitThumb: 'bof1',
    freckles: 0,
  },
];
export const kidInfo = (kid: Kid): KidInfo => kids.find((k) => k.id === kid)!;

/** The painting of one kid: its size and where each recolourable part sits in its sheet. */
export const heroes = sprites.heroes as unknown as Readonly<
  Record<
    Kid,
    {
      readonly w: number;
      readonly h: number;
      readonly sheetW: number;
      readonly sheetH: number;
      /** Freckle dots, as [x, y, radius], from fewest to most. */
      readonly freckles: readonly (readonly [number, number, number])[];
      readonly layers: Readonly<
        Record<
          'skin' | 'hair' | 'eye',
          {
            readonly box: readonly [number, number, number, number];
            readonly default: number;
            readonly colors: readonly (readonly [string, string])[];
            /** Where each colour's painting sits in the sheet; null where the base already shows it. */
            readonly rows: readonly (readonly [number, number] | null)[];
          }
        >
      >;
    }
  >
>;

/** Where each garment's sheet sits on each kid, as [x, y, w, h]. */
export const garments = garmentBoxes as unknown as Readonly<
  Record<Kid, Readonly<Record<Garment, readonly [number, number, number, number]>>>
>;

export type Garment = 'top' | 'bottom' | 'shoes';

/** The thumbnail sheet: one 128 × 104 painting per name, top to bottom. */
export const thumbs = sprites.thumbs as {
  readonly w: number;
  readonly h: number;
  readonly items: readonly string[];
};

export type Named = readonly [name: string, color: string];

/** Skin tones, hair colours and eye colours: the same lists for every kid. */
export const skinTones = heroes.girl.layers.skin.colors;
export const hairColors = heroes.girl.layers.hair.colors;
export const eyeColors = heroes.girl.layers.eye.colors;

export const freckles = ['None', 'A few', 'Some', 'Lots'] as const;

/** Clothes colours. The first keeps the painting's own colours. */
export const clothColors: readonly Named[] = [
  ['Painted', ''],
  ['Navy', '#2C3A7A'],
  ['Royal blue', '#3F5BC4'],
  ['Sky blue', '#7FC0EA'],
  ['Teal', '#2A9C93'],
  ['Mint', '#9FDCC0'],
  ['Forest green', '#3D7A4A'],
  ['Lavender', '#B9A6EC'],
  ['Purple', '#7B55C9'],
  ['Plum', '#7A3D78'],
  ['Pink', '#F08DB8'],
  ['Red', '#D8474A'],
  ['Orange', '#F0924A'],
  ['Gold', '#E9B949'],
  ['Cream', '#F6E7C8'],
  ['Grey', '#9A98A8'],
  ['Black', '#2A2633'],
];

/** Patterns for tops and bottoms, in the order of their frames in the garment sheets. */
export const clothPatterns = [
  'Plain',
  'Stripes',
  'Pinstripes',
  'Polka dots',
  'Big dots',
  'Stars',
  'Tiny stars',
  'Hearts',
  'Moons',
  'Gingham',
  'Plaid',
  'Zigzag',
  'Clouds',
  'Flowers',
  'Sparkles',
] as const;

/** Patterns for shoes, in the order of their frames in the shoe sheets. */
export const shoePatterns = [
  'Plain',
  'Stars',
  'Stripes',
  'Polka dots',
  'Hearts',
  'Sparkles',
  'Zigzag',
  'Moons',
  'Gingham',
  'Flowers',
] as const;

/** The patterns each garment comes in. */
export const patternsFor: Readonly<Record<Garment, readonly string[]>> = {
  top: clothPatterns,
  bottom: clothPatterns,
  shoes: shoePatterns,
};

/** Where each pattern's swatch sits in the pattern tile sheet. */
export const patternTile: Readonly<Record<string, number>> = Object.fromEntries(
  [...clothPatterns].map((name, i) => [name, i]),
);

/** Patterns drawn in gold whatever the colour under them. */
const goldPatterns = new Set(['Stars', 'Tiny stars', 'Moons', 'Sparkles']);

/** The colour a pattern is drawn in: gold for stars and moons, else cream or ink to stand out. */
export function patternInk(pattern: string, color: string): string {
  if (goldPatterns.has(pattern)) return '#F6CC62';
  return isDark(color || '#2C3A7A') ? '#FFF4DC' : '#3A2E4A';
}

function isDark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return r * 0.3 + g * 0.59 + b * 0.11 < 150;
}

/** Hairstyles: painted ones from the thumbnail sheet, then sketches with art still to paint. */
export type HairStyle =
  | { readonly name: string; readonly thumb: string }
  | { readonly name: string; readonly sketch: number };
export const hairStyles: readonly HairStyle[] = [
  { name: 'Long waves', thumb: 'hs1' },
  { name: 'Curly', thumb: 'hs2' },
  { name: 'Top bun', thumb: 'hs3' },
  { name: 'Low buns', thumb: 'hs4' },
  { name: 'Shaggy', thumb: 'bhs1' },
  { name: 'Middle part', thumb: 'bhs2' },
  { name: 'Wavy', thumb: 'bhs3' },
  { name: 'Little ponytail', thumb: 'bhs4' },
  ...[
    'Fluffy quiff',
    'Short sides',
    'Messy fringe',
    'Spiky',
    'Curly top',
    'Side part',
    'Buzz cut',
    'Neat crop',
    'Swoop',
  ].map((name, sketch) => ({ name, sketch })),
];

/** Each kid's own hairstyle, picked first. */
export const kidHair: Readonly<Record<Kid, number>> = { girl: 0, boy: 4, boy2: 5 };

/**
 * Where an accessory goes. A kid wears one per place: picking another in the
 * same place swaps it.
 */
export type Place = 'head' | 'clip' | 'ears' | 'face' | 'neck' | 'bag';

/**
 * Accessories. `painted` frames come from the painted sheet, `drawn` ones from
 * the extras sheet. Sizes and spots are in eye-gaps (the distance between the
 * eyes) from the point between the eyes, so they fit every kid's face.
 */
export interface Accessory {
  readonly name: string;
  readonly place: Place;
  readonly sheet: 'painted' | 'drawn';
  readonly frame: number;
  readonly thumb?: string;
}
export const accessories = [
  { name: 'Princess crown', place: 'head', sheet: 'drawn', frame: 0 },
  { name: 'Star clip', place: 'clip', sheet: 'painted', frame: 0, thumb: 'mg1' },
  { name: 'Bow', place: 'clip', sheet: 'painted', frame: 1, thumb: 'mg2' },
  { name: 'Star earrings', place: 'ears', sheet: 'drawn', frame: 3 },
  { name: 'Hoop earrings', place: 'ears', sheet: 'drawn', frame: 4 },
  { name: 'Headphones', place: 'head', sheet: 'painted', frame: 2, thumb: 'mg3' },
  { name: 'Sparkly tiara', place: 'head', sheet: 'drawn', frame: 1 },
  { name: 'Flower crown', place: 'head', sheet: 'drawn', frame: 2 },
  { name: 'Glasses', place: 'face', sheet: 'painted', frame: 4, thumb: 'mg5' },
  { name: 'Heart sunglasses', place: 'face', sheet: 'drawn', frame: 9 },
  { name: 'Star cap', place: 'head', sheet: 'painted', frame: 5, thumb: 'cap' },
  { name: 'Heart clip', place: 'clip', sheet: 'drawn', frame: 5 },
  { name: 'Butterfly clip', place: 'clip', sheet: 'drawn', frame: 6 },
  { name: 'Bunny ears', place: 'head', sheet: 'drawn', frame: 7 },
  { name: 'Kitty ears', place: 'head', sheet: 'drawn', frame: 8 },
  { name: 'Star necklace', place: 'neck', sheet: 'drawn', frame: 10 },
  { name: 'Bow tie', place: 'neck', sheet: 'drawn', frame: 11 },
  { name: 'Little purse', place: 'bag', sheet: 'painted', frame: 3, thumb: 'mg4' },
] as const satisfies readonly Accessory[];
export type AccessoryName = (typeof accessories)[number]['name'];

/** An accessory a kid's painting already wears, so it isn't offered to them. */
export const paintedOn: Readonly<Record<Kid, AccessoryName | undefined>> = {
  girl: 'Star clip',
  boy: undefined,
  boy2: 'Star cap',
};

/** The painted companions, each cut into parts that move. */
export type PaintedPet = 'cat' | 'bunny' | 'fox' | 'pup' | 'moth' | 'wolf';

/** Friends painted in the final style (see `cutPets` in art.ts). */
export type CutPet =
  'lumi' | 'luna' | 'lulu' | 'dream' | 'nova' | 'barnaby' | 'cheddar' | 'mochi' | 'bramble';

/** A friend whose fur, eyes and outfit can change: one with a layer sheet in assets/avatar/pets/layers. */
export type PetId = keyof typeof petLayersJson;

/** Companions: painted friends, then newer friends drawn until their paintings are made. */
export interface Companion {
  readonly name: string;
  readonly kind: string;
  /** Whether the friend is a girl in the books, the pick the builder starts on. */
  readonly girl: boolean;
  /** The friend's dress-up layers; the Moonmoths have none. */
  readonly pet?: PetId;
  /** The painted friend's parts and thumbnail, or the frame of a drawn friend. */
  readonly art:
    | { readonly painted: PaintedPet; readonly thumb: string }
    | { readonly drawn: number }
    | { readonly cut: CutPet };
}
export const companions: readonly Companion[] = [
  { name: 'Lumi', kind: 'fox', girl: false, pet: 'fox', art: { cut: 'lumi' } },
  { name: 'Luna', kind: 'star wolf', girl: true, pet: 'wolf', art: { cut: 'luna' } },
  { name: 'Lulu', kind: 'firefly', girl: true, pet: 'firefly', art: { cut: 'lulu' } },
  { name: 'The Moonmoths', kind: 'moths', girl: true, art: { painted: 'moth', thumb: 'cp5' } },
  { name: 'Dream', kind: 'bunny', girl: true, pet: 'bunny', art: { cut: 'dream' } },
  { name: 'Nova', kind: 'cat', girl: true, pet: 'cat', art: { cut: 'nova' } },
  { name: 'Barnaby', kind: 'sleepy bear', girl: false, pet: 'bear', art: { cut: 'barnaby' } },
  {
    name: 'Cheddar',
    kind: 'moon-cheese mouse',
    girl: false,
    pet: 'mouse',
    art: { cut: 'cheddar' },
  },
  { name: 'Mochi', kind: 'panda', girl: true, pet: 'panda', art: { cut: 'mochi' } },
  { name: 'Bramble', kind: 'hedgehog', girl: true, pet: 'hedgehog', art: { cut: 'bramble' } },
];

export function companionLabel(c: Companion): string {
  return c.kind === 'moths' ? c.name : `${c.name} the ${c.kind}`;
}

/** How a friend's painting is cut for dress-up: its size, fur, eyes and where things are worn. */
export interface PetLayers {
  readonly w: number;
  readonly h: number;
  readonly parts: readonly ('body' | 'head')[];
  /** The fur's own colour, for markings on unpainted fur. */
  readonly fur: string;
  /** This friend's own markings, in sheet order after the fixed frames. */
  readonly markings: readonly string[];
  /** Each eye as [centre x, centre y, half width, half height]. */
  readonly eyes: readonly (readonly number[])[];
  /** False for a friend whose eyes are shut (Barnaby): no eye colour to change. */
  readonly eyeColor: boolean;
  /** The middle of the top of the head and its width, and the turn in degrees. */
  readonly head: readonly [number, number, number, number];
  /** The middle of the neck and its width, and the turn in degrees. */
  readonly neck: readonly [number, number, number, number];
}
export const petLayers: Readonly<Record<PetId, PetLayers>> = petLayersJson as never;

/** The fixed frames at the top of every layer sheet, before the markings. */
export const petFrame = { fur: 0, shade: 1, iris: 2, shine: 3, lashes: 4, markings: 5 } as const;

/** Girl or boy, just for the builder: girls get eyelashes. In books each friend keeps their own. */
export const petSexes = ['Girl', 'Boy'] as const;

/** Fur colours, all ones real animals have. The first keeps the painting's own fur. */
export const petFurColors: readonly Named[] = [
  ['Natural', ''],
  ['Snow white', '#F5F1EA'],
  ['Cream', '#EBD8B4'],
  ['Sandy', '#D7B07A'],
  ['Honey', '#C99A52'],
  ['Ginger', '#C8783E'],
  ['Russet', '#A65A34'],
  ['Cocoa', '#7E5639'],
  ['Chocolate', '#5A3B2A'],
  ['Silver', '#B9B6B4'],
  ['Smoky grey', '#7E7A7C'],
  ['Charcoal', '#4A4646'],
];

/** Eye colours real animals have, softly blended. The first keeps the painting's own eyes. */
export const petEyeColors: readonly Named[] = [
  ['Natural', ''],
  ['Brown', '#7A4E2A'],
  ['Hazel', '#8C7A3E'],
  ['Amber', '#C08A2E'],
  ['Green', '#5E8A4E'],
  ['Grey blue', '#6E8496'],
];

/** Every thing a friend can wear on its head and its body, in the order of their sheets. */
export const petHeadThings: readonly string[] = petThings.head;
export const petBodyThings: readonly string[] = petThings.body;

/** Each friend's own wardrobe: seven head things and seven body things that suit it. */
const wardrobes: Readonly<Record<PetId, { head: readonly string[]; body: readonly string[] }>> = {
  fox: {
    head: ['Goggles', 'Wizard hat', 'Crown', 'Headphones', 'Beret', 'Bow', 'Flower crown'],
    body: ['Star cape', 'Bandana', 'Scarf', 'Bow tie', 'Party dress', 'Flower lei', 'Bell collar'],
  },
  cat: {
    head: ['Bow', 'Crown', 'Beret', 'Headphones', 'Flower crown', 'Wizard hat', 'Party hat'],
    body: [
      'Bell collar',
      'Ruffle collar',
      'Bow tie',
      'Party dress',
      'Star cape',
      'Scarf',
      'Bandana',
    ],
  },
  bunny: {
    head: ['Flower crown', 'Bow', 'Beret', 'Crown', 'Sleepy cap', 'Party hat', 'Headphones'],
    body: [
      'Scarf',
      'Flower lei',
      'Party dress',
      'Ruffle collar',
      'Bow tie',
      'Star cape',
      'Bandana',
    ],
  },
  wolf: {
    head: ['Wizard hat', 'Beanie', 'Goggles', 'Crown', 'Headphones', 'Flower crown', 'Bow'],
    body: [
      'Star cape',
      'Scarf',
      'Bandana',
      'Bow tie',
      'Bell collar',
      'Ruffle collar',
      'Party dress',
    ],
  },
  bear: {
    head: ['Crown', 'Party hat', 'Beanie', 'Flower crown', 'Headphones', 'Bow', 'Beret'],
    body: ['Scarf', 'Bow tie', 'Bandana', 'Star cape', 'Flower lei', 'Bell collar', 'Party dress'],
  },
  mouse: {
    head: ['Party hat', 'Goggles', 'Crown', 'Beret', 'Headphones', 'Bow', 'Wizard hat'],
    body: [
      'Bow tie',
      'Bandana',
      'Star cape',
      'Scarf',
      'Bell collar',
      'Ruffle collar',
      'Party dress',
    ],
  },
  firefly: {
    head: ['Flower crown', 'Bow', 'Party hat', 'Crown', 'Headphones', 'Wizard hat', 'Beret'],
    body: [
      'Flower lei',
      'Bow tie',
      'Ruffle collar',
      'Star cape',
      'Scarf',
      'Party dress',
      'Bell collar',
    ],
  },
  hedgehog: {
    head: ['Beanie', 'Flower crown', 'Bow', 'Beret', 'Sleepy cap', 'Goggles', 'Crown'],
    body: [
      'Scarf',
      'Bandana',
      'Bow tie',
      'Flower lei',
      'Bell collar',
      'Ruffle collar',
      'Party dress',
    ],
  },
  panda: {
    head: ['Flower crown', 'Bow', 'Sleepy cap', 'Beret', 'Crown', 'Party hat', 'Headphones'],
    body: [
      'Bell collar',
      'Bow tie',
      'Flower lei',
      'Ruffle collar',
      'Star cape',
      'Party dress',
      'Bandana',
    ],
  },
};

/**
 * Whole outfits painted on a friend, in the order of `outfitArt`. Vanessa found
 * drawn hats and collars laid on her paintings unnatural (12-26), so a friend
 * wears one painted outfit at a time, kept in `petHead`.
 */
export const petOutfits: Readonly<Partial<Record<CutPet, readonly string[]>>> = {
  lumi: ['Cozy beanie', 'Little wizard', 'Flower crown'],
  luna: ['Cozy beanie', 'Moon cape', 'Flower crown'],
  lulu: ['Cozy beanie', 'Flower crown', 'Acorn explorer'],
  dream: ['Cozy beanie', 'Little princess', 'Flower crown'],
  nova: ['Cozy beanie', 'Little wizard', 'Flower crown'],
  barnaby: ['Sleepy nightcap', 'Little king', 'Flower crown'],
  cheddar: ['Cozy beanie', 'Little king', 'Flower crown'],
  mochi: ['Cozy beanie', 'Little wizard', 'Flower crown'],
  bramble: ['Cozy beanie', 'Little crown', 'Flower crown'],
};

/** The painted friend a companion is, if any. */
export function cutOf(companion: number): CutPet | undefined {
  const art = companions[companion]?.art;
  return art && 'cut' in art ? art.cut : undefined;
}

/**
 * A friend's head things or body things, None first. Painted friends wear
 * outfits instead: their head list is the outfits and their body list is empty.
 */
export function thingsFor(companion: number, kind: 'head' | 'body'): readonly string[] {
  const cut = cutOf(companion);
  if (cut) return ['None', ...(kind === 'head' ? (petOutfits[cut] ?? []) : [])];
  const pet = companions[companion]?.pet;
  return ['None', ...(pet ? wardrobes[pet][kind] : [])];
}

/** Body things that hang behind the friend, and how much bigger than the neck each is drawn. */
export const petBehind: ReadonlySet<string> = new Set(petThings.behind);
export const petThingScale: Readonly<Record<string, number>> = {
  Bow: 0.8,
  Crown: 0.85,
  'Star cape': 1.1,
  'Party dress': 1.15,
};

/** A friend's markings, None first. */
export function markingsFor(companion: number): readonly string[] {
  const pet = companions[companion]?.pet;
  return ['None', ...(pet ? petLayers[pet].markings : [])];
}
