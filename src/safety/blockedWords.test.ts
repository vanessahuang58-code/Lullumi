import { describe, expect, it } from '@jest/globals';

import { findBlocked, isBlockedWord, removeBlocked } from './blockedWords';

describe('blocked words', () => {
  it('blocks rude, violent and grown-up words in every form', () => {
    for (const word of ['damn', 'kill', 'killing', 'beer', 'shitty', 'Stupid']) {
      expect(isBlockedWord(word)).toBe(true);
    }
  });

  it('lets innocent look-alikes through', () => {
    for (const word of ['skill', 'spice', 'butter', 'cockatoo', 'kinkajou', 'assemble', 'class']) {
      expect(isBlockedWord(word)).toBe(false);
    }
  });

  it('finds blocked words and phrases in a sentence', () => {
    expect(findBlocked('a stupid dragon with a gun')).toEqual(['stupid', 'gun']);
  });

  it('catches a phrase however its words are joined', () => {
    expect(findBlocked('a dragon who loves blue-waffle')).toContain('blue waffle');
    expect(removeBlocked('a dragon who loves blue-waffle!').text).toBe('a dragon who loves !');
  });

  it('takes blocked words out, and waits for a word still being typed', () => {
    expect(removeBlocked('a stupid dragon')).toEqual({ text: 'a dragon', removed: ['stupid'] });
    expect(removeBlocked('a dragon with a gu', { finished: false }).removed).toEqual([]);
    expect(removeBlocked('a dragon with a gun', { finished: false }).removed).toEqual([]);
    expect(removeBlocked('a dragon with a gun ', { finished: false }).removed).toEqual(['gun']);
  });
});
