import { describe, expect, it } from '@jest/globals';

import { readDictionary } from './dictionary';
import words from './dictionaryData';

const dictionary = readDictionary(words);

describe('dictionary', () => {
  it('knows about 165,000 English words', () => {
    expect(dictionary.size).toBeGreaterThan(160_000);
  });

  it('knows each word’s school grade and what kind of word it is', () => {
    expect(dictionary.lookup('giraffe')).toEqual({ grade: 'K', kind: 'animal' });
    expect(dictionary.lookup('axolotl')).toEqual({ grade: '5', kind: 'animal' });
    expect(dictionary.lookup('Lasagna')?.kind).toBe('food');
    expect(dictionary.lookup('volcano')?.kind).toBe('nature');
    expect(dictionary.lookup('run')?.kind).toBe('verb');
  });

  it('leaves blocked words out', () => {
    expect(dictionary.lookup('damn')).toBeUndefined();
    expect(dictionary.lookup('murder')).toBeUndefined();
  });
});
