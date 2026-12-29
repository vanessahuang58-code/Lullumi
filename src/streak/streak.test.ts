import { beforeEach, describe, expect, it } from '@jest/globals';

import { getPrizes } from '@/prizes/prizes';
import { save } from '@/storage/device';

import { getStreak, lightStar, noticeOpen, savedStreak, shining, Streak } from './streak';

const day = (date: number) => `2027-1-${date}`;
/** Finishes a book on each of these days of January. */
const readOn = async (...dates: number[]) => {
  const lit: number[] = [];
  for (const date of dates) lit.push((await lightStar({ on: day(date) })).streak.lit!);
  return lit;
};

beforeEach(() => {
  save('streak', {});
  save('prizes', {});
});

describe('reading stars', () => {
  it('light one a day, then start a new sky, on and on', async () => {
    expect(await readOn(1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11)).toEqual([
      1, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1,
    ]);
  });

  it('bring a sticker on the third star, and a prize and an extra story on the fifth', async () => {
    await readOn(1, 2);
    expect(savedStreak().waiting).toEqual([]);
    await readOn(3, 3, 4);
    expect(savedStreak()).toMatchObject({ waiting: ['star'], extra: false });
    expect((await getPrizes()).waiting ?? []).toEqual([]);
    await readOn(5, 5);
    expect(savedStreak()).toMatchObject({ waiting: ['star'], extra: true });
    expect((await getPrizes()).waiting).toEqual(['streak']);
  });

  it('go on from the last gift after a missed day, without giving it again', async () => {
    expect(await readOn(1, 2, 4)).toEqual([1, 2, 1]);
    save('streak', {});
    expect(await readOn(1, 2, 3, 4, 6, 7)).toEqual([1, 2, 3, 4, 4, 5]);
    expect(savedStreak().waiting).toEqual(['star']);
    expect(await readOn(9)).toEqual([1]);
  });

  it('show a full sky for its own day only, and what is left after a missed one', () => {
    expect(shining({ day: day(5), lit: 5 }, day(5))).toBe(5);
    expect(shining({ day: day(5), lit: 5 }, day(6))).toBe(0);
    expect(shining({ day: day(4), lit: 4 }, day(5))).toBe(4);
    expect(shining({ day: day(4), lit: 4 }, day(6))).toBe(3);
    expect(shining({ day: day(2), lit: 2 }, day(4))).toBe(0);
    // The clock goes back a day, as on a trip west.
    expect(shining({ day: day(4), lit: 4 }, day(3))).toBe(4);
  });

  it('say which book lit one', async () => {
    expect((await lightStar({ on: day(1) })).streak.justLit).toBe(true);
    expect((await lightStar({ on: day(1) })).streak.justLit).toBe(false);
  });

  it('start over when what is saved can’t be read', () => {
    expect(Streak.process({ day: 4, lit: 9, waiting: 'x' } as object)).toMatchObject({
      day: '',
      lit: 0,
      waiting: [],
    });
  });
});

describe('coming back', () => {
  const openOn = async (date: number) => (await noticeOpen({ on: day(date) })).waiting;

  it('finds a present after three whole days away, at most once a week', async () => {
    await readOn(1);
    expect(await openOn(1)).toEqual([]);
    expect(await openOn(4)).toEqual([]);
    expect(await openOn(8)).toEqual(['welcome']);
    expect(await openOn(8)).toEqual(['welcome']);
    expect(await openOn(12)).toEqual(['welcome']);
    expect(await openOn(16)).toEqual(['welcome', 'welcome']);
  });

  it('gives nothing to a child who has never finished a book', async () => {
    await openOn(1);
    expect(await openOn(20)).toEqual([]);
    expect((await getStreak()).day).toBe('');
  });
});
