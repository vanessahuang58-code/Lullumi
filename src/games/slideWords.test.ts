import { describe, expect, it } from '@jest/globals';

import { roundLength } from './rounds';
import { slideChoices, slideRound, soundsOf, wordFamilies } from './slideWords';

describe('Sound Slide words', () => {
  it('has a recorded sound for every letter of every word', () => {
    for (const family of wordFamilies) {
      for (const { word } of family)
        expect(
          soundsOf(word)
            .map((s) => s.letters)
            .join(''),
        ).toBe(word);
    }
  });

  it('makes each family share an ending, so only the first sound differs', () => {
    for (const family of wordFamilies) {
      expect(new Set(family.map(({ word }) => word.slice(1))).size).toBe(1);
      expect(family.length).toBeGreaterThanOrEqual(slideChoices);
    }
  });

  it('builds a round of different words with pictures from the same family', () => {
    for (let seed = 0; seed < 20; seed++) {
      let n = seed;
      const random = () => (n = (n * 9301 + 49297) % 233280) / 233280;
      const round = slideRound(random);
      expect(round).toHaveLength(roundLength);
      expect(new Set(round.map((q) => q.answer.word)).size).toBe(roundLength);
      for (const { answer, choices } of round) {
        expect(choices).toHaveLength(slideChoices);
        expect(choices).toContain(answer);
        expect(new Set(choices.map(({ word }) => word.slice(1)))).toEqual(
          new Set([answer.word.slice(1)]),
        );
      }
    }
  });
});
