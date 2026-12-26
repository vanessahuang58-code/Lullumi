import kidLayersJson from './kid-layers.json';
import petLayersJson from './pet-layers.json';
import petThings from './pet-things.json';

/** The two kids a child can be. Each has its own hairstyles and outfits. */
export type Kid = 'girl' | 'boy';
export const kids: readonly Kid[] = ['girl', 'boy'];
export const kidNames: Readonly<Record<Kid, string>> = { girl: 'Girl', boy: 'Boy' };

type Box = readonly [x: number, y: number, w: number, h: number];

/** An outfit: the colours it was painted in, and where its sheets sit. */
export interface Outfit {
  readonly name: string;
  readonly top: string;
  readonly bottom: string;
  readonly box: Box;
  /** The shoes it was painted with. Only outfits that bring their own bare legs name them. */
  readonly shoes?: string;
  /** Whether its trousers fall over the shoes. */
  readonly over?: boolean;
  /** Whether it leaves the legs bare; else only the ankles show under it. */
  readonly bare?: boolean;
  readonly hands: Box;
  /** Where its hand holds a bag. */
  readonly grip: readonly [number, number];
}

/**
 * Each kid's painted layers: every hairstyle and outfit is cut to fit the same
 * body, so any of them can be swapped in. Boxes say where a sheet's frames sit
 * on the kid; the sheets themselves are in kid-sheets.ts.
 */
export interface KidLayers {
  readonly hair: readonly string[];
  /** Where each hairstyle's sheet sits. */
  readonly heads: readonly Box[];
  /** Where the fire and the electricity of each hairstyle sit. */
  readonly fire: readonly Box[];
  readonly electric: readonly Box[];
  readonly outfits: readonly Outfit[];
  readonly face: Box;
  readonly body: Box;
  /** Bare legs, for the outfits that come without the painted body. */
  readonly legs: Box;
  /** The shoes this kid can wear with any outfit, and the colour each was painted in. */
  readonly shoeStyles: readonly {
    readonly name: string;
    readonly color: string;
    readonly box: Box;
    /** Whether narrow trousers tuck into them. */
    readonly boots?: boolean;
  }[];
  /** Half the width of the fist that holds a bag. */
  readonly gripSize: number;
}
export const kidLayers = kidLayersJson as unknown as Readonly<Record<Kid, KidLayers>>;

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
  ['Navy', '#2E3F7A'],
  ['Grey', '#7A7F88'],
  ['Violet', '#8A5AA8'],
  ['Lilac', '#A98ACB'],
  ['Rose', '#B5677F'],
];

/** Smiles, in the order of their frames in the smile sheet. */
export const smiles = ['Sweet', 'Happy', 'Big grin', 'Cheeky', 'Surprised', 'Shy'] as const;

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

/** A garment's colour: the picked one, or the colour the worn outfit or shoes were painted in. */
export function garmentColor(
  look: { readonly kid: Kid; readonly outfit: number; readonly shoeStyle: number },
  garment: Garment,
  color: number,
): string {
  const picked = clothColors[color]?.[1];
  if (picked) return picked;
  const { outfits, shoeStyles } = kidLayers[look.kid];
  return garment === 'shoes'
    ? (shoeStyles[look.shoeStyle] ?? shoeStyles[0]!).color
    : (outfits[look.outfit] ?? outfits[0]!)[garment];
}

/**
 * The shoes that go with an outfit, as indexes into `shoeStyles`. The boy's
 * classic pair was painted under wide trouser hems, so it needs them over it.
 */
export function shoesFor(kid: Kid, outfit: number): number[] {
  const { outfits, shoeStyles } = kidLayers[kid];
  const worn = outfits[outfit];
  const all = shoeStyles.map((_, i) => i);
  return kid === 'boy' && worn?.shoes && !worn.over ? all.slice(1) : all;
}

/** The shoes an outfit is put on with: its own, or the classic pair, first in the list. */
export function shoesWith(kid: Kid, outfit: number): number {
  const { outfits, shoeStyles } = kidLayers[kid];
  const own = outfits[outfit]?.shoes;
  return own ? shoeStyles.findIndex((s) => s.name === own) : 0;
}

/**
 * Where an accessory goes. A kid wears one per place: picking another in the
 * same place swaps it. So there is one thing on the head, one on the face.
 */
export type Place = 'head' | 'face' | 'ears' | 'neck' | 'bag';

/**
 * Accessories. `worn` ones are drawn around the kid's own head, `held` ones are
 * painted bags hanging from the hand, `piece` ones are paintings cut to fit each
 * kid (pieces.ts), and `hair` ones are magic in the hairstyle itself, with their
 * own layers for each.
 */
export interface Accessory {
  readonly name: string;
  readonly place: Place;
  readonly sheet: 'worn' | 'held' | 'hair' | 'piece';
  /** Its name in the worn sheet, among the pieces or among the bags. */
  readonly frame: string;
  /** The only kid it is made for. */
  readonly only?: Kid;
  /** The part of it behind the whole kid. */
  readonly back?: string;
  /** Whether that part stands apart from the front: then only the kid shows it, not its picture in the picker. */
  readonly apart?: true;
  /** Whether it goes over the clothes and under the chin. */
  readonly under?: true;
  /** Whether it holds on to hair, so a kid with none wears it on a soft band. */
  readonly clip?: true;
  /** Whether hair tucks under it. */
  readonly hat?: true;
  /** Whether it stands so high that the stage needs room above it. */
  readonly tall?: true;
}
export const accessories = [
  { name: 'Fire hair', place: 'head', sheet: 'hair', frame: 'fire' },
  { name: 'Electric hair', place: 'head', sheet: 'hair', frame: 'electric' },
  { name: 'Star cap', place: 'head', sheet: 'piece', frame: 'cap', hat: true },
  { name: 'Star beanie', place: 'head', sheet: 'piece', frame: 'beanie', hat: true, tall: true },
  {
    name: 'Head scarf',
    place: 'head',
    sheet: 'piece',
    frame: 'scarf',
    back: 'scarfBehind',
    apart: true,
    hat: true,
  },
  { name: 'Princess crown', place: 'head', sheet: 'piece', frame: 'crown', tall: true },
  { name: 'Royal crown', place: 'head', sheet: 'piece', frame: 'royal', tall: true },
  { name: 'Sparkly tiara', place: 'head', sheet: 'piece', frame: 'tiara' },
  { name: 'Flower crown', place: 'head', sheet: 'piece', frame: 'wreath' },
  { name: 'Rose crown', place: 'head', sheet: 'piece', frame: 'roseCrown' },
  { name: 'Gold head chain', place: 'head', sheet: 'piece', frame: 'headChain' },
  { name: 'Bunny ears', place: 'head', sheet: 'piece', frame: 'bunny', tall: true },
  { name: 'Kitty ears', place: 'head', sheet: 'piece', frame: 'kitty' },
  { name: 'Bear ears', place: 'head', sheet: 'piece', frame: 'bearEars', tall: true },
  { name: 'Fox ears', place: 'head', sheet: 'piece', frame: 'foxEars', tall: true },
  { name: 'Fawn antlers', place: 'head', sheet: 'piece', frame: 'antlers', tall: true },
  { name: 'Unicorn horn', place: 'head', sheet: 'piece', frame: 'unicorn', tall: true },
  {
    name: 'Headphones',
    place: 'head',
    sheet: 'piece',
    frame: 'headphones',
    back: 'headphonesBehind',
    apart: true,
  },
  {
    name: 'Straw hat',
    place: 'head',
    sheet: 'piece',
    frame: 'straw',
    back: 'strawBehind',
    hat: true,
  },
  { name: 'Sun hat', place: 'head', sheet: 'piece', frame: 'sun', back: 'sunBehind', hat: true },
  {
    name: 'Midnight hat',
    place: 'head',
    sheet: 'piece',
    frame: 'midnight',
    back: 'midnightBehind',
    hat: true,
  },
  { name: 'Top hat', place: 'head', sheet: 'piece', frame: 'topHat', hat: true, tall: true },
  { name: 'Rose headband', place: 'head', sheet: 'piece', frame: 'roseband' },
  { name: 'White headband', place: 'head', sheet: 'piece', frame: 'knot' },
  { name: 'Black velvet bow', place: 'head', sheet: 'piece', frame: 'velvet', tall: true },
  { name: 'Hibiscus', place: 'head', sheet: 'piece', frame: 'hibiscus', clip: true },
  { name: 'Star clip', place: 'head', sheet: 'piece', frame: 'star', clip: true },
  { name: 'Bow', place: 'head', sheet: 'piece', frame: 'bow', clip: true },
  { name: 'Heart clip', place: 'head', sheet: 'piece', frame: 'heart', clip: true },
  { name: 'Butterfly clip', place: 'head', sheet: 'piece', frame: 'butterfly', clip: true },
  { name: 'Glasses', place: 'face', sheet: 'worn', frame: 'glasses' },
  { name: 'Heart sunglasses', place: 'face', sheet: 'worn', frame: 'heartShades' },
  { name: 'Round sunglasses', place: 'face', sheet: 'worn', frame: 'shades' },
  { name: 'Star earrings', place: 'ears', sheet: 'worn', frame: 'starEarring' },
  { name: 'Hoop earrings', place: 'ears', sheet: 'worn', frame: 'hoop' },
  { name: 'Diamond chain', place: 'neck', sheet: 'piece', frame: 'chain', only: 'boy' },
  { name: 'Star necklace', place: 'neck', sheet: 'piece', frame: 'starNecklace' },
  { name: 'Bow tie', place: 'neck', sheet: 'piece', frame: 'bowtie' },
  { name: 'Cozy scarf', place: 'neck', sheet: 'worn', frame: 'scarf', under: true },
  { name: 'Black handbag', place: 'bag', sheet: 'held', frame: 'handbag' },
  { name: 'Little purse', place: 'bag', sheet: 'held', frame: 'purse' },
  {
    name: 'Backpack',
    place: 'bag',
    sheet: 'piece',
    frame: 'backpack',
    back: 'backpackBehind',
    only: 'boy',
  },
] as const satisfies readonly Accessory[];
export type AccessoryName = (typeof accessories)[number]['name'];

/** Magic that runs through the hair, whatever its style and colour. */
export type HairMagic = 'fire' | 'electric';
/** The accessories a kid can wear, as places in the whole list. */
export function accessoriesFor(kid: Kid): readonly number[] {
  const all: readonly Accessory[] = accessories;
  return all.flatMap(({ only }, a) => (only && only !== kid ? [] : [a]));
}

export function hairMagic(worn: readonly number[]): HairMagic | undefined {
  const magic = worn.map((a) => accessories[a]).find((a) => a?.sheet === 'hair');
  return magic?.frame as HairMagic | undefined;
}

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
    { readonly painted: PaintedPet } | { readonly drawn: number } | { readonly cut: CutPet };
}
export const companions: readonly Companion[] = [
  { name: 'Lumi', kind: 'fox', girl: false, pet: 'fox', art: { cut: 'lumi' } },
  { name: 'Luna', kind: 'star wolf', girl: true, pet: 'wolf', art: { cut: 'luna' } },
  { name: 'Lulu', kind: 'firefly', girl: true, pet: 'firefly', art: { cut: 'lulu' } },
  { name: 'The Moonmoths', kind: 'moths', girl: true, art: { painted: 'moth' } },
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
