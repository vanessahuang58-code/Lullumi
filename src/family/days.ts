import { useSyncExternalStore } from 'react';

/** A day by the family's own clock, so new stories come back at their midnight. */
export function dayOf(time: Date): string {
  return `${time.getFullYear()}-${time.getMonth() + 1}-${time.getDate()}`;
}

/** A day named as `dayOf` does, as a count of days, so days can be added and compared. */
export function dayNumber(day: string): number {
  const [year = NaN, month = NaN, date = NaN] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date) / 86_400_000;
}

/** The day that is a number of days before the day `day`. */
export function daysBefore(day: string, days: number): string {
  const time = new Date((dayNumber(day) - days) * 86_400_000);
  return `${time.getUTCFullYear()}-${time.getUTCMonth() + 1}-${time.getUTCDate()}`;
}

export const today = () => dayOf(new Date());

/** How often an open page checks whether a new day has begun. */
const dayCheckMs = 30_000;

function onDayCheck(check: () => void) {
  const timer = setInterval(check, dayCheckMs);
  return () => clearInterval(timer);
}

/** Today, kept right on a page left open past midnight. For pages already running, not the first render. */
export function useToday(): string {
  return useSyncExternalStore(onDayCheck, today);
}
