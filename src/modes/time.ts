import type { ModeChoice } from './settings';

export type TimeOfDay = 'day' | 'night';

/** When Auto turns to Night in the evening, and back to Day in the morning (24-hour clock). */
export const nightHours = { from: 19, to: 6 } as const;

/** Day or Night right now: what the grown-up picked, or by the clock for Auto. */
export function timeOfDay(choice: ModeChoice, now: Date): TimeOfDay {
  if (choice !== 'auto') return choice;
  const hour = now.getHours();
  return hour >= nightHours.from || hour < nightHours.to ? 'night' : 'day';
}
