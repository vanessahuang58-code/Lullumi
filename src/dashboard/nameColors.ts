import type { TimeOfDay } from '@/modes/time';

/** The colors of the child's name on the dashboard: its letters by night and by day, and the light behind them. */
export const nameColors = {
  peach: { night: '#ffd0ae', day: '#e8743b', glow: '#ffb95c' },
  pink: { night: '#ffc4e0', day: '#d9519a', glow: '#ff8ccf' },
  gold: { night: '#ffe49a', day: '#cf8412', glow: '#ffcb52' },
  mint: { night: '#b4f3d8', day: '#1c957b', glow: '#4fdcb6' },
  sky: { night: '#bfe0ff', day: '#3579cf', glow: '#68b4ff' },
  lilac: { night: '#dccdff', day: '#7a59d6', glow: '#a98bff' },
} as const satisfies Record<string, Readonly<Record<TimeOfDay | 'glow', string>>>;
export type NameColor = keyof typeof nameColors;

export const isNameColor = (value: unknown): value is NameColor =>
  typeof value === 'string' && Object.hasOwn(nameColors, value);

/** The color a tap on the name turns it to; after the last comes the first. */
export function nextNameColor(color: NameColor): NameColor {
  const all = Object.keys(nameColors) as NameColor[];
  return all[(all.indexOf(color) + 1) % all.length]!;
}
