import { describe, expect, it } from '@jest/globals';

import { sayWords } from './content';
import {
  meaningRound,
  roundLength,
  saidWord,
  sayRound,
  sentenceRound,
  sentenceWords,
  shuffle,
  soundChoices,
  soundRound,
  starsFor,
} from './rounds';

/** The same "random" numbers every run, so tests don't flicker. */
function seeded(seed = 7) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

describe('shuffle', () => {
  it('keeps every item', () => {
    const items = [1, 2, 3, 4, 5, 6];
    expect([...shuffle(items, seeded())].sort()).toEqual(items);
  });
});

describe('soundRound', () => {
  it('asks each sound once, with its letter among the bubbles', () => {
    const round = soundRound(1, seeded());
    expect(round).toHaveLength(roundLength);
    expect(new Set(round.map((q) => q.answer.letters)).size).toBe(roundLength);
    for (const question of round) {
      expect(question.choices).toHaveLength(soundChoices);
      expect(question.choices).toContain(question.answer);
      expect(new Set(question.choices).size).toBe(soundChoices);
    }
  });

  it('keeps kindergarten to single letters', () => {
    for (const question of soundRound(0, seeded(3))) {
      for (const choice of question.choices) expect(choice.letters).toHaveLength(1);
    }
  });
});

describe('saidWord', () => {
  it('needs the word itself, not something close', () => {
    expect(saidWord('rocket', 'rocket')).toBe(true);
    expect(saidWord('rocket', 'I said Rocket!')).toBe(true);
    expect(saidWord('rocket', 'pocket')).toBe(false);
    expect(saidWord('cat', '')).toBe(false);
  });
});

describe('rounds by grade', () => {
  it('uses the grade’s own words', () => {
    for (const word of sayRound(4, seeded())) expect(sayWords[4]).toContain(word);
  });

  it('gives longer sentences from 3rd grade', () => {
    const short = sentenceRound(1, seeded()).map((s) => sentenceWords(s).length);
    const long = sentenceRound(4, seeded()).map((s) => sentenceWords(s).length);
    expect(Math.max(...short)).toBeLessThan(Math.min(...long) + 3);
    expect(Math.min(...long)).toBeGreaterThanOrEqual(7);
  });

  it('offers the right meaning among the choices', () => {
    for (const question of meaningRound(5, seeded())) {
      expect(question.choices).toContain(question.answer);
    }
  });
});

describe('sentenceWords', () => {
  it('drops the full stop', () => {
    expect(sentenceWords('The cat can nap.')).toEqual(['The', 'cat', 'can', 'nap']);
  });
});

describe('starsFor', () => {
  it('always gives at least one star', () => {
    expect(starsFor(0)).toBe(1);
    expect(starsFor(4)).toBe(4);
  });
});
