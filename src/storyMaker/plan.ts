import type { Account } from '@/account/session';
import { dayOf } from '@/family/days';

/** What a family can be on. Nothing sells the paid plan yet. */
export type Plan = 'free' | 'paid';

/** Every family's plan, until there is a way to buy the other. */
const familyPlan: Plan = 'free';

/** The most new stories a day: a new account's first days, a free account after them, and the paid plan. */
export const storiesPerDay = { welcome: 2, free: 1, paid: 3 } as const;

/** How many days a new account makes more, counting the day it was made. */
export const welcomeDays = 5;

/** Launch day: accounts made before it start those days then. */
const welcomeBegins = '2027-1-5';

/** What a family's plan makes on one day. */
export interface StoryPlan {
  /** New stories, before an extra one that visits bring. */
  readonly most: number;
  /** The last day a new account makes more, such as "January 9", while that lasts. */
  readonly welcomeThrough?: string;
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
    const first = Math.max(dayNumber(dayOf(new Date(createdAt))), dayNumber(welcomeBegins));
    const last = first + welcomeDays - 1;
    if (dayNumber(on) <= last)
      return {
        most: storiesPerDay.welcome,
        welcomeThrough: monthAndDay.format(last * 86_400_000),
      };
  }
  return { most: storiesPerDay.free };
}

/** How many new stories a day the plan makes, in words, with what comes after a new account's first days. */
export function planInWords({ most, welcomeThrough }: StoryPlan): string {
  const perDay = `${most} new ${most === 1 ? 'story' : 'stories'} a day`;
  return welcomeThrough
    ? `${perDay} through ${welcomeThrough}, then ${storiesPerDay.free} a day.`
    : `${perDay}.`;
}
