/**
 * What the Lumi shop sells for stars: costumes painted for it, and new colours of other
 * things, made by scripts/avatar/prize-colors.py. None of them is ever free or a prize, so a star is
 * always worth saving. Just another colour costs 5 stars, the rest 10 to 200.
 */
interface Recolor {
  /** Its colour in the script's recipes. */
  readonly color: string;
  readonly name: string;
  /** Its price in stars. */
  readonly price: number;
}

/** Accessories, by the free one each is made from. */
export const shopAccessories = {
  'Star cap': [
    { color: 'Orange', name: 'Orange star cap', price: 5 },
    { color: 'Galaxy', name: 'Galaxy cap', price: 25 },
  ],
  'Star beanie': [{ color: 'Galaxy', name: 'Galaxy beanie', price: 30 }],
  'Head scarf': [
    { color: 'Sunset', name: 'Sunset head scarf', price: 5 },
    { color: 'Galaxy', name: 'Galaxy head scarf', price: 25 },
  ],
  Headphones: [
    { color: 'Orange', name: 'Orange headphones', price: 5 },
    { color: 'Rainbow', name: 'Rainbow headphones', price: 20 },
  ],
  Bow: [
    { color: 'Yellow', name: 'Yellow bow', price: 5 },
    { color: 'Rainbow', name: 'Rainbow bow', price: 15 },
  ],
  'Butterfly clip': [{ color: 'Green', name: 'Green butterfly clip', price: 5 }],
  'Bow tie': [{ color: 'Teal', name: 'Teal bow tie', price: 5 }],
  'Little purse': [{ color: 'Lavender', name: 'Lavender purse', price: 5 }],
  'Rose headband': [{ color: 'Blue', name: 'Blue rose headband', price: 10 }],
  'Rose crown': [{ color: 'Blue', name: 'Blue rose crown', price: 10 }],
  'Fawn antlers': [{ color: 'Snowy', name: 'Snowy antlers', price: 15 }],
  'Bunny ears': [{ color: 'Rainbow', name: 'Rainbow bunny ears', price: 20 }],
  Guitar: [
    { color: 'Cherry', name: 'Cherry red guitar', price: 15 },
    { color: 'Galaxy', name: 'Galaxy guitar', price: 50 },
  ],
  'Energy crown': [{ color: 'Violet', name: 'Violet energy crown', price: 100 }],
  'Fire hair': [
    { color: 'Blue', name: 'Blue fire hair', price: 120 },
    { color: 'Rainbow', name: 'Rainbow fire hair', price: 200 },
  ],
} as const satisfies Readonly<Record<string, readonly Recolor[]>>;

/** Things for the hand, painted for the shop. Those with a `color` are other flavours of the first of each. */
export const shopHeld: readonly {
  readonly name: string;
  /** What it is among the things in a hand. */
  readonly thing: 'boba' | 'juiceBox' | 'wand';
  readonly color?: string;
  readonly price: number;
}[] = [
  { name: 'Orange juice box', thing: 'juiceBox', price: 10 },
  { name: 'Apple juice box', thing: 'juiceBox', color: 'Apple', price: 10 },
  { name: 'Blueberry juice box', thing: 'juiceBox', color: 'Blueberry', price: 10 },
  { name: 'Strawberry boba tea', thing: 'boba', price: 15 },
  { name: 'Taro boba tea', thing: 'boba', color: 'Taro', price: 15 },
  { name: 'Matcha boba tea', thing: 'boba', color: 'Matcha', price: 15 },
  { name: 'Brown sugar boba tea', thing: 'boba', color: 'Brown sugar', price: 15 },
  { name: 'Galaxy boba tea', thing: 'boba', color: 'Galaxy', price: 40 },
  { name: 'Star wand', thing: 'wand', price: 25 },
];

/** Hats painted for the shop, each a front and a part behind the head. */
export const shopHats: readonly {
  readonly name: string;
  readonly frame: string;
  readonly price: number;
}[] = [{ name: 'Wizard hat', frame: 'wizardHat', price: 30 }];

/** Hair colours with glowing strands. They come last in `hairColors`. */
export const shopHair: readonly (Recolor & {
  /** The hair under the strands. */
  readonly hair: string;
  /** How it shows as a swatch. */
  readonly swatch: string;
})[] = [
  { name: 'Neon pink', color: 'Pink', hair: '#4A1440', swatch: '#FF5DB1', price: 35 },
  { name: 'Neon gold', color: 'Gold', hair: '#4A2C14', swatch: '#FFC93C', price: 40 },
];

/** The prices of the costumes painted for the shop. In kid-layers.json they are `from` the shop. */
export const shopSets: Readonly<Record<string, number>> = {
  'Moon hero': 80,
  'Star hero': 80,
  'Wizard student': 100,
};

/** Outfits in other colours, for either kid. They come last in a kid's `outfits`. */
export const shopOutfits: readonly {
  readonly like: string;
  readonly name: string;
  readonly color: string;
  readonly bottomColor: string;
  readonly price: number;
}[] = [
  {
    like: 'Karate uniform',
    name: 'Midnight karate uniform',
    color: '#34407F',
    bottomColor: '#34407F',
    price: 40,
  },
  {
    like: 'Pirate outfit',
    name: 'Sea captain outfit',
    color: '#1F7F86',
    bottomColor: '#2C3A66',
    price: 60,
  },
];
