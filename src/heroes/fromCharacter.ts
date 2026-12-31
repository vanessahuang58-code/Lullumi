import type { LookValues } from '@/avatar/look';
import { colorDistance } from '@/avatar/lookInWords';
import { accessories, hairColors, kidLayers, skinTones, type Named } from '@/avatar/options';
import { hairColors as heroColors, skinTones as heroSkins } from '@/tryStory/tryHero';

import type { HeroHair, HeroLookValues } from './look';

/** The drawn hairstyle nearest to each of the builder's. */
const nearestHair: Readonly<Record<string, HeroHair>> = {
  Bald: 'none',
  'Buzz cut': 'short',
  Messy: 'short',
  'Side sweep': 'short',
  'Slick back': 'short',
  Spiky: 'short',
  'Spiky top': 'short',
  'Big spikes': 'short',
  'Bowl cut': 'short',
  'Side part': 'short',
  'Short coils': 'curls',
  'Curly top': 'curls',
  'Curly mohawk': 'curls',
  Twists: 'curls',
  Cornrows: 'curls',
  Afro: 'big',
  'Spiral curls': 'big',
  'Curly puffs': 'puffs',
  'Curly pigtails': 'puffs',
  'Space buns': 'puffs',
  'Rose buns': 'puffs',
  'Two braids': 'braids',
  'Little pigtails': 'braids',
  'Two cornrow braids': 'braids',
  'Box braids': 'braids',
  'Short bob': 'bob',
  'Long curtains': 'bob',
  'Fluffy curtains': 'bob',
};

type Shades = readonly { readonly name: string; readonly color: string }[];

/** The place of the color with the same name, or else of the one that looks most like it. */
function nearest([name, hex]: Named, shades: Shades): number {
  const same = shades.findIndex((shade) => shade.name === name);
  if (same >= 0) return same;
  const far = shades.map(({ color }) => colorDistance(hex, color));
  return far.indexOf(Math.min(...far));
}

/**
 * The child's character from the builder, as the books that star them can draw it: the nearest
 * of their hairstyles and colors. Hair tied back or up, which they can't draw, is long.
 */
export function lookOfCharacter(character: LookValues): HeroLookValues {
  const { kid, hairStyle, hairColor, skin, accessories: worn } = character;
  return {
    hair: nearestHair[kidLayers[kid].hair[hairStyle]!] ?? 'long',
    hairColor: nearest(hairColors[hairColor]!, heroColors),
    skin: nearest(skinTones[skin]!, heroSkins),
    glasses: worn.some((a) => accessories[a]!.name === 'Glasses'),
    // In a book with two outfits, a dress comes first and shorts second.
    outfit: kid === 'boy' ? 1 : 0,
  };
}
