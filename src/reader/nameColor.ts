import { nameColors } from '@/theme/palette';

/** The color the child picked for their name on the dashboard. */
export type NameColor = keyof typeof nameColors;

export const isNameColor = (value: unknown): value is NameColor =>
  typeof value === 'string' && Object.hasOwn(nameColors, value);

/** The color a tap on the name turns it to; after the last comes the first. */
export function nextNameColor(color: NameColor): NameColor {
  const all = Object.keys(nameColors) as NameColor[];
  return all[(all.indexOf(color) + 1) % all.length]!;
}
