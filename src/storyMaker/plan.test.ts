import { describe, expect, it } from '@jest/globals';

import { planInWords, storiesPerDay, storyPlan } from './plan';

const { firstWeek, free, paid } = storiesPerDay;
/** An account made at noon on that day, by this device's clock. */
const madeOn = (year: number, month: number, date: number) => ({
  signedIn: true,
  createdAt: new Date(year, month - 1, date, 12).toISOString(),
});

describe('storyPlan', () => {
  it('gives a new account more for seven days, counting the day it was made', () => {
    const account = madeOn(2027, 2, 26);
    const week = { most: firstWeek, firstWeekThrough: 'March 4' };
    expect(storyPlan(account, '2027-2-26')).toEqual(week);
    expect(storyPlan(account, '2027-3-4')).toEqual(week);
    expect(storyPlan(account, '2027-3-5')).toEqual({ most: free });
  });

  it('starts the week of accounts made before launch on launch day', () => {
    const account = madeOn(2026, 12, 27);
    expect(storyPlan(account, '2026-12-28').most).toBe(firstWeek);
    expect(storyPlan(account, '2027-1-11').firstWeekThrough).toBe('January 11');
    expect(storyPlan(account, '2027-1-12')).toEqual({ most: free });
  });

  it('gives no first week without an account or its date', () => {
    expect(storyPlan({ signedIn: false, createdAt: '' }, '2027-2-1')).toEqual({ most: free });
    expect(storyPlan({ signedIn: true, createdAt: '' }, '2027-2-1')).toEqual({ most: free });
  });

  it('gives the paid plan its number, in the first week too', () => {
    expect(storyPlan(madeOn(2027, 2, 1), '2027-2-1', 'paid')).toEqual({ most: paid });
  });
});

describe('planInWords', () => {
  it('says what comes after the first week', () => {
    expect(planInWords({ most: 2, firstWeekThrough: 'March 4' })).toBe(
      `2 new stories a day through March 4, then ${free} a day.`,
    );
    expect(planInWords({ most: 1 })).toBe('1 new story a day.');
  });
});
