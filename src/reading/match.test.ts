import { describe, expect, it } from '@jest/globals';

import { heardWords, passes } from './match';

const page = ['arya', 'looks', 'out', 'the', 'window'];

describe('heardWords', () => {
  it('hears every word of a good read', () => {
    expect(heardWords(page, 'Arya looks out the window')).toEqual([true, true, true, true, true]);
  });

  it('forgives near misses, extra words and a skipped word', () => {
    expect(heardWords(page, 'aria um looks the windows')).toEqual([true, true, false, true, true]);
  });

  it('hears nothing from silence', () => {
    expect(heardWords(page, '')).toEqual([false, false, false, false, false]);
  });

  it('hears a hyphenated word said as two words, and numbers written as digits', () => {
    expect(heardWords(['brandnew', 'three', 'stars'], 'brand new 3 stars')).toEqual([
      true,
      true,
      true,
    ]);
  });

  it('hears names with letters beyond a to z', () => {
    expect(heardWords(['zoë', 'smiles'], 'Zoë smiles')).toEqual([true, true]);
  });

  it('does not take a short word for a different one', () => {
    expect(heardWords(['cat'], 'hat')).toEqual([false]);
  });
});

describe('passes', () => {
  const someHeard = [true, false, false, false, false];

  it('passes any real try at "a good try"', () => {
    expect(passes('try', someHeard, 'arya')).toBe(true);
    expect(passes('try', [false], 'mumble')).toBe(true);
    expect(passes('try', [false], '  ')).toBe(false);
  });

  it('needs most of the words at "close"', () => {
    expect(passes('close', someHeard, 'arya')).toBe(false);
    expect(passes('close', [true, true, true, true, false], 'x')).toBe(true);
  });

  it('needs every word at "every word"', () => {
    expect(passes('every', [true, true, true, true, false], 'x')).toBe(false);
    expect(passes('every', [true, true], 'x')).toBe(true);
  });
});

describe('heardWords with unusual words', () => {
  it('reads words that are also object property names', () => {
    expect(heardWords(['constructor', 'toString'.toLowerCase()], 'constructor tostring')).toEqual([
      true,
      true,
    ]);
  });
});
