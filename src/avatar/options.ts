import kidArt from './kid-art.json';
import petLayersJson from './pet-layers.json';
import petThings from './pet-things.json';

/** The two kids a child can be. Each has its own hairstyles and outfits. */
export type Kid = 'girl' | 'boy';
export const kids: readonly Kid[] = ['girl', 'boy'];
export const kidNames: Readonly<Record<Kid, string>> = { girl: 'Girl', boy: 'Boy' };

type Box = readonly [x: number, y: number, w: number, h: number];
type Point = readonly [x: number, y: number];

/**
 * Each kid's drawn layers. Every hairstyle and outfit fits the same body, so any
 * of them can be swapped in. A layer is named by its sheet: `sheetAt` says where
 * its frames sit, and kid-sheets.ts has its picture. scripts/avatar/kid draws them.
 */
export interface KidLayers {
  /** The foot of the neck, and the kid's size: things worn on the body are drawn from there. */
  readonly neck: Point;
  readonly scale: number;
  /** How far the head is from the girl's: things worn on the head are drawn on hers. */
  readonly head: Point;
  /** Each hairstyle, and the same hair tucked under a hat. */
  readonly hair: readonly { readonly name: string; readonly sheet: string; readonly hat: string }[];
  readonly face: string;
  readonly body: string;
  readonly hands: string;
  readonly shoes: string;
  readonly shoeColor: string;
  /** Each outfit with its own colours, and the same outfit with an arm bent to hold something `up`. */
  readonly outfits: readonly {
    readonly name: string;
    readonly top: string;
    readonly bottom: string;
    /** Whether the arms are bare. */
    readonly bare: boolean;
    readonly sheet: string;
    readonly up: string;
  }[];
}
export const kidLayers = kidArt.kids as unknown as Readonly<Record<Kid, KidLayers>>;

/** Where a sheet's frames sit, and how many it has, top to bottom. */
export interface SheetPlace {
  readonly box: Box;
  readonly count: number;
}
export const sheetAt = (sheet: string): SheetPlace =>
  (kidArt.sheets as unknown as Readonly<Record<string, SheetPlace>>)[sheet]!;

export type Garment = 'top' | 'bottom' | 'shoes';

export type Named = readonly [name: string, color: string];

/** Skin tones, hair colours and eye colours: the same lists for every kid. */
export const skinTones: readonly Named[] = [
  ['Ivory', '#FBE3D0'],
  ['Porcelain', '#F7D7BF'],
  ['Rose', '#F4CDB4'],
  ['Peach', '#F0BE98'],
  ['Sand', '#EDB98F'],
  ['Honey', '#E8A97C'],
  ['Golden', '#DA9466'],
  ['Amber', '#CE8A5A'],
  ['Caramel', '#C07E52'],
  ['Tan', '#B07348'],
  ['Bronze', '#A26A43'],
  ['Cinnamon', '#935D3A'],
  ['Cocoa', '#865334'],
  ['Chestnut', '#6A4029'],
  ['Mahogany', '#5A3624'],
  ['Espresso', '#4E2E1E'],
];
export const hairColors: readonly Named[] = [
  ['Black', '#1E1716'],
  ['Dark brown', '#3A231F'],
  ['Brown', '#6E3B2A'],
  ['Chestnut', '#8A4A2E'],
  ['Auburn', '#A3452E'],
  ['Copper', '#C0612F'],
  ['Strawberry', '#D58A6E'],
  ['Honey', '#D19A5C'],
  ['Golden blonde', '#E0B46A'],
  ['Blonde', '#D8C29A'],
  ['Silver', '#C9C6C2'],
  ['Snow white', '#F1EEF2'],
  ['Ice blue', '#A9D3EA'],
  ['Mint', '#9ADBC4'],
  ['Midnight blue', '#2E3A66'],
  ['Galaxy purple', '#6A4BA0'],
  ['Lavender', '#A88FD6'],
  ['Pink', '#E39AB8'],
  ['Teal', '#4E9A9A'],
];
export const eyeColors: readonly Named[] = [
  ['Dark brown', '#3E2418'],
  ['Brown', '#5A3426'],
  ['Hazel', '#8A6A3A'],
  ['Amber', '#B07A2A'],
  ['Gold', '#C9962E'],
  ['Green', '#3F8A6A'],
  ['Emerald', '#2E7A4E'],
  ['Teal', '#2F8A8A'],
  ['Blue', '#4F7FC0'],
  ['Sky blue', '#6FA8DC'],
  ['Icy blue', '#A6DDF2'],
  ['Navy', '#2E3F7A'],
  ['Grey', '#7A7F88'],
  ['Violet', '#8A5AA8'],
  ['Lilac', '#A98ACB'],
  ['Rose', '#B5677F'],
];

/** Smiles, in the order of their frames in the smile sheet. */
export const smiles: readonly string[] = kidArt.smiles;

/** How tall the kid stands: its name and its size on the stage. */
export const heights = [
  ['Small', 0.9],
  ['Medium', 1],
  ['Tall', 1.07],
] as const;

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
  'Stars',
  'Tiny stars',
  'Sparkles',
  'Hearts',
  'Flowers',
  'Moons',
  'Stripes',
  'Polka dots',
  'Plaid',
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

/** Every pattern swatch, in the order of the pattern tile sheet. */
const tileOrder = [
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
];
/** Where a pattern's swatch sits in the pattern tile sheet. */
export const patternTile = (name: string) => tileOrder.indexOf(name);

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

/** A garment's colour: the picked one, or the colour it was painted in. */
export function garmentColor(kid: Kid, outfit: number, garment: Garment, color: number): string {
  const picked = clothColors[color]?.[1];
  if (picked) return picked;
  const layers = kidLayers[kid];
  return garment === 'shoes'
    ? layers.shoeColor
    : (layers.outfits[outfit] ?? layers.outfits[0]!)[garment];
}

/**
 * Where an accessory goes. A kid wears one per place: picking another in the
 * same place swaps it. So there is one thing on the head, one on the face.
 */
export type Place = 'head' | 'face' | 'ears' | 'neck' | 'back' | 'hand' | 'eyes' | 'magic';
/** The places, in the order the builder shows them, with what each is called there. */
export const places: readonly (readonly [Place, string])[] = [
  ['head', 'On Your Head'],
  ['face', 'Glasses'],
  ['hand', 'In Your Hand'],
  ['neck', 'Around Your Neck'],
  ['back', 'On Your Back'],
  ['ears', 'Earrings'],
  ['magic', 'Magic Sparks'],
  ['eyes', 'Magic Eyes'],
];

/** How a thing is drawn: see `thing` in scripts/avatar/kid/export.mjs. */
export interface Thing {
  /** What its drawing is measured from: the girl's head, or the foot of the neck. */
  readonly on: 'head' | 'neck' | 'hand';
  readonly sheet: string;
  /** What each of its frames is. */
  readonly layers: readonly string[];
  /** Whether hair tucks under it. */
  readonly hat?: true;
  /** Whether the arm is bent to hold it, rather than hanging down. */
  readonly up?: true;
}
const things = kidArt.things as unknown as Readonly<Record<string, Thing>>;
/** Each thing's picture for the picker, by its frame in the `things/thumbs` sheet. */
export const thingPicture = (name: string) => Object.keys(things).indexOf(name);
export const thingPictures = {
  size: kidArt.thumb as unknown as Point,
  count: Object.keys(things).length,
};

export interface Accessory {
  readonly name: string;
  readonly place: Place;
  /** The kid it is offered to, where it isn't both. */
  readonly kid?: Kid;
  /** Its drawing. Glowing eyes have none: the eyes themselves light up. */
  readonly thing?: Thing;
}
const accessory = (place: Place, name: string, kid?: Kid): Accessory => ({
  name,
  place,
  kid,
  thing: things[name],
});
export const accessories: readonly Accessory[] = [
  accessory('head', 'Bow', 'girl'),
  accessory('head', 'Sparkly tiara', 'girl'),
  accessory('head', 'Rose headband', 'girl'),
  accessory('head', 'Little ribbons', 'girl'),
  accessory('head', 'Pink flowers', 'girl'),
  accessory('head', 'Flower clip', 'girl'),
  accessory('head', 'Flower crown', 'girl'),
  accessory('head', 'Star clip', 'girl'),
  accessory('head', 'Heart clip', 'girl'),
  accessory('head', 'Butterfly clip', 'girl'),
  accessory('head', 'Gold feathers', 'girl'),
  accessory('head', 'Sun hat', 'girl'),
  accessory('head', 'Ribbon hat', 'girl'),
  accessory('head', 'Soft cap', 'girl'),
  accessory('head', 'Frilly bonnet', 'girl'),
  accessory('head', 'Sporty headband', 'boy'),
  accessory('head', 'Straw hat', 'boy'),
  accessory('head', 'Top hat', 'boy'),
  accessory('head', 'Puffy cap', 'boy'),
  accessory('head', 'Star cap'),
  accessory('head', 'Star beanie'),
  accessory('head', 'Gold crown'),
  accessory('head', 'Headphones'),
  accessory('head', 'Kitty ears'),
  accessory('head', 'Bunny ears'),
  accessory('face', 'Glasses'),
  accessory('face', 'Heart sunglasses', 'girl'),
  accessory('face', 'Round sunglasses'),
  accessory('face', 'Square sunglasses'),
  accessory('face', 'Monocle', 'boy'),
  accessory('hand', 'Little purse', 'girl'),
  accessory('hand', 'Magic wand', 'girl'),
  accessory('hand', 'Bubble tea'),
  accessory('hand', 'Ice cream'),
  accessory('hand', 'Handheld game'),
  accessory('hand', 'Suitcase'),
  accessory('neck', 'Star necklace'),
  accessory('neck', 'Pearl necklace', 'girl'),
  accessory('neck', 'Big bow', 'girl'),
  accessory('neck', 'Gold chain', 'boy'),
  accessory('neck', 'Scarf'),
  accessory('neck', 'Red scarf'),
  accessory('neck', 'Bow tie', 'boy'),
  accessory('back', 'Star cape'),
  accessory('back', 'Little wings', 'girl'),
  accessory('back', 'Backpack'),
  accessory('ears', 'Hoop earrings', 'girl'),
  accessory('ears', 'Star earrings', 'girl'),
  accessory('ears', 'Flower earrings', 'girl'),
  accessory('eyes', 'Glowing eyes'),
  accessory('magic', 'Electric hair'),
  accessory('magic', 'Gold stars'),
];
/** The accessories a kid can pick in a place, by their number in `accessories`. */
export const accessoriesFor = (kid: Kid, place: Place): readonly number[] =>
  accessories.flatMap((a, i) => (a.place === place && (a.kid ?? kid) === kid ? [i] : []));

/** The painted companions, each cut into parts that move. */
export type PaintedPet = 'cat' | 'bunny' | 'fox' | 'pup' | 'moth' | 'wolf';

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
  readonly art: { readonly painted: PaintedPet } | { readonly drawn: number };
}
export const companions: readonly Companion[] = [
  { name: 'Nova', kind: 'cat', girl: true, pet: 'cat', art: { painted: 'cat' } },
  {
    name: 'Dream',
    kind: 'bunny',
    girl: true,
    pet: 'bunny',
    art: { painted: 'bunny' },
  },
  { name: 'Lumi', kind: 'fox', girl: false, pet: 'fox', art: { painted: 'fox' } },
  { name: 'Luna', kind: 'star pup', girl: true, pet: 'pup', art: { painted: 'pup' } },
  { name: 'The Moonmoths', kind: 'moths', girl: true, art: { painted: 'moth' } },
  { name: 'Storm', kind: 'wolf', girl: true, pet: 'wolf', art: { painted: 'wolf' } },
  { name: 'Barnaby', kind: 'sleepy bear', girl: false, pet: 'bear', art: { drawn: 0 } },
  { name: 'Cheddar', kind: 'moon-cheese mouse', girl: false, pet: 'mouse', art: { drawn: 1 } },
  { name: 'Lotti', kind: 'axolotl', girl: true, pet: 'axolotl', art: { drawn: 2 } },
  { name: 'Maple', kind: 'red panda', girl: false, pet: 'redpanda', art: { drawn: 3 } },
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
  pup: {
    head: ['Wizard hat', 'Bow', 'Party hat', 'Goggles', 'Beanie', 'Crown', 'Headphones'],
    body: ['Bandana', 'Bell collar', 'Star cape', 'Scarf', 'Bow tie', 'Party dress', 'Flower lei'],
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
  axolotl: {
    head: ['Flower crown', 'Bow', 'Crown', 'Party hat', 'Beret', 'Headphones', 'Beanie'],
    body: [
      'Flower lei',
      'Ruffle collar',
      'Party dress',
      'Scarf',
      'Bow tie',
      'Bell collar',
      'Star cape',
    ],
  },
  redpanda: {
    head: ['Beanie', 'Beret', 'Headphones', 'Crown', 'Goggles', 'Party hat', 'Bow'],
    body: ['Scarf', 'Bandana', 'Bell collar', 'Bow tie', 'Star cape', 'Flower lei', 'Party dress'],
  },
};

/** A friend's head things or body things, None first. */
export function thingsFor(companion: number, kind: 'head' | 'body'): readonly string[] {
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
