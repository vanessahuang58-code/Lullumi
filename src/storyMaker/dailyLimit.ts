import { Endpoint, Entity } from '@data-client/endpoint';
import { useSyncExternalStore } from 'react';

import { loadSaved, save } from '@/storage/device';

/** New stories a day a grown-up can pick from; null is no limit. */
export const dailyLimits = [1, 2, 3, 5, 10, null] as const;
export type PerDay = (typeof dailyLimits)[number];

const usualPerDay: PerDay = 3;

/** How many new stories a child may make each day, and how many were made. One child per device for now. */
export class DailyLimit extends Entity {
  readonly id = 'daily-limit';
  readonly perDay: PerDay = usualPerDay;
  /** The day `made` counts, as `dayOf` names it; empty before the first story. */
  readonly day: string = '';
  readonly made: number = 0;

  static override key = 'DailyLimit';

  /** Drops saved values this version of the app can't read. */
  static override process(input: Partial<DailyLimit>): Partial<DailyLimit> {
    const { perDay, day, made } = input;
    const readable = typeof day === 'string' && Number.isInteger(made) && made! >= 0;
    return {
      id: 'daily-limit',
      perDay: dailyLimits.includes(perDay as PerDay) ? perDay : usualPerDay,
      ...(readable ? { day, made } : { day: '', made: 0 }),
    };
  }
}

export type DailyLimitValues = Pick<DailyLimit, 'perDay' | 'day' | 'made'>;

const limitName = 'story-limit';

function savedLimit(): DailyLimitValues {
  const {
    perDay = usualPerDay,
    day = '',
    made = 0,
  } = DailyLimit.process({ ...loadSaved<DailyLimitValues>(limitName) });
  return { perDay, day, made };
}

function saveLimit(limit: DailyLimitValues) {
  save(limitName, limit);
  return { id: 'daily-limit', ...limit };
}

export const getDailyLimit = new Endpoint(async () => ({ id: 'daily-limit', ...savedLimit() }), {
  schema: DailyLimit,
  name: 'getDailyLimit',
});

export const setPerDay = new Endpoint(
  async ({ perDay }: { perDay: PerDay }) => saveLimit({ ...savedLimit(), perDay }),
  { schema: DailyLimit, name: 'setPerDay', sideEffect: true },
);

/** A day by the family's own clock, so new stories come back at their midnight. */
export function dayOf(time: Date): string {
  return `${time.getFullYear()}-${time.getMonth() + 1}-${time.getDate()}`;
}

const today = () => dayOf(new Date());

/** Stories made on the day `on`: the saved count is of one day only. */
const madeOn = ({ day, made }: DailyLimitValues, on: string) => (day === on ? made : 0);

/** New stories left on the day `on`: Infinity without a limit. */
export function storiesLeft(limit: DailyLimitValues, on: string): number {
  return limit.perDay === null ? Infinity : Math.max(0, limit.perDay - madeOn(limit, on));
}

/** Adds `change` to the count of stories made today. */
function countToday(change: 1 | -1) {
  const limit = savedLimit();
  const day = today();
  return saveLimit({ ...limit, day, made: Math.max(0, madeOn(limit, day) + change) });
}

/**
 * Takes one of today's new stories, before the slow work of making it, so two
 * tabs can't both take the last one. Undefined when none are left.
 */
export function takeStory() {
  return storiesLeft(savedLimit(), today()) > 0 ? countToday(1) : undefined;
}

/** Gives back a story that couldn't be made. */
export function giveBackStory(): void {
  countToday(-1);
}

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
