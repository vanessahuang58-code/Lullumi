import type { ModeChoice } from './settings';

export type TimeOfDay = 'day' | 'night';

/** When Night starts and when Day does, on the 24-hour clock; 19.5 is half past seven. */
export interface DayHours {
  readonly nightFrom: number;
  readonly dayFrom: number;
  /** When Night starts on Fridays and Saturdays, for a family that wants it different. */
  readonly weekendNightFrom?: number | null;
}

/** What a family starts with, until a grown-up picks their own. */
export const usualHours: DayHours = { nightFrom: 18, dayFrom: 6 };

/** The usual hours for a child this old: under 5, bedtime comes an hour sooner. */
export function usualHoursAt(age: number): DayHours {
  return age < 5 ? { ...usualHours, nightFrom: 17 } : usualHours;
}

/** How far each start can be moved: an evening and a morning, never crossing. */
export const hoursRange = {
  nightFrom: { min: 16, max: 23 },
  dayFrom: { min: 4, max: 11 },
} as const;

/** A time of the 24-hour clock as people say it, such as "7 pm" or "7:30 pm". */
export function clockHour(time: number): string {
  const hour = Math.floor(time);
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  const minutes = Math.round((time - hour) * 60);
  return `${twelve}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''} ${hour < 12 ? 'am' : 'pm'}`;
}

/** The days whose nights are weekend nights, as `getDay` counts them: Friday and Saturday. */
export const weekendDays: readonly number[] = [5, 6];

/** When Night starts on the day it is: weekend nights may have their own start. */
export function nightStarts(now: Date, { nightFrom, weekendNightFrom }: DayHours): number {
  return weekendDays.includes(now.getDay()) ? (weekendNightFrom ?? nightFrom) : nightFrom;
}

/** Day or Night right now: what the grown-up picked, or by the clock for Auto. */
export function timeOfDay(choice: ModeChoice, now: Date, hours: DayHours = usualHours): TimeOfDay {
  if (choice !== 'auto') return choice;
  const time = now.getHours() + now.getMinutes() / 60;
  return time >= nightStarts(now, hours) || time < hours.dayFrom ? 'night' : 'day';
}
