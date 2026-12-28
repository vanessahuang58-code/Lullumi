import { Endpoint, Entity } from '@data-client/endpoint';
import { useSyncExternalStore } from 'react';

import { loadSaved, save } from '@/storage/device';

/** How many new stories a child may make each day, and how many were made. One child per device for now. */
export class DailyLimit extends Entity {
  readonly id = 'daily-limit';
  /** A grown-up's own pick, or null for all the family's plan makes. */
  readonly perDay: number | null = null;
  /** The day `made` counts, as `dayOf` names it; empty before the first story. */
  readonly day: string = '';
  readonly made: number = 0;
  /** New stories `day` could make in all, so the next day knows whether they were all made. */
  readonly most: number = 0;

  static override key = 'DailyLimit';

  /** Drops saved values this version of the app can't read. */
  static override process(input: Partial<DailyLimit>): Partial<DailyLimit> {
    const { perDay, day, made, most } = input;
    const readable = typeof day === 'string' && Number.isInteger(made) && made! >= 0;
    return {
      id: 'daily-limit',
      perDay: Number.isInteger(perDay) && perDay! > 0 ? perDay : null,
      ...(readable ? { day, made } : { day: '', made: 0 }),
      most: Number.isInteger(most) && most! > 0 ? most : 0,
    };
  }
}

export type DailyLimitValues = Pick<DailyLimit, 'perDay' | 'day' | 'made' | 'most'>;

const limitName = 'story-limit';

function savedLimit(): DailyLimitValues {
  const {
    perDay = null,
    day = '',
    made = 0,
    most = 0,
  } = DailyLimit.process({ ...loadSaved<DailyLimitValues>(limitName) });
  return { perDay, day, made, most };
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
  async ({ perDay }: { perDay: number | null }) => saveLimit({ ...savedLimit(), perDay }),
  { schema: DailyLimit, name: 'setPerDay', sideEffect: true },
);

/** A day by the family's own clock, so new stories come back at their midnight. */
export function dayOf(time: Date): string {
  return `${time.getFullYear()}-${time.getMonth() + 1}-${time.getDate()}`;
}

/** A day named as `dayOf` does, as a count of days, so days can be added and compared. */
export function dayNumber(day: string): number {
  const [year = NaN, month = NaN, date = NaN] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date) / 86_400_000;
}

export const today = () => dayOf(new Date());

/** Stories made on the day `on`: the saved count is of one day only. */
export const madeOn = ({ day, made }: DailyLimitValues, on: string) => (day === on ? made : 0);

/** New stories on the day after one whose stories were all made, when the plan makes fewer. */
export const mostWhenEarned = 2;

/** The most new stories any one day can make, when the plan makes `most`. */
export const mostAnyDay = (most: number) => Math.max(most, mostWhenEarned);

/** Whether the day before `on` made every new story it could. */
function madeAllDayBefore({ day, made, most }: DailyLimitValues, on: string): boolean {
  return made > 0 && made >= most && dayNumber(day) === dayNumber(on) - 1;
}

/** A day of a family's plan. */
interface PlanDay {
  readonly on: string;
  /** New stories the family's plan makes that day, before any earned the day before. */
  readonly most: number;
}

/** New stories the day `on` can make, counting any earned the day before. */
export function mostOn(limit: DailyLimitValues, { on, most }: PlanDay): number {
  let today = most;
  // Settled by the day's first story, which writes over the day before.
  if (limit.day === on) today = Math.max(limit.most, most);
  else if (madeAllDayBefore(limit, on)) today = mostAnyDay(most);
  return perDayWithin(limit, today);
}

/** The grown-up's pick, never above `most`. */
export function perDayWithin({ perDay }: Pick<DailyLimit, 'perDay'>, most: number): number {
  return Math.min(perDay ?? most, most);
}

/** New stories left on the day `on`, when the plan makes `most`. */
export function storiesLeft(limit: DailyLimitValues, planDay: PlanDay): number {
  return Math.max(0, mostOn(limit, planDay) - madeOn(limit, planDay.on));
}

/** What decides, beside the saved count, whether a story may be made. */
interface StoryDay extends PlanDay {
  /** Whether the family is trying Lullumi before signing up. */
  readonly trying: boolean;
}

/**
 * Why no new story may be made on the day `on`, if so. A family `trying`
 * Lullumi before signing up gets one free story, ever: `day` is empty only
 * before the first.
 */
export function whyNoStory(
  limit: DailyLimitValues,
  { on, most, trying }: StoryDay,
): 'sign-up' | 'all-made' | undefined {
  if (trying && limit.day !== '') return 'sign-up';
  return storiesLeft(limit, { on, most }) === 0 ? 'all-made' : undefined;
}

/** Whether a new story may be made, by what is saved now. */
export function storyIsLeft(by: StoryDay): boolean {
  return whyNoStory(savedLimit(), by) === undefined;
}

/**
 * Counts a story made on the day `on`. A `trying` family's free one only marks
 * the day, so signing up gives it that day's stories too.
 */
export function countStory({ on, most, trying }: StoryDay) {
  const limit = savedLimit();
  return saveLimit({
    ...limit,
    day: on,
    made: madeOn(limit, on) + (trying ? 0 : 1),
    most: mostOn(limit, { on, most }),
  });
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
