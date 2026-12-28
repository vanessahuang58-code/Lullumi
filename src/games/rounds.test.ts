import { describe, expect, it } from '@jest/globals';

import { meanings } from '@/reading/meanings';

import { meaningWords, sayWords, sentences } from './content';
import {
  catchChoices,
  catchRound,
  meaningRound,
  roundLength,
  saidWord,
  sayRound,
  sentenceRound,
  sentenceWords,
  soundChoices,
  soundRound,
  starsFor,
} from './rounds';
import { shuffle } from './shuffle';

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
  it('says the first words of the practice pool', () => {
    expect(sayRound(sayWords[4])).toEqual(sayWords[4].slice(0, roundLength));
  });

  it('switches to the longer sentences at 3rd grade', () => {
    expect(sentenceRound(2, seeded()).every((s) => sentences.easy.includes(s))).toBe(true);
    expect(sentenceRound(3, seeded()).every((s) => sentences.harder.includes(s))).toBe(true);
  });

  it('has a story meaning for every Meaning Match word', () => {
    for (const words of Object.values(meaningWords)) {
      for (const word of words) expect(meanings[word]).toBeTruthy();
    }
  });

  it('offers the right meaning among the choices', () => {
    for (const question of meaningRound(meaningWords[5], seeded())) {
      expect(question.choices).toContain(question.answer);
    }
  });

  it('borrows everyday meanings when few words are given', () => {
    const round = meaningRound(['garden'], seeded());
    expect(round).toHaveLength(1);
    const words = round[0]!.choices.map((choice) => choice.word);
    expect(new Set(words).size).toBe(words.length);
    expect(words.length).toBeGreaterThan(2);
  });

  it('leaves words without a meaning out of Meaning Match', () => {
    const round = meaningRound([...meaningWords[4], 'zzyzx'], seeded());
    expect(round.some((q) => q.choices.some((c) => c.word === 'zzyzx'))).toBe(false);
  });

  it('puts the heard word among the Word Catch stars', () => {
    for (const question of catchRound(sayWords[2], seeded())) {
      expect(question.choices).toHaveLength(catchChoices);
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
