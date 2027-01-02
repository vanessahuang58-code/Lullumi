import { describe, expect, it } from '@jest/globals';

import { DailyLimit, storiesLeft, whyNoStory } from './dailyLimit';

describe('storiesLeft', () => {
  const made2 = { perDay: null, day: '2026-12-24', made: 2 };

  it('counts only the stories made today, never below none', () => {
    expect(storiesLeft(made2, { on: '2026-12-24', most: 3 })).toBe(1);
    expect(storiesLeft(made2, { on: '2026-12-25', most: 3 })).toBe(3);
    expect(storiesLeft(made2, { on: '2026-12-24', most: 1 })).toBe(0);
  });

  it('goes by a grown-up’s lower pick, never above the plan', () => {
    expect(storiesLeft({ ...made2, perDay: 1 }, { on: '2026-12-25', most: 3 })).toBe(1);
    expect(storiesLeft({ ...made2, perDay: 10 }, { on: '2026-12-25', most: 2 })).toBe(2);
  });
});

describe('whyNoStory', () => {
  const made = (count: number) => ({
    perDay: null,
    day: count ? '2026-12-24' : '',
    made: count,
  });
  const most = 2;

  it('stops a family trying Lullumi after one story, on later days too', () => {
    expect(whyNoStory(made(0), { on: '2026-12-24', most, trying: true })).toBeUndefined();
    expect(whyNoStory(made(1), { on: '2026-12-24', most, trying: true })).toBe('sign-up');
    expect(whyNoStory(made(1), { on: '2026-12-25', most, trying: true })).toBe('sign-up');
  });

  it('goes by the day’s limit for everyone else', () => {
    expect(whyNoStory(made(1), { on: '2026-12-24', most, trying: false })).toBeUndefined();
    expect(whyNoStory(made(2), { on: '2026-12-24', most, trying: false })).toBe('all-made');
    expect(whyNoStory(made(2), { on: '2026-12-25', most, trying: false })).toBeUndefined();
  });
});

describe('DailyLimit', () => {
  it('has no pick when what is saved can’t be read', () => {
    const fresh = { id: 'daily-limit' as const, perDay: null, day: '', made: 0 };
    expect(DailyLimit.process({})).toEqual(fresh);
    expect(DailyLimit.process({ perDay: 'lots', day: 4, made: -1 } as object)).toEqual(fresh);
    expect(DailyLimit.process({ ...fresh, perDay: 1 })).toEqual({ ...fresh, perDay: 1 });
  });
});
