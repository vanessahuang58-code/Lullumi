import { useSyncExternalStore } from 'react';

/** A day by the family's own clock, so new stories come back at their midnight. */
export function dayOf(time: Date): string {
  return `${time.getFullYear()}-${time.getMonth() + 1}-${time.getDate()}`;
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
