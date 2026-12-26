import { describe, expect, it } from '@jest/globals';

import { DailyLimit, storiesLeft, whyNoStory } from './dailyLimit';

describe('storiesLeft', () => {
  it('counts only the stories made today, never below none', () => {
    expect(storiesLeft({ perDay: 3, day: '2026-12-24', made: 2 }, '2026-12-24')).toBe(1);
    expect(storiesLeft({ perDay: 3, day: '2026-12-24', made: 2 }, '2026-12-25')).toBe(3);
    // A grown-up lowered the limit after some were made.
    expect(storiesLeft({ perDay: 1, day: '2026-12-24', made: 2 }, '2026-12-24')).toBe(0);
    expect(storiesLeft({ perDay: null, day: '2026-12-24', made: 40 }, '2026-12-24')).toBe(Infinity);
  });
});

describe('whyNoStory', () => {
  const made = (count: number) =>
    ({ perDay: 3, day: count ? '2026-12-24' : '', made: count }) as const;

  it('stops a family trying Lullumi after one story, on later days too', () => {
    expect(whyNoStory(made(0), { on: '2026-12-24', trying: true })).toBeUndefined();
    expect(whyNoStory(made(1), { on: '2026-12-24', trying: true })).toBe('sign-up');
    expect(whyNoStory(made(1), { on: '2026-12-25', trying: true })).toBe('sign-up');
  });

  it('goes by the day’s limit for everyone else', () => {
    expect(whyNoStory(made(2), { on: '2026-12-24', trying: false })).toBeUndefined();
    expect(whyNoStory(made(3), { on: '2026-12-24', trying: false })).toBe('all-made');
    expect(whyNoStory(made(3), { on: '2026-12-25', trying: false })).toBeUndefined();
  });
});

describe('DailyLimit', () => {
  it('goes back to three a day when what is saved can’t be read', () => {
    const fresh = { id: 'daily-limit' as const, perDay: 3, day: '', made: 0 };
    expect(DailyLimit.process({})).toEqual(fresh);
    expect(DailyLimit.process({ perDay: 'lots', day: 4, made: -1 } as object)).toEqual(fresh);
    expect(DailyLimit.process({ ...fresh, perDay: null })).toEqual({ ...fresh, perDay: null });
  });
});
