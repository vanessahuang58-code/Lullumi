import kidLayersJson from './kid-layers.json';
import petLayersJson from './pet-layers.json';
import petThings from './pet-things.json';
import { prizeHair, recolors, witchHats, type PrizeTheme } from './prizeItems';
import { shopAccessories, shopHair, shopHats, shopHeld, shopOutfits, shopSets } from './shopItems';

/** The two kids a child can be. Each has its own hairstyles and outfits. */
export type Kid = 'girl' | 'boy';
export const kids: readonly Kid[] = ['girl', 'boy'];
export const kidNames: Readonly<Record<Kid, string>> = { girl: 'Girl', boy: 'Boy' };

export type Box = readonly [x: number, y: number, w: number, h: number];

/** A top, or a whole outfit set that can't be taken apart: its colour and where its sheet sits. */
export interface Outfit {
  readonly name: string;
  readonly color: string;
  readonly box: Box;
  /** The bottom it goes with: a set's own, or the match a top is put on with. A dress has none. */
  readonly bottom: string | null;
  /** The colour its bottom has with it, when that differs from the bottom's own. */
  readonly bottomColor?: string;
  /** The shoes it is put on with. */
  readonly shoes: string;
  /** The colour those shoes have with it, when that differs from the shoes' own. */
  readonly shoeColor?: string;
  /** A set: it is worn whole. */
  readonly set?: boolean;
  /** A set that always keeps its own colours, like a costume. */
  readonly own?: boolean;
  /** A dress that leaves the legs bare. */
  readonly bare?: boolean;
  /** A costume painted down to its own boots, so no legs or other shoes show. */
  readonly shod?: boolean;
  /** Where a child gets it, when it isn't free from the start. The builder leaves it out until then. */
  readonly from?: 'shop' | 'prize';
  /** Whether its hands rest in the pockets. */
  readonly pocket?: boolean;
  /** The painted outfit it is another colour of. */
  readonly like?: string;
  /** What it costs in the Lumi shop, in stars. */
  readonly price?: number;
  /** With a cape or a wide skirt behind the arm: where the bare arm comes out, and the slope of the cuff. */
  readonly wrist?: { readonly x: number; readonly y: number; readonly slope: number };
}

/** Trousers, shorts or a skirt. */
export interface Bottom {
  readonly name: string;
  readonly color: string;
  readonly box: Box;
  /** Part of a set, so it is never offered alone. */
  readonly set?: boolean;
  /** Whether it leaves the legs bare. */
  readonly bare?: boolean;
  /** Whether it is so slim that tall boots go over it. */
  readonly slim?: boolean;
}

/**
 * Each kid's painted layers: every hairstyle, top, bottom and pair of shoes is
 * cut to fit the same body, so any of them can be swapped in. Boxes say where a
 * sheet's frames sit on the kid; the sheets themselves are in kid-sheets.ts.
 */
export interface KidLayers {
  readonly hair: readonly string[];
  /** Where each hairstyle's sheet sits. */
  readonly heads: readonly Box[];
  /** Where the fire and the electricity of each hairstyle sit. */
  readonly fire: readonly Box[];
  readonly electric: readonly Box[];
  readonly outfits: readonly Outfit[];
  readonly bottoms: readonly Bottom[];
  readonly face: Box;
  /** Bare legs, for skirts and shorts; the shoes bring the ankle. */
  readonly legs: Box;
  /** The shoes this kid can wear with any outfit, and the colour each was painted in. */
  readonly shoeStyles: readonly {
    readonly name: string;
    readonly color: string;
    readonly box: Box;
    /** Whether they are so tall that trousers fall over them, or slim ones tuck in. */
    readonly boots?: boolean;
  }[];
  /** Where a bag hangs, and half the width of the fist that holds it. */
  readonly grip: readonly [number, number];
  /** The same with that hand in a pocket: the bag hangs from the wrist. */
  readonly gripPocket?: readonly [number, number];
  readonly gripSize: number;
}
export const kidLayers = Object.fromEntries(
  Object.entries(kidLayersJson as unknown as Readonly<Record<Kid, KidLayers>>).map(
    ([kid, layers]) => [
      kid,
      {
        ...layers,
        outfits: [
          ...layers.outfits.map((painted) => {
            const price = shopSets[painted.name];
            return price ? { ...painted, price } : painted;
          }),
          ...shopOutfits.flatMap((sold) => {
            const painted = layers.outfits.find(({ name }) => name === sold.like);
            return painted ? [{ ...painted, ...sold, from: 'shop' }] : [];
          }),
        ],
      },
    ],
  ),
) as unknown as Readonly<Record<Kid, KidLayers>>;

/** The outfit whose painting an outfit uses: its own, unless it is another colour of one. */
export function paintedOutfit(kid: Kid, outfit: number): number {
  const { outfits } = kidLayers[kid];
  const like = outfits[outfit]?.like;
  return like ? outfits.findIndex(({ name }) => name === like) : outfit;
}

/**
 * Hairstyles whose sides are shaved or all on top: under a hat the kid would look
 * bald, so the hair of the closest style with sides shows instead.
 */
const sidesUnderHat: Readonly<Partial<Record<Kid, Readonly<Record<string, string>>>>> = {
  boy: {
    'Side part': 'Slick back',
    'Spiky top': 'Slick back',
    'Short coils': 'Curly top',
    Afro: 'Curly top',
  },
};

/** The hairstyle to draw for one tucked under a hat. */
export function styleUnderHat(kid: Kid, hairStyle: number): number {
  const { hair } = kidLayers[kid];
  const other = sidesUnderHat[kid]?.[hair[hairStyle]!];
  return other === undefined ? hairStyle : hair.indexOf(other);
}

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
/** 0 light, 1 medium, 2 deep: brows, nose, blush and mouth are painted once for each, so they show. */
export const skinDepth = (skin: number) => (skin < 9 ? 0 : skin < 13 ? 1 : 2);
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
  ['Neon blue', '#222454'],
  ...prizeHair.map(({ name, color }): Named => [name, color]),
  ...shopHair.map(({ name, hair }): Named => [name, hair]),
];
/** The hair colours every child has from the start: all before the prizes and the shop's. */
export const freeHairColors = hairColors.length - prizeHair.length - shopHair.length;
/**
 * The dark hair colours with glowing strands of their own, and how each shows as a
 * swatch. Neon blue's strands are in kid-sheets.ts, a `color`'s in glowArt.ts.
 */
export const neonHair: Readonly<
  Record<string, { readonly swatch: string; readonly color?: string }>
> = {
  'Neon blue': { swatch: '#2F6BFF' },
  ...Object.fromEntries(shopHair.map(({ name, swatch, color }) => [name, { swatch, color }])),
};
export const eyeColors: readonly Named[] = [
  ['Dark brown', '#3E2418'],
  ['Brown', '#5A3426'],
  ['Hazel', '#8F6B33'],
  ['Amber', '#C9781E'],
  ['Honey', '#D9A766'],
  ['Gold', '#F2C531'],
  ['Dark green', '#1F5A3A'],
  ['Green', '#4E9A5A'],
  ['Lime', '#A6DB3C'],
  ['Mint', '#B5EBCB'],
  ['Teal', '#1F8F8F'],
  ['Aqua', '#7FE0DC'],
  ['Navy', '#2E3F7A'],
  ['Blue', '#3F78D0'],
  ['Sky blue', '#9CD3F7'],
  ['Ice blue', '#D8F0FC'],
  ['Silver', '#DFE3EA'],
  ['Grey', '#A3A9B4'],
  ['Violet', '#7A45B0'],
  ['Lilac', '#BFA0E6'],
  ['Lavender', '#E6DAFA'],
  ['Rose', '#C85A7C'],
  ['Pink', '#F59DBB'],
  ['Blush', '#FBD9E2'],
  ['Peach', '#FBC59A'],
  ['Copper', '#A8482A'],
  ['Midnight', '#1B1722'],
];

/** Smiles, in the order of their frames in the smile sheet. */
export const smiles = ['Sweet', 'Happy', 'Big grin', 'Cheeky', 'Surprised', 'Shy'] as const;

/** Face shapes, in the order of each kid's `faces` in ./art. */
export const faceShapes = ['Round', 'Wide cheeks', 'Slim', 'Angular', 'Round cheeks'] as const;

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
  'Checkerboard',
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
  'Checkerboard',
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

/** What a look wears: enough of it to know the clothes. */
interface Clothed {
  readonly kid: Kid;
  readonly outfit: number;
  readonly pants: number;
  readonly shoeStyle: number;
}

/** The bottom a top is put on with, or a set's own, as an index into `bottoms`; -1 for a dress. */
export function bottomWith(kid: Kid, outfit: number): number {
  const { outfits, bottoms } = kidLayers[kid];
  const own = outfits[outfit]?.bottom;
  return own ? bottoms.findIndex((b) => b.name === own) : -1;
}

/** The bottom worn: a set's own, or the picked one. None under a dress. */
export function bottomOf(look: Clothed): number {
  return kidLayers[look.kid].outfits[look.outfit]?.set
    ? bottomWith(look.kid, look.outfit)
    : look.pants;
}

/** The bottoms that can go with any top, as indexes into `bottoms`. */
export function looseBottoms(kid: Kid): number[] {
  return kidLayers[kid].bottoms.flatMap((b, i) => (b.set ? [] : [i]));
}

/** A garment's colour: the picked one, or the one the worn clothes were painted in. */
export function garmentColor(look: Clothed, garment: Garment, color: number): string {
  const { outfits, bottoms, shoeStyles } = kidLayers[look.kid];
  const outfit = outfits[look.outfit] ?? outfits[0]!;
  const picked = garment !== 'shoes' && outfit.own ? undefined : clothColors[color]?.[1];
  if (picked) return picked;
  if (garment === 'shoes') {
    const shoes = shoeStyles[look.shoeStyle] ?? shoeStyles[0]!;
    return (shoes.name === outfit.shoes && outfit.shoeColor) || shoes.color;
  }
  if (garment === 'top') return outfit.color;
  const bottom = bottoms[bottomOf(look)];
  return (bottom?.name === outfit.bottom && outfit.bottomColor) || bottom?.color || outfit.color;
}

/** The outfits every child has from the start, as indexes into `outfits`. */
export const freeOutfits = (kid: Kid): readonly number[] =>
  kidLayers[kid].outfits.flatMap(({ from, price }, i) => (from || price ? [] : [i]));

/** The shoes an outfit is put on with, as an index into `shoeStyles`. */
export function shoesWith(kid: Kid, outfit: number): number {
  const { outfits, shoeStyles } = kidLayers[kid];
  return Math.max(
    0,
    shoeStyles.findIndex((s) => s.name === outfits[outfit]?.shoes),
  );
}

/**
 * Where an accessory goes. A kid wears one per place: picking another in the
 * same place swaps it. So there is one thing on the head, one on the face.
 */
export type Place = 'head' | 'face' | 'ears' | 'neck' | 'bag';

/**
 * Accessories. `worn` ones are drawn around the kid's own head, `held` ones are
 * painted bags hanging from the hand, `piece` ones are paintings cut to fit each
 * kid (pieces.ts), `hand` ones are painted in the kid's own closed hand
 * (holding.ts), `strap` ones hang behind the kid from a strap laid over each top
 * (holding.ts), and `hair` ones are magic in the hairstyle itself, with their own
 * layers for each.
 */
export interface Accessory {
  readonly name: string;
  readonly place: Place;
  readonly sheet: 'worn' | 'held' | 'hair' | 'piece' | 'hand' | 'strap';
  /** Its name in the worn sheet, among the pieces, the bags or the things in a hand. */
  readonly frame: string;
  /** The only kid it is made for. */
  readonly only?: Kid;
  /** The part of it behind the whole kid. */
  readonly back?: string;
  /** Whether that part stands apart from the front: then only the kid shows it, not its picture in the picker. */
  readonly apart?: true;
  /** Whether the part behind drifts outward and fades, like vapor. */
  readonly vapor?: true;
  /** Whether it goes over the clothes and under the chin. */
  readonly under?: true;
  /** Whether it holds on to hair, so a kid with none wears it on a soft band. */
  readonly clip?: true;
  /** Whether hair tucks under it. */
  readonly hat?: true;
  /** Whether it stands so high that the stage needs room above it. */
  readonly tall?: true;
  /** A prize or something from the shop: the free accessory it is another colour of. The builder shows it once it is the child's. */
  readonly of?: FreeAccessoryName;
  /** Its price in stars, when the Lumi shop sells it. */
  readonly price?: number;
  /** The kind of book a prize comes from, if it has one. */
  readonly theme?: PrizeTheme;
  /** Whether it hangs so low that the friend moves aside for it. */
  readonly low?: true;
}
const freeAccessories = [
  { name: 'Fire hair', place: 'head', sheet: 'hair', frame: 'fire' },
  { name: 'Electric hair', place: 'head', sheet: 'hair', frame: 'electric' },
  {
    name: 'Energy crown',
    place: 'head',
    sheet: 'piece',
    frame: 'energy',
    back: 'energyBehind',
    vapor: true,
    tall: true,
  },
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
  {
    name: 'Black beanie',
    place: 'head',
    sheet: 'piece',
    frame: 'blackBeanie',
    hat: true,
    tall: true,
  },
  { name: 'Dinosaur hat', place: 'head', sheet: 'piece', frame: 'dino', hat: true, tall: true },
  {
    name: 'Backwards cap',
    place: 'head',
    sheet: 'piece',
    frame: 'backCap',
    back: 'backCapBehind',
    hat: true,
    tall: true,
  },
  {
    name: 'Explorer hat',
    place: 'head',
    sheet: 'piece',
    frame: 'explorer',
    back: 'explorerBehind',
    hat: true,
    tall: true,
  },
  {
    name: 'Cowboy hat',
    place: 'head',
    sheet: 'piece',
    frame: 'cowboy',
    back: 'cowboyBehind',
    hat: true,
    tall: true,
  },
  { name: 'Pirate hat', place: 'head', sheet: 'piece', frame: 'pirate', hat: true, tall: true },
  {
    name: 'Red head scarf',
    place: 'head',
    sheet: 'piece',
    frame: 'redScarf',
    hat: true,
    tall: true,
  },
  { name: 'Sweatband', place: 'head', sheet: 'piece', frame: 'sweatband' },
  { name: 'Star bandana', place: 'head', sheet: 'piece', frame: 'bandana' },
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
  { name: 'Black sunglasses', place: 'face', sheet: 'worn', frame: 'blackShades' },
  { name: 'Gold aviators', place: 'face', sheet: 'worn', frame: 'aviators' },
  { name: 'Wrap sunglasses', place: 'face', sheet: 'worn', frame: 'wrapShades' },
  { name: 'Star earrings', place: 'ears', sheet: 'worn', frame: 'starEarring' },
  { name: 'Hoop earrings', place: 'ears', sheet: 'worn', frame: 'hoop' },
  { name: 'Stud earring', place: 'ears', sheet: 'worn', frame: 'stud', only: 'boy' },
  { name: 'Diamond chain', place: 'neck', sheet: 'piece', frame: 'chain', only: 'boy' },
  { name: 'Gold chain', place: 'neck', sheet: 'piece', frame: 'goldChain' },
  { name: 'Iced-out chain', place: 'neck', sheet: 'piece', frame: 'iced' },
  { name: 'Star necklace', place: 'neck', sheet: 'piece', frame: 'starNecklace' },
  { name: 'Bow tie', place: 'neck', sheet: 'piece', frame: 'bowtie' },
  { name: 'Cozy scarf', place: 'neck', sheet: 'worn', frame: 'scarf', under: true },
  { name: 'Black handbag', place: 'bag', sheet: 'held', frame: 'handbag', low: true },
  { name: 'Little purse', place: 'bag', sheet: 'held', frame: 'purse', low: true },
  {
    name: 'Backpack',
    place: 'bag',
    sheet: 'piece',
    frame: 'backpack',
    back: 'backpackBehind',
    only: 'boy',
  },
  { name: 'Guitar', place: 'bag', sheet: 'strap', frame: 'guitar' },
  { name: 'Ice cream', place: 'bag', sheet: 'hand', frame: 'cone' },
  { name: 'Ice pop', place: 'bag', sheet: 'hand', frame: 'pop' },
  { name: 'Star sword', place: 'bag', sheet: 'hand', frame: 'starSword', only: 'girl' },
  { name: 'Pirate sword', place: 'bag', sheet: 'hand', frame: 'pirateSword', only: 'boy' },
  {
    name: 'Briefcase',
    place: 'bag',
    sheet: 'hand',
    frame: 'briefcase',
    only: 'boy',
    low: true,
  },
] as const satisfies readonly Omit<Accessory, 'of' | 'theme'>[];
export type FreeAccessoryName = (typeof freeAccessories)[number]['name'];

/** Parts behind the kid that change colour with the front; straw and ear cushions don't. */
const dyedBacks: ReadonlySet<string> = new Set([
  'scarfBehind',
  'midnightBehind',
  'backpackBehind',
  'energyBehind',
]);

/** A free accessory in a prize's or the shop's colour: the same piece, worn the same way, from another picture. */
function recolored(
  of: FreeAccessoryName,
  {
    color,
    name,
    theme,
    price,
  }: { color: string; name: string; theme?: PrizeTheme; price?: number },
  frame?: string,
): Accessory {
  const free: Accessory = freeAccessories.find((a) => a.name === of)!;
  const back = free.back && (dyedBacks.has(free.back) ? `${free.back}:${color}` : free.back);
  return {
    ...free,
    name,
    of,
    frame: `${frame ?? free.frame}:${color}`,
    ...(back ? { back } : {}),
    ...(theme ? { theme } : {}),
    ...(price ? { price } : {}),
  };
}

/** Every accessory: the free ones, then the prizes, then the shop's. */
export const accessories: readonly Accessory[] = [
  ...freeAccessories,
  ...Object.entries(recolors).flatMap(([of, colors]) =>
    colors.map((prize) => recolored(of as keyof typeof recolors, prize)),
  ),
  ...witchHats.map((prize) => ({
    ...recolored('Midnight hat', prize, 'witch'),
    tall: true as const,
  })),
  ...Object.entries(shopAccessories).flatMap(([of, colors]) =>
    colors.map((sold) => recolored(of as keyof typeof shopAccessories, sold)),
  ),
  ...shopHeld.map(({ name, thing, color, price }): Accessory => ({
    name,
    place: 'bag',
    sheet: 'hand',
    frame: color ? `${thing}:${color}` : thing,
    price,
  })),
  ...shopHats.map(({ name, frame, price }): Accessory => ({
    name,
    place: 'head',
    sheet: 'piece',
    frame,
    back: `${frame}Behind`,
    hat: true,
    tall: true,
    price,
  })),
];

/** Magic that runs through the hair, whatever its style and colour. */
export type HairMagic = 'fire' | 'electric';
/** The magic worn, and its frame: "fire", or "fire:Blue" in another colour. */
export interface WornMagic {
  readonly kind: HairMagic;
  readonly frame: string;
}
/** The accessories a kid can wear, as places in the whole list. */
export function accessoriesFor(kid: Kid): readonly number[] {
  return accessories.flatMap(({ only }, a) => (only && only !== kid ? [] : [a]));
}

export function hairMagic(worn: readonly number[]): WornMagic | undefined {
  const frame = worn.map((a) => accessories[a]).find((a) => a?.sheet === 'hair')?.frame;
  return frame ? { kind: frame.split(':')[0] as HairMagic, frame } : undefined;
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
