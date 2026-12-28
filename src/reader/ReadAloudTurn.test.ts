import { describe, expect, it } from '@jest/globals';

import { readResult, trickiestWord } from './ReadAloudTurn';

describe('trickiestWord', () => {
  it('picks the longest new word and never the child’s name', () => {
    expect(trickiestWord('Zoë-Anne sees sparkling raindrops.', 'Zoë-Anne')).toBe('sparkling');
  });

  it('skips every part of the name, unless the page is only the name', () => {
    expect(trickiestWord('Kate saw a lantern.', 'Mary-Kate')).toBe('lantern');
    expect(trickiestWord('Mary Ann!', 'Mary Ann')).toBe('mary');
  });

  it('falls back to the longest word when none is new', () => {
    expect(trickiestWord('Zzyzx and the qwerty.', 'Arya')).toBe('qwerty');
  });
});

describe('readResult', () => {
  const words = ['the', 'sparkling', 'river', 'sang'];

  it('asks again when nothing was heard', () => {
    expect(readResult(words, '  ', 'try').phase.at).toBe('ask');
  });

  it('passes a real try', () => {
    expect(readResult(words, 'the river', 'try').phase).toEqual({ at: 'passed' });
  });

  it('practises missed words, new words first, three at most', () => {
    const { heard, phase } = readResult(words, 'the', 'every');
    expect(heard).toEqual([true, false, false, false]);
    expect(phase).toEqual({ at: 'practice', words: ['sparkling', 'river', 'sang'], word: 0 });
  });
});
