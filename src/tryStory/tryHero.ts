import hairBig from '@/assets/books/starring/stickers/hair-big.webp';
import hairBob from '@/assets/books/starring/stickers/hair-bob.webp';
import hairBraids from '@/assets/books/starring/stickers/hair-braids.webp';
import hairCurls from '@/assets/books/starring/stickers/hair-curls.webp';
import hairLong from '@/assets/books/starring/stickers/hair-long.webp';
import hairPuffs from '@/assets/books/starring/stickers/hair-puffs.webp';
import hairShort from '@/assets/books/starring/stickers/hair-short.webp';
import glasses from '@/assets/books/starring/stickers/worn-glasses.webp';
import type { StickerLook } from '@/reader/StickerHero';

/** The few looks to pick from without an account, in the book's sticker style. */
export const hairStyles = [
  { name: 'Puffs', sheet: hairPuffs },
  { name: 'Short curls', sheet: hairCurls },
  { name: 'Short straight', sheet: hairShort },
  { name: 'Bob', sheet: hairBob },
  { name: 'Long', sheet: hairLong },
  { name: 'Big curls', sheet: hairBig },
  { name: 'Braids', sheet: hairBraids },
] as const;

export const hairColors = [
  { name: 'Black', color: '#3d3337' },
  { name: 'Dark brown', color: '#68412d' },
  { name: 'Light brown', color: '#96603a' },
  { name: 'Red', color: '#c8683a' },
  { name: 'Blonde', color: '#ecc878' },
] as const;

export const skinTones = [
  { name: 'Lightest', color: '#fcdeca' },
  { name: 'Light', color: '#f4cbaa' },
  { name: 'Light tan', color: '#e6b282' },
  { name: 'Tan', color: '#d99871' },
  { name: 'Brown', color: '#a46848' },
  { name: 'Deep brown', color: '#88573f' },
] as const;

const pajamas = '#b7d9f8';

/** A visitor's quick hero: places in the lists above. Lives only as long as the page is open. */
export interface TryHero {
  readonly name: string;
  readonly hairStyle: number;
  readonly hairColor: number;
  readonly skin: number;
  readonly glasses: boolean;
}

export const firstHero: TryHero = {
  name: '',
  hairStyle: 1,
  hairColor: 1,
  skin: 2,
  glasses: false,
};

/** The hero in the book's example, until a name is typed. */
export const heroName = (hero: TryHero) => hero.name.trim() || 'Mia';

/** The hero as stickers; the name is no part of it. */
export function stickerLook(hero: Omit<TryHero, 'name'>): StickerLook {
  return {
    hair: hairStyles[hero.hairStyle]!.sheet,
    ears: [],
    over: hero.glasses ? [glasses] : [],
    skin: skinTones[hero.skin]!.color,
    hairColor: hairColors[hero.hairColor]!.color,
    pajamas,
  };
}
