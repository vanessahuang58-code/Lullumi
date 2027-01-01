import { describe, expect, it } from '@jest/globals';

import { asksIfSleepy, dimAt, endsInTheDark, nightDepth, voiceAt } from './windDown';

describe('the gentle goodnight', () => {
  it('asks twice, after the two stories before the last, and never after the last', () => {
    const asks = (perNight: number) =>
      Array.from({ length: perNight }, (_, i) => i + 1).filter((finished) =>
        asksIfSleepy(finished, perNight),
      );
    expect(asks(1)).toEqual([]);
    expect(asks(2)).toEqual([1]);
    expect(asks(3)).toEqual([1, 2]);
    expect(asks(6)).toEqual([4, 5]);
  });

  it('goes dark only in the night’s last story, or in each when it never asks', () => {
    expect([0, 1, 2].map((before) => endsInTheDark(before, 3, true))).toEqual([false, false, true]);
    expect([0, 1, 2].map((before) => endsInTheDark(before, 3, false))).toEqual([true, true, true]);
    expect(endsInTheDark(0, 1, true)).toBe(true);
  });

  it('goes from the first page of the first story to the last page of the last', () => {
    expect(nightDepth({ before: 0, perNight: 3, page: 0, pages: 10 })).toBe(0);
    expect(nightDepth({ before: 1, perNight: 3, page: 0, pages: 10 })).toBeCloseTo(1 / 3);
    expect(nightDepth({ before: 2, perNight: 3, page: 9, pages: 10 })).toBe(1);
    // Past the last page, or more stories than allowed, it stays at the end.
    expect(nightDepth({ before: 4, perNight: 3, page: 12, pages: 10 })).toBe(1);
  });

  it('dims the pages only after the night is a third through, and never fully', () => {
    expect(dimAt(0)).toBe(0);
    expect(dimAt(1 / 3)).toBe(0);
    expect(dimAt(2 / 3)).toBeGreaterThan(0);
    expect(dimAt(1)).toBeLessThan(0.5);
  });

  it('turns the storyteller down a little by the end', () => {
    expect(voiceAt(0)).toBe(1);
    expect(voiceAt(1)).toBeCloseTo(0.8);
  });
});
