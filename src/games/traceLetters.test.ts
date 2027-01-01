import { describe, expect, it } from '@jest/globals';

import { roundLength } from './rounds';
import { traceLetters, traceRound } from './traceLetters';

describe('Star Trace letters', () => {
  it('has enough letters for a round, each with stars inside the box', () => {
    expect(traceLetters.length).toBeGreaterThanOrEqual(roundLength);
    for (const letter of traceLetters) {
      expect(letter.strokes.length).toBeGreaterThan(0);
      for (const [x, y] of letter.strokes.flat()) {
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x).toBeLessThanOrEqual(100);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(100);
      }
    }
  });

  it('starts with the first sounds children learn', () => {
    expect(traceLetters.slice(0, 6).map((letter) => letter.sound.letters)).toEqual([
      's',
      'a',
      't',
      'p',
      'i',
      'n',
    ]);
  });

  it('traces each letter of a round once', () => {
    const round = traceRound();
    expect(new Set(round.map((letter) => letter.sound.letters)).size).toBe(roundLength);
  });
});
