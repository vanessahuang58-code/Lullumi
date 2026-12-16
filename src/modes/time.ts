import type { ModeChoice } from './settings';

export type TimeOfDay = 'day' | 'night';

/** When Auto turns to Night in the evening, and back to Day in the morning (24-hour clock). */
export const nightHours = { from: 19, to: 6 } as const;

/** An hour of the 24-hour clock as people say it, such as "7 pm". */
export function clockHour(hour: number): string {
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve} ${hour < 12 ? 'am' : 'pm'}`;
}

/** Day or Night right now: what the grown-up picked, or by the clock for Auto. */
export function timeOfDay(choice: ModeChoice, now: Date): TimeOfDay {
  if (choice !== 'auto') return choice;
  const hour = now.getHours();
  return hour >= nightHours.from || hour < nightHours.to ? 'night' : 'day';
}
