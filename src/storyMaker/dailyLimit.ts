import { Endpoint, Entity } from '@data-client/endpoint';
import { useSyncExternalStore } from 'react';

import { isTrying } from '@/account/accounts';
import { loadSaved, save } from '@/storage/device';

/** New stories a day a grown-up can pick from; null is no limit. */
export const dailyLimits = [1, 2, 3, 5, 10, null] as const;
export type PerDay = (typeof dailyLimits)[number];

/** Until a grown-up picks another. */
export const usualPerDay = 3 satisfies PerDay;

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

/**
 * Why no new story may be made on the day `on`, if so. A family `trying`
 * Lullumi before signing up gets one free story, ever: `day` is empty only
 * before the first.
 */
export function whyNoStory(
  limit: DailyLimitValues,
  { on, trying }: { readonly on: string; readonly trying: boolean },
): 'sign-up' | 'all-made' | undefined {
  if (trying && limit.day !== '') return 'sign-up';
  return storiesLeft(limit, on) === 0 ? 'all-made' : undefined;
}

/** Whether a new story may be made, by what is saved now. */
export function storyIsLeft(): boolean {
  return whyNoStory(savedLimit(), { on: today(), trying: isTrying() }) === undefined;
}

/** Counts a story made today. */
export function countStory() {
  const limit = savedLimit();
  const day = today();
  return saveLimit({ ...limit, day, made: madeOn(limit, day) + 1 });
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
