import type { ColorNotes } from './colors';
import { type Material, materials } from './materials';

/**
 * A look made from a family's photo when nothing in the library is close. It holds words and
 * colors only: the photo isn't kept, and neither its characters nor its artist are in it.
 */
export interface NewLook {
  /** One line for the family. */
  readonly look: string;
  /** Its key colors, as #rrggbb. */
  readonly palette: readonly string[];
  /**
   * What the painter is told about the look itself, in the order of the catalog's descriptions.
   * Rules for every book are the painter's to add.
   */
  readonly recipe: string;
  /** The light in the photo, in words for the painter; a bedtime story has its own instead. */
  readonly light: string;
}

/** What a family can pick for a story's pictures: a catalog style's number, or a new look. */
export type Look = number | NewLook;

/** Everyday color names, so a painter that reads words better than numbers gets the color right. */
const named: readonly (readonly [name: string, color: string])[] = [
  ['white', '#fafafa'],
  ['cream', '#f3e8cf'],
  ['light gray', '#c4c4c4'],
  ['gray', '#858585'],
  ['charcoal', '#3f3f42'],
  ['black', '#141414'],
  ['tan', '#cdae83'],
  ['brown', '#875b36'],
  ['dark brown', '#46301f'],
  ['brick red', '#a2402f'],
  ['red', '#d42a2a'],
  ['coral', '#f07f68'],
  ['peach', '#f7c6a5'],
  ['orange', '#ee8427'],
  ['golden yellow', '#eab632'],
  ['bright yellow', '#fbe04d'],
  ['pale yellow', '#f8eda6'],
  ['olive green', '#7d7f3b'],
  ['spring green', '#93c455'],
  ['leaf green', '#4b9444'],
  ['dark green', '#23492f'],
  ['sage green', '#a3b594'],
  ['mint', '#a9e0c8'],
  ['teal', '#2a8b8b'],
  ['deep teal', '#164a54'],
  ['turquoise', '#46c3cb'],
  ['pale blue', '#bcd9ec'],
  ['sky blue', '#6cb1e2'],
  ['blue', '#2f66b8'],
  ['slate blue', '#61758f'],
  ['navy', '#1b2950'],
  ['lavender', '#c4b3e2'],
  ['purple', '#774fa4'],
  ['plum', '#4f2c55'],
  ['pale pink', '#f7d0da'],
  ['pink', '#ea86ad'],
  ['magenta', '#c12f7e'],
];

const channels = (color: string) =>
  [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255) as [number, number, number];

/** A color as a lightness and two hue directions (Oklab), where equal steps look equal. */
function perceived(color: string): readonly [number, number, number] {
  const [r, g, b] = channels(color).map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  ) as [number, number, number];
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0515 * b);
  const m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b);
  const s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  return [
    0.2105 * l + 0.7936 * m - 0.0041 * s,
    // Three times over, so a light blue is called blue before it is called gray.
    3 * (1.978 * l - 2.4286 * m + 0.4506 * s),
    3 * (0.0259 * l + 0.7828 * m - 0.8087 * s),
  ];
}

const namedPerceived = named.map(([name, color]) => [name, perceived(color)] as const);

export function colorName(color: string): string {
  const mine = perceived(color);
  const gap = (theirs: readonly number[]) =>
    theirs.reduce((sum, v, i) => sum + (v - mine[i]!) ** 2, 0);
  return namedPerceived.reduce((best, next) => (gap(next[1]) < gap(best[1]) ? next : best))[0];
}

const listed = (words: readonly string[]) =>
  words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Puts a photo's look into words. The family confirms what it is made with. */
export function newLook(colors: ColorNotes, material: Material): NewLook {
  const { palette, brightness, vividness, contrast, paper } = colors;
  const names = [...new Set(palette.map(colorName))];
  const strength =
    vividness > 0.42 ? 'bright, strong' : vividness > 0.2 ? 'natural' : 'quiet, muted';
  const light =
    brightness < 0.3
      ? 'a dim night scene with small pools of soft light'
      : brightness < 0.55
        ? 'rich, deep light with soft shadows'
        : 'bright, open daylight';
  const depth =
    contrast > 0.75
      ? 'clear darks against clear lights'
      : contrast > 0.45
        ? 'gentle steps from light to dark'
        : 'everything close in tone, calm and hazy';
  const background =
    paper > 0.45
      ? 'small scenes set on plain, light paper with lots of empty space around them'
      : 'the scene fills the whole picture to its edges';
  return {
    look: `${capital(strength)} colors like ${listed(names.slice(0, 3))}. ${materials[material].label}.`,
    palette,
    recipe: [
      `Children's picture book illustration: ${materials[material].paint}.`,
      `Colors: ${strength} ${listed(palette.map((c) => `${colorName(c)} ${c}`))}; most of the picture is ${names[0]}, the rest are accents.`,
      `Contrast: ${depth}.`,
      `Background: ${background}.`,
    ].join(' '),
    light,
  };
}
