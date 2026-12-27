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
