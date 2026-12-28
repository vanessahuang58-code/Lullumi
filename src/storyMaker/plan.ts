import type { Account } from '@/account/session';

import { dayOf } from './dailyLimit';

/** What a family can be on. Nothing sells the paid plan yet. */
export type Plan = 'free' | 'paid';

/** Every family's plan, until there is a way to buy the other. */
const familyPlan: Plan = 'free';

/** The most new stories a day: a free account's first week, a free account after it, and the paid plan. */
export const storiesPerDay = { firstWeek: 2, free: 1, paid: 3 } as const;

const firstWeekDays = 7;

/** Launch day: accounts made before it start their first week then. */
const firstWeeksBegin = '2027-1-5';

/** What a family's plan makes on one day. */
export interface StoryPlan {
  readonly most: number;
  /** The last day of the first week, such as "January 11", while it lasts. */
  readonly firstWeekThrough?: string;
}

/** A day named as `dayOf` does, as a count of days, so days can be added and compared. */
function dayNumber(day: string): number {
  const [year = NaN, month = NaN, date = NaN] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date) / 86_400_000;
}

const monthAndDay = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

/** What the family with this account may make on the day `on`. */
export function storyPlan(
  { signedIn, createdAt }: Pick<Account, 'signedIn' | 'createdAt'>,
  on: string,
  plan: Plan = familyPlan,
): StoryPlan {
  if (plan === 'paid') return { most: storiesPerDay.paid };
  if (signedIn) {
    const first = Math.max(dayNumber(dayOf(new Date(createdAt))), dayNumber(firstWeeksBegin));
    const last = first + firstWeekDays - 1;
    if (dayNumber(on) <= last)
      return {
        most: storiesPerDay.firstWeek,
        firstWeekThrough: monthAndDay.format(last * 86_400_000),
      };
  }
  return { most: storiesPerDay.free };
}

/** How many new stories a day the plan makes, in words, with what comes after the first week. */
export function planInWords({ most, firstWeekThrough }: StoryPlan): string {
  const perDay = `${most} new ${most === 1 ? 'story' : 'stories'} a day`;
  return firstWeekThrough
    ? `${perDay} through ${firstWeekThrough}, then ${storiesPerDay.free} a day.`
    : `${perDay}.`;
}
