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
    expect(findBlocked('a dragon who loves blue-waffle')).toContain('blue-waffle');
    expect(removeBlocked('a dragon who loves blue-waffle!').text).toBe('a dragon who loves !');
  });

  it('sees blocked words with digits stuck on, and glued-together ones', () => {
    expect(findBlocked('a dragon named gun2')).toEqual(['gun']);
    expect(removeBlocked('a dragon named Stupid123 flew').text).toBe('a dragon named 123 flew');
    expect(findBlocked('2g1c')).toEqual(['2g1c']);
    expect(findBlocked('2 girls 1 cup')).toEqual(['2 girls 1 cup']);
  });

  it('sees a blocked word with its letters spread out, and leaves other single letters', () => {
    expect(removeBlocked('a dragon who likes k i l l ing').removed).toContain('k i l l');
    expect(removeBlocked('s.t.u.p.i.d dragon').text).toBe(' dragon');
    expect(removeBlocked('S h i t', { name: true }).text).toBe('');
    for (const text of ['a b c d e f g', 'J. R. R. Tolkien', 'I am 5 and a half', 'A J']) {
      expect(removeBlocked(text)).toEqual({ text, removed: [] });
      expect(removeBlocked(text, { name: true }).removed).toEqual([]);
    }
  });

  it('takes out a blocked word inside a blocked phrase once', () => {
    expect(removeBlocked('a bullet vibe dragon').text).toBe('a dragon');
  });

  it('takes blocked words out, and waits for a word still being typed', () => {
    expect(removeBlocked('a stupid dragon')).toEqual({ text: 'a dragon', removed: ['stupid'] });
    expect(removeBlocked('a dragon with a gu', { finished: false }).removed).toEqual([]);
    expect(removeBlocked('a dragon with a gun', { finished: false }).removed).toEqual([]);
    expect(removeBlocked('a dragon with a gun ', { finished: false }).removed).toEqual(['gun']);
  });

  it('keeps real first names in a name, and takes out whole blocked words only', () => {
    for (const name of [
      'Harshit',
      'Analise',
      'Fanny',
      'Virginia',
      'Gunner',
      'Mia Brandy',
      'Shital',
      'Porntip',
      'Wankhede',
    ]) {
      expect(removeBlocked(name, { name: true }).removed).toEqual([]);
    }
    expect(removeBlocked('Shitface', { name: true }).removed).toEqual(['shitface']);
    for (const rude of ['Fuckyou', 'Fuckoff', 'Shitfaced']) {
      expect(removeBlocked(rude, { name: true }).text).toBe('');
    }
    const cleaned = removeBlocked('Stupid Arya', { name: true });
    expect([cleaned.text.trim(), cleaned.removed]).toEqual(['Arya', ['stupid']]);
  });
});
