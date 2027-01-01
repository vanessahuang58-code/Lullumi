/**
 * The kinds of books with prizes of their own, given to a child who has gone a
 * while without one. Which books they are is in src/prizes/themes.ts.
 */
export const prizeThemes = ['halloween', 'sea', 'space', 'royal', 'winter'] as const;
export type PrizeTheme = (typeof prizeThemes)[number];

/** An accessory in another colour, painted by scripts/avatar/prize-colors.py. */
interface Recolor {
  /** Its colour in prize-colors.json. */
  readonly color: string;
  readonly name: string;
  readonly theme?: PrizeTheme;
}

/** Each free accessory, by name, and the prizes made from it. */
export const recolors = {
  'Star cap': [
    { color: 'Red', name: 'Red star cap' },
    { color: 'Green', name: 'Green star cap' },
    { color: 'Purple', name: 'Purple star cap' },
    { color: 'Pink', name: 'Pink star cap' },
  ],
  'Star beanie': [
    { color: 'Red', name: 'Red star beanie', theme: 'winter' },
    { color: 'Sky blue', name: 'Sky blue star beanie' },
    { color: 'Mint', name: 'Mint star beanie' },
    { color: 'Black', name: 'Black star beanie' },
    { color: 'Pumpkin', name: 'Pumpkin beanie', theme: 'halloween' },
  ],
  Headphones: [
    { color: 'Teal', name: 'Rocket headphones', theme: 'space' },
    { color: 'Red', name: 'Red headphones' },
    { color: 'Black', name: 'Black headphones' },
  ],
  Bow: [
    { color: 'Blue', name: 'Blue bow' },
    { color: 'Purple', name: 'Purple bow' },
    { color: 'Red', name: 'Red bow' },
    { color: 'Mint', name: 'Mint bow' },
    { color: 'Black', name: 'Black bow' },
  ],
  'Butterfly clip': [
    { color: 'Golden', name: 'Golden butterfly clip' },
    { color: 'Pink', name: 'Pink butterfly clip' },
  ],
  'Heart clip': [
    { color: 'Pink', name: 'Pink heart clip' },
    { color: 'Purple', name: 'Purple heart clip' },
    { color: 'Blue', name: 'Blue heart clip' },
  ],
  Hibiscus: [
    { color: 'Blue', name: 'Ocean hibiscus', theme: 'sea' },
    { color: 'Purple', name: 'Purple hibiscus' },
    { color: 'Yellow', name: 'Sunny hibiscus' },
  ],
  'Princess crown': [
    { color: 'Blue', name: 'Blue princess crown' },
    { color: 'Mint', name: 'Mint princess crown' },
    { color: 'Purple', name: 'Purple princess crown' },
  ],
  'Royal crown': [
    { color: 'Silver', name: 'Silver royal crown', theme: 'royal' },
    { color: 'Rose gold', name: 'Rose gold royal crown', theme: 'royal' },
  ],
  'Sparkly tiara': [
    { color: 'Gold', name: 'Golden tiara', theme: 'royal' },
    { color: 'Ice blue', name: 'Ice tiara', theme: 'winter' },
  ],
  'Top hat': [
    { color: 'Red', name: 'Red top hat' },
    { color: 'Green', name: 'Green top hat' },
  ],
  'Head scarf': [
    { color: 'Pirate red', name: 'Pirate head scarf', theme: 'sea' },
    { color: 'Blue', name: 'Blue head scarf' },
    { color: 'Black', name: 'Black head scarf' },
  ],
  'Black velvet bow': [
    { color: 'Red', name: 'Red velvet bow' },
    { color: 'Blue', name: 'Blue velvet bow' },
    { color: 'Purple', name: 'Purple velvet bow' },
  ],
  'White headband': [
    { color: 'Pink', name: 'Pink headband' },
    { color: 'Blue', name: 'Blue headband' },
    { color: 'Lavender', name: 'Lavender headband' },
  ],
  'Bunny ears': [
    { color: 'Grey', name: 'Grey bunny ears' },
    { color: 'Chocolate', name: 'Chocolate bunny ears' },
  ],
  'Kitty ears': [
    { color: 'Black', name: 'Black cat ears', theme: 'halloween' },
    { color: 'White', name: 'White kitty ears' },
    { color: 'Ginger', name: 'Ginger kitty ears' },
  ],
  'Bear ears': [
    { color: 'Panda', name: 'Panda ears' },
    { color: 'Polar', name: 'Polar bear ears', theme: 'winter' },
  ],
  'Fox ears': [
    { color: 'Snow', name: 'Snow fox ears', theme: 'winter' },
    { color: 'Midnight', name: 'Midnight fox ears', theme: 'space' },
  ],
  'Bow tie': [
    { color: 'Red', name: 'Red bow tie' },
    { color: 'Green', name: 'Green bow tie' },
    { color: 'Purple', name: 'Purple bow tie' },
  ],
  'Gold chain': [
    { color: 'Silver', name: 'Silver chain' },
    { color: 'Rose gold', name: 'Rose gold chain' },
  ],
  'Star necklace': [
    { color: 'Silver', name: 'Moonlight star necklace', theme: 'space' },
    { color: 'Blue', name: 'Blue star necklace' },
  ],
  'Star clip': [
    { color: 'Silver', name: 'Silver star clip', theme: 'space' },
    { color: 'Blue', name: 'Blue star clip' },
    { color: 'Pink', name: 'Pink star clip' },
  ],
  'Straw hat': [
    { color: 'Navy', name: 'Sailor straw hat', theme: 'sea' },
    { color: 'Red', name: 'Red ribbon straw hat' },
  ],
  'Midnight hat': [
    { color: 'Purple', name: 'Purple hat' },
    { color: 'Red', name: 'Red hat' },
  ],
  'Black handbag': [
    { color: 'Red', name: 'Red handbag' },
    { color: 'Blue', name: 'Blue handbag' },
    { color: 'Pink', name: 'Pink handbag' },
  ],
  'Little purse': [
    { color: 'Pink', name: 'Pink purse' },
    { color: 'Mint', name: 'Mint purse' },
    { color: 'Blue', name: 'Blue purse' },
  ],
  Backpack: [
    { color: 'Red', name: 'Red backpack' },
    { color: 'Green', name: 'Green backpack' },
  ],
} as const satisfies Readonly<Record<string, readonly Recolor[]>>;

/** The witch's hats: the Midnight hat's cloth drawn up into a point. */
export const witchHats: readonly Recolor[] = [
  { color: 'Black', name: 'Witch hat', theme: 'halloween' },
  { color: 'Purple', name: 'Purple witch hat', theme: 'halloween' },
];

/** Hair colours that are prizes. They come after the free ones in `hairColors`. */
export const prizeHair: readonly {
  readonly name: string;
  readonly color: string;
  readonly theme?: PrizeTheme;
}[] = [
  { name: 'Monster green', color: '#7DBB3F', theme: 'halloween' },
  { name: 'Mermaid aqua', color: '#4FD0C4', theme: 'sea' },
  { name: 'Nebula violet', color: '#8A4FE0', theme: 'space' },
  { name: 'Rose gold', color: '#E3A08F', theme: 'royal' },
  { name: 'Snow white', color: '#EEF2FA', theme: 'winter' },
  { name: 'Bubblegum', color: '#FF7DB8' },
  { name: 'Sky blue', color: '#6DB9F2' },
  { name: 'Cherry red', color: '#D8343F' },
];

/** Outfits that are prizes, by their name in kid-layers.json, where each is marked `from: 'prize'`. */
export const prizeOutfits: readonly { readonly name: string; readonly theme?: PrizeTheme }[] = [
  { name: 'Ocean gown', theme: 'sea' },
];
