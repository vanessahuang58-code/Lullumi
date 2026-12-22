import { describe, expect, it } from '@jest/globals';

import { DailyLimit, storiesLeft } from './dailyLimit';

describe('storiesLeft', () => {
  it('counts only the stories made today, never below none', () => {
    expect(storiesLeft({ perDay: 3, day: '2026-12-24', made: 2 }, '2026-12-24')).toBe(1);
    expect(storiesLeft({ perDay: 3, day: '2026-12-24', made: 2 }, '2026-12-25')).toBe(3);
    // A grown-up lowered the limit after some were made.
    expect(storiesLeft({ perDay: 1, day: '2026-12-24', made: 2 }, '2026-12-24')).toBe(0);
    expect(storiesLeft({ perDay: null, day: '2026-12-24', made: 40 }, '2026-12-24')).toBe(Infinity);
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
