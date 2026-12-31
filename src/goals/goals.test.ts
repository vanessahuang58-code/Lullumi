import { beforeEach, describe, expect, it } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { prizeThemes } from '@/avatar/prizeItems';
import { getPrizes, prizeKey, prizesLeft } from '@/prizes/prizes';
import { getStickers } from '@/stickers/stickers';
import { save } from '@/storage/device';
import { allStories } from '@/stories/catalog';

import { goalNow, goalRows } from './goalInfo';
import {
  checkGoals,
  cheerNext,
  finishReading,
  getGoals,
  Goals,
  goalsAfterBook,
  isAnimalBook,
  settle,
  weekOf,
  type GoalValues,
} from './goals';

const none = Goals.process({}) as unknown as GoalValues;
const nothing = { madeCharacter: false, madeStory: false, learned: [] };
const book = { story: 'a', shelf: 'magic', aloud: false, animal: false };

describe('weekOf', () => {
  it('starts weeks on Monday', () => {
    const sunday = new Date(2026, 11, 27, 23);
    expect(weekOf(sunday)).toBe(weekOf(new Date(2026, 11, 21)));
    expect(weekOf(new Date(2026, 11, 28))).not.toBe(weekOf(sunday));
  });
});

describe('small goals', () => {
  it('give one star a week each, however much is read', () => {
    let now = none;
    for (let i = 0; i < 5; i++) {
      now = goalsAfterBook(now, { ...book, story: `${i}`, aloud: true }, 'w1');
      now = settle(now, nothing, 'w1', 9).goals;
    }
    expect(now.stars).toBe(1);
    expect(goalNow(now, 'aloud', 'w1').done).toBe(true);
    expect(goalNow(now, 'aloud', 'w2').done).toBe(false);
    now = settle(goalsAfterBook(now, { ...book, aloud: true }, 'w2'), nothing, 'w2', 9).goals;
    expect(now.stars).toBe(2);
  });

  it('keep their place into the next week when not finished', () => {
    const { goals } = settle(none, { ...nothing, learned: ['moon', 'lantern'] }, 'w1', 9);
    expect(goalNow(goals, 'words', 'w2').at).toBe(2);
    const later = { ...nothing, learned: ['moon', 'lantern', 'comet'] };
    expect(settle(goals, later, 'w2', 9).news).toEqual([{ goal: 'words', gave: 'star' }]);
  });

  it('count a new kind of book, but not the very first book', () => {
    const first = goalsAfterBook(none, book, 'w1');
    expect(goalNow(first, 'kind', 'w1').at).toBe(0);
    expect(goalNow(goalsAfterBook(first, book, 'w1'), 'kind', 'w1').at).toBe(0);
    const other = goalsAfterBook(first, { ...book, shelf: 'robots' }, 'w1');
    expect(goalNow(other, 'kind', 'w1').at).toBe(1);
  });
});

describe('big goals', () => {
  it('give each present once, further apart each time', () => {
    let now = none;
    let presents = 0;
    for (let i = 0; i < 30; i++) {
      now = goalsAfterBook(now, { ...book, aloud: true }, 'w1');
      const paid = settle(now, nothing, 'w1', 99);
      now = paid.goals;
      presents += paid.presents;
    }
    // The first book, then 1, 5, 15 and 30 read out loud.
    expect(presents).toBe(5);
    expect(goalNow(now, 'aloudBooks', 'w1')).toMatchObject({ at: 30, of: 60, done: false });
  });

  it('give a star when no present is left to win', () => {
    const paid = settle(none, { ...nothing, madeCharacter: true, madeStory: true }, 'w1', 1);
    expect(paid.news.map(({ gave }) => gave)).toEqual(['present', 'star']);
    expect(paid.goals.stars).toBe(1);
  });
});

describe('goalRows', () => {
  const names = (now: GoalValues) => goalRows(now, 'w1').rows.map(({ goal }) => goal);

  it('puts a reached goal first until it is checked off, then moves the next ones up', () => {
    const { goals } = settle(none, { ...nothing, madeCharacter: true }, 'w1', 9);
    expect(goalRows(goals, 'w1').won).toMatchObject({ goal: 'character', gives: 'present' });
    expect(names(goals)).toEqual(['firstBook', 'words']);
    const seen = { ...goals, toCheer: [] };
    expect(goalRows(seen, 'w1').won).toBeUndefined();
    expect(names(seen)).toEqual(['firstBook', 'words', 'kind']);
  });

  it('names the step just finished, while the next step waits', () => {
    const read = goalsAfterBook(none, { ...book, aloud: true }, 'w1');
    const { goals } = settle(read, nothing, 'w1', 9);
    const toCheer = goals.toCheer.filter(({ goal }) => goal === 'aloudBooks');
    expect(goalRows({ ...goals, toCheer }, 'w1').won!.title).toBe('Read your first book out loud');
    expect(goalNow(goals, 'aloudBooks', 'w1').of).toBe(5);
  });

  it('shows a reached goal once when every goal is done', () => {
    const given = { character: 1, firstBook: 1, story: 1, aloudBooks: 6, animals: 2 };
    const week = { at: 0, doneIn: 'w1' };
    const toCheer = [{ goal: 'animals', gave: 'present', of: 40 }] as const;
    const all = { ...none, given, small: { words: week, kind: week, aloud: week }, toCheer };
    expect(names(all)).toEqual(['story', 'aloudBooks']);
  });
});

describe('cheerNext', () => {
  it('checks off one goal at a time, for good', async () => {
    const toCheer = [
      { goal: 'character', gave: 'present', of: 1 },
      { goal: 'firstBook', gave: 'present', of: 1 },
    ] as const;
    save('goals', { toCheer });
    await cheerNext();
    expect((await getGoals()).toCheer).toEqual([toCheer[1]]);
    await cheerNext();
    expect((await getGoals()).toCheer).toEqual([]);
  });
});

describe('finishing a book', () => {
  beforeEach(() => {
    for (const name of ['goals', 'stickers', 'prizes', 'word-bank']) save(name, {});
  });

  it('counts once toward stickers, presents and goals', async () => {
    const reading = { story: 'collected-clouds', pages: 7, aloudPages: 7, canHear: true };
    await finishReading.fetch(reading);
    await checkGoals.fetch();
    expect((await getStickers.fetch()).stickers).toHaveLength(2);
    const prizes = await getPrizes.fetch();
    expect(prizes.books).toBe(1);
    // The first book, and the first one read out loud.
    expect(prizes.waiting).toEqual(['goal', 'goal']);
  });

  it('gives one star for the tenth book when every present is won, once', async () => {
    const look = startingLook('girl');
    const won: string[] = [];
    const prizes = { books: 9, themes: [...prizeThemes], waiting: [], won };
    for (const prize of prizesLeft('goal', prizes, look)) won.push(prizeKey(prize));
    save('avatar-look', look);
    save('prizes', prizes);
    // Nothing but the tenth book is left to pay for.
    const given = { firstBook: 1 };
    save('goals', { big: given, given });
    const reading = { story: 'collected-clouds', pages: 7, aloudPages: 0, canHear: true };
    await finishReading.fetch(reading);
    const after = await getGoals.fetch();
    expect((await getPrizes.fetch()).waiting).toEqual([]);
    expect(after.stars).toBe(1);
    await checkGoals.fetch();
    expect((await getGoals.fetch()).stars).toBe(1);
  });
});

describe('isAnimalBook', () => {
  it('knows more than one of an animal, and not words that only look like it', () => {
    expect(isAnimalBook({ title: 'The Three Wolves' })).toBe(true);
    expect(isAnimalBook({ title: 'Two Foxes' })).toBe(true);
    expect(isAnimalBook({ title: 'First-Rate Kites', blurb: 'It rates ten.' })).toBe(false);
  });

  it('finds plenty of animal books, and leaves plenty out', () => {
    const animals = allStories.filter(isAnimalBook).length;
    expect(animals).toBeGreaterThan(100);
    expect(animals).toBeLessThan(allStories.length * 0.75);
  });
});
