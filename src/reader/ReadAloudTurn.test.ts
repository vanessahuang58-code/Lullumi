import { describe, expect, it } from '@jest/globals';

import { trickiestWord } from './ReadAloudTurn';

describe('trickiestWord', () => {
  it('picks the longest new word and never the child’s name', () => {
    expect(trickiestWord('Zoë-Anne sees sparkling raindrops.', 'Zoë-Anne')).toBe('sparkling');
  });

  it('falls back to the longest word when none is new', () => {
    expect(trickiestWord('Zzyzx and the qwerty.', 'Arya')).toBe('qwerty');
  });
});
