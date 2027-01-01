import type { LookValues } from './look';
import {
  accessories,
  bottomOf,
  clothPatterns,
  garmentColor,
  hairColors,
  kidLayers,
  shoePatterns,
  skinTones,
  type Accessory,
} from './options';

/** The builder's skin tones, named for their foods and stones, in words anyone draws the same way. */
const skinWords: Readonly<Record<string, string>> = {
  Ivory: 'very light',
  Porcelain: 'very light',
  Rose: 'light',
  Peach: 'light',
  Sand: 'light',
  Honey: 'light tan',
  Golden: 'light tan',
  Amber: 'tan',
  Caramel: 'tan',
  Tan: 'medium brown',
  Bronze: 'medium brown',
  Cinnamon: 'brown',
  Cocoa: 'brown',
  Chestnut: 'dark brown',
  Mahogany: 'very dark brown',
  Espresso: 'very dark brown',
};

/** Hair colors whose name alone could be drawn as something else. */
const hairColorWords: Readonly<Record<string, string>> = {
  Chestnut: 'reddish brown',
  Copper: 'copper red',
  Strawberry: 'strawberry blond',
  Honey: 'honey blond',
  'Golden blonde': 'golden blond',
  Blonde: 'light blond',
  'Midnight blue': 'dark blue',
  'Galaxy purple': 'purple',
  'Neon blue': 'glowing bright blue',
  // Prizes and the shop's colors, which the builder gets with the whole app.
  'Monster green': 'bright green',
  'Mermaid aqua': 'light teal',
  'Nebula violet': 'violet',
  'Rose gold': 'pinkish gold',
  'Snow white': 'white',
  Bubblegum: 'bright pink',
  'Cherry red': 'bright red',
  'Neon pink': 'glowing bright pink',
  'Neon gold': 'glowing gold',
};

/** Each hairstyle, with # where its color goes. */
const hairWords: Readonly<Record<string, string>> = {
  Afro: '# hair in a round afro',
  'Big spikes': '# hair in big spikes',
  'Bowl cut': '# hair in a bowl cut',
  'Box braids': 'long # box braids',
  'Braided bun': '# braids in a bun',
  'Braided crown': '# hair in a braid around the head',
  'Braided ponytail': '# hair in a braided ponytail',
  'Buzz cut': 'very short # hair',
  Cornrows: '# cornrows',
  'Curly mohawk': 'curly # hair on top and short sides',
  'Curly pigtails': 'curly # hair in two pigtails',
  'Curly puffs': 'curly # hair in two puffs',
  'Curly top': 'curly # hair on top and short sides',
  'Dread ponytail': '# locs in a ponytail',
  'Fluffy curtains': 'fluffy # hair parted in the middle',
  'Glamour waves': 'long # hair in big smooth waves',
  'Half-up ponytail': 'long # hair, half of it up in a ponytail',
  'High ponytail': '# hair in a high ponytail',
  'Little pigtails': '# hair in two little pigtails',
  Locs: '# locs',
  'Long curtains': 'chin-length # hair parted in the middle',
  'Long locs': 'long # locs',
  'Long straight': 'long straight # hair',
  'Long waves': 'long wavy # hair',
  'Low bun': '# hair in a low bun',
  'Low ponytail': '# hair in a low ponytail',
  Messy: 'short messy # hair',
  'Messy half-up': 'messy # hair, half of it tied up',
  'Messy top bun': '# hair in a messy bun on top',
  'Rose buns': '# hair in two buns shaped like roses',
  'Shaggy waves': 'shaggy wavy # hair',
  'Short bob': '# hair in a short bob',
  'Short coils': 'short coily # hair',
  'Side braid': '# hair in one side braid',
  'Side part': 'short # hair with a side part',
  'Side sweep': 'short # hair swept to the side',
  'Slick back': 'short # hair combed back',
  'Space buns': '# hair in two high buns',
  'Spiky top': 'short # hair, spiky on top',
  Spiky: 'short spiky # hair',
  'Spiral curls': 'long curly # hair',
  Twists: 'short # twists',
  'Two braids': '# hair in two braids',
  'Two cornrow braids': '# hair in two cornrow braids',
};

/** Tops and sets whose name in the builder doesn't say what they are. */
const outfitWords: Readonly<Record<string, string>> = {
  'Flutter top': 'top with flutter sleeves',
  'Star tee': 'T-shirt with a star',
  'Sporty tee': 'sporty T-shirt',
  'Soft long sleeve': 'soft long-sleeved shirt',
  Pinafore: 'pinafore dress',
  // The painting's own color is the shirt's; the overalls come after, as its bottom.
  Overalls: 'shirt',
  'Long overalls': 'shirt',
  'Moon hero': 'superhero costume with a moon',
  'Star hero': 'superhero costume with a star',
  'Wizard student': "wizard student's robe",
  'Striped polo': 'striped polo shirt',
  'Wolf polo look': 'polo shirt with a wolf',
  'Basketball set': 'basketball shirt',
};

/** Clothes that are drawn as a pair, so they take no "a". */
const pairs = /(s|leggings)$/;
const onePiece = /dress$/;

/** Plain color words, some with a second, softer color that faded cloth is nearer to. */
const colorWords: readonly (readonly [word: string, hex: string])[] = [
  ['white', '#F6F1E8'],
  ['cream', '#F3E3C8'],
  ['light gray', '#C9CBD2'],
  ['gray', '#94939E'],
  ['dark gray', '#55555F'],
  ['black', '#302C36'],
  ['dark blue', '#2F3F72'],
  ['dark blue', '#232C4A'],
  ['dark blue', '#3E5A7A'],
  ['blue', '#4A67B8'],
  ['light blue', '#86B4DC'],
  ['light blue', '#6F93BF'],
  ['light blue', '#A9CDE8'],
  ['teal', '#3A9A96'],
  ['mint green', '#9FDCC0'],
  ['green', '#3D7A4A'],
  ['light purple', '#BDA8E4'],
  ['purple', '#7B5CB4'],
  ['light purple', '#9A78B8'],
  ['plum', '#7A3D78'],
  ['pink', '#EE93B4'],
  ['light pink', '#F2C4CC'],
  ['peach', '#F2B99E'],
  ['red', '#D0444A'],
  ['dark red', '#8C2F3E'],
  ['orange', '#F0924A'],
  ['yellow', '#F0C24A'],
  ['tan', '#C8AA7C'],
  ['tan', '#A59A7C'],
  ['brown', '#8A5A3A'],
  ['dark brown', '#5E3D2C'],
];

const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

/** How different two colors look, weighed the way eyes see it (the "redmean" distance). */
export function colorDistance(one: string, other: string): number {
  const [r = 0, g = 0, b = 0] = channels(one);
  const [r2 = 0, g2 = 0, b2 = 0] = channels(other);
  const red = (r + r2) / 2;
  return (
    (2 + red / 256) * (r - r2) ** 2 + 4 * (g - g2) ** 2 + (2 + (255 - red) / 256) * (b - b2) ** 2
  );
}

/** The plain word for the nearest color. */
export function colorWord(hex: string): string {
  // By eye, so a dark blue isn't nearest to black.
  return colorWords.reduce((best, next) =>
    colorDistance(hex, next[1]) < colorDistance(hex, best[1]) ? next : best,
  )[0];
}

const saysColor =
  /\b(white|black|red|pink|orange|yellow|gold|golden|green|mint|blue|navy|midnight|purple|lavender|periwinkle) /;

/**
 * "red shorts with polka dots". A name that says the color it was painted in, like "pink princess
 * gown" or "white sneakers", keeps it until the child picks another.
 */
function garment(words: string, hex: string, picked: boolean, pattern = 'Plain'): string {
  const colored =
    saysColor.test(words) && !picked ? words : `${colorWord(hex)} ${words.replace(saysColor, '')}`;
  if (pattern === 'Plain') return colored;
  const drawn = pattern.toLowerCase();
  return `${colored} with ${drawn.endsWith('s') ? drawn : `a ${drawn} pattern`}`;
}

/** "a red shirt", "blue jeans". */
function one(words: string): string {
  const thing = words.split(' with ')[0]!;
  if (pairs.test(thing) && !onePiece.test(thing)) return words;
  return `${/^[aeiou]/i.test(words) ? 'an' : 'a'} ${words}`;
}

function inOrder(things: readonly string[]): string {
  return things.length < 2
    ? things.join('')
    : `${things.slice(0, -1).join(', ')} and ${things.at(-1)}`;
}

/**
 * The hair, skin and clothes of a character from the builder, in plain words for someone who
 * can't see it: "with tan skin and curly black hair in two puffs, wearing a red hoodie, ...".
 *
 * These words leave the device (storyMaker/paintedChild.ts), so they are all from the lists here
 * and in ./options, never from a family. `paintedChild` adds girl or boy. The rest of the character stays: face,
 * eyes, height, friend, and things held or worn that aren't clothes. Say more only together with
 * the privacy policy and the promise families agree to.
 */
export function lookInWords(look: LookValues): string {
  const layers = kidLayers[look.kid];
  const outfit = layers.outfits[look.outfit]!;
  const bottom = layers.bottoms[bottomOf(look)];
  const shoes = layers.shoeStyles[look.shoeStyle]!;
  const worn: readonly Accessory[] = look.accessories.map((a) => accessories[a]!);
  const hat = worn.find((thing) => thing.hat);

  const colorName = hairColors[look.hairColor]![0];
  const color = hairColorWords[colorName] ?? colorName.toLowerCase();
  const style = layers.hair[look.hairStyle]!;
  const hair =
    style === 'Bald'
      ? 'a bald head'
      : (hairWords[style] ?? `# hair in a ${style.toLowerCase()} style`).replace('#', color);

  // A costume keeps its own colors and has no patterns.
  const recolored = (pick: number) => !outfit.own && pick > 0;
  const pattern = (pick: number) => (outfit.own ? undefined : clothPatterns[pick]);
  // Shoes from the shop keep theirs too, whatever was picked for the pair before.
  const clothes = [
    garment(
      outfitWords[outfit.name] ?? outfit.name.toLowerCase(),
      garmentColor(look, 'top', look.topColor),
      recolored(look.topColor),
      pattern(look.top),
    ),
    ...(bottom
      ? [
          garment(
            bottom.name.toLowerCase(),
            garmentColor(look, 'bottom', look.bottomColor),
            recolored(look.bottomColor),
            pattern(look.bottom),
          ),
        ]
      : []),
    ...(outfit.shod
      ? []
      : [
          garment(
            shoes.name.toLowerCase(),
            shoes.sold ? shoes.color : garmentColor(look, 'shoes', look.shoeColor),
            !shoes.sold && look.shoeColor > 0,
            shoes.sold ? undefined : shoePatterns[look.shoes],
          ),
        ]),
    ...(hat ? [hat.name.toLowerCase()] : []),
  ];
  const skin = skinWords[skinTones[look.skin]![0]]!;
  return `with ${skin} skin and ${hair}, wearing ${inOrder(clothes.map(one))}`;
}
