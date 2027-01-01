import { describe, expect, it } from '@jest/globals';

import {
  afterRound,
  asksHowItFelt,
  difficulty,
  feel,
  finishBook,
  isPracticeWord,
  meetPage,
  starterCount,
  starterWords,
  topLevel,
  wordsAtLevel,
  type VocabValues,
} from './vocab';

const fresh: VocabValues = { met: [], booksRead: 0, askedAt: 0, level: null, wins: 0 };

describe('difficulty', () => {
  it('rises with beats and length', () => {
    expect(difficulty('cat')).toBe(0);
    expect(difficulty('rabbit')).toBeGreaterThan(difficulty('frog'));
    expect(difficulty('constellation')).toBeGreaterThan(difficulty('rabbit'));
    expect(difficulty('constellation')).toBeLessThanOrEqual(topLevel);
  });
});

describe('isPracticeWord', () => {
  it('keeps story words and leaves out names and sight words', () => {
    expect(isPracticeWord('whisper')).toBe(true);
    expect(isPracticeWord('lumi')).toBe(false);
    expect(isPracticeWord('the')).toBe(false);
  });
});

describe('meetPage', () => {
  it('counts each practice word on the page once, by its listed form', () => {
    const once = meetPage(fresh, 'Lumi whispered to the gentle, gentle moon.');
    expect(once.met).toEqual(
      expect.arrayContaining([
        { word: 'whisper', times: 1 },
        { word: 'gentle', times: 1 },
      ]),
    );
    expect(once.met.some((entry) => entry.word === 'lumi')).toBe(false);
    const twice = meetPage(once, 'A gentle wind.');
    expect(twice.met.find((entry) => entry.word === 'gentle')?.times).toBe(2);
  });

  it('returns the same vocab when the page has no practice words', () => {
    expect(meetPage(fresh, 'I see the.')).toBe(fresh);
  });
});

describe('how a book felt', () => {
  it('asks after every second finished book', () => {
    const one = finishBook(fresh);
    expect(asksHowItFelt(one)).toBe(false);
    const two = finishBook(one);
    expect(asksHowItFelt(two)).toBe(true);
    const answered = feel(two, 2, 'right');
    expect(asksHowItFelt(answered)).toBe(false);
    expect(asksHowItFelt(finishBook(finishBook(answered)))).toBe(true);
  });

  it('moves the level from the grade’s start: easy up, tricky down', () => {
    const start = feel(fresh, 2, 'right').level!;
    expect(feel(fresh, 2, 'easy').level).toBe(start + 1);
    expect(feel(fresh, 2, 'tricky').level).toBe(start - 1);
    expect(feel({ ...fresh, level: 0 }, 0, 'tricky').level).toBe(0);
  });
});

describe('afterRound', () => {
  it('brings harder words after two wins in a row', () => {
    const won = afterRound(fresh, 1, 5, 5);
    expect(won.wins).toBe(1);
    const again = afterRound(won, 1, 5, 5);
    expect(again.level).toBe(won.level! + 1);
    expect(again.wins).toBe(0);
  });

  it('eases back after a hard round, and a so-so round breaks the streak', () => {
    expect(afterRound({ ...fresh, level: 4 }, 3, 2, 5).level).toBe(3);
    expect(afterRound({ ...fresh, level: 4, wins: 1 }, 3, 4, 5)).toMatchObject({
      level: 4,
      wins: 0,
    });
  });
});

describe('starterWords', () => {
  const read = [
    'cat sun dog',
    'rabbit garden rocket kitten',
    'whisper gentle lantern meadow',
  ].reduce(meetPage, fresh);

  it('picks words near the child’s level from their books', () => {
    const level = 3;
    for (const word of wordsAtLevel(read, level)) {
      expect(Math.abs(difficulty(word) - level)).toBeLessThanOrEqual(1);
    }
  });

  it('fills the word stars up to ten without repeating saved words', () => {
    const bank = [{ word: 'rabbit', met: 2 }];
    const filled = starterWords({ ...read, level: 3 }, 2, bank);
    expect(filled[0]).toEqual(bank[0]);
    expect(filled.length).toBeLessThanOrEqual(starterCount);
    expect(new Set(filled.map((entry) => entry.word)).size).toBe(filled.length);
    expect(filled.length).toBeGreaterThan(1);
  });
});
