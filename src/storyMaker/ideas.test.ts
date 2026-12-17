import { describe, expect, it } from '@jest/globals';

import { readDictionary } from '@/words/dictionary';
import words from '@/words/dictionaryData';

import { readIdea } from './ideas';

const dictionary = readDictionary(words);

describe('reading an idea', () => {
  it('finds the friend, its name, what the child said about it, and the food', () => {
    const idea = readIdea('A dragon named Sparkle who loves pancakes', dictionary);
    expect(idea.friend).toMatchObject({
      kind: 'dragon',
      name: 'Sparkle',
      about: 'who loved pancakes',
    });
    expect(idea.foods).toEqual(['pancakes']);
  });

  it('knows words that are not on any ingredient list', () => {
    const idea = readIdea('a quokka who eats lasagna by a cliff', dictionary);
    expect(idea.friend?.kind).toBe('quokka');
    expect(idea.foods).toContain('lasagna');
    expect(idea.place?.at).toBe('near a cliff');
    expect(readIdea('a volcano', dictionary).place?.at).toBe('on a sleepy volcano island');
  });

  it('matches places and the kind of story the idea sounds like', () => {
    expect(readIdea('a trip to the beach', dictionary).place?.at).toBe('on a sunny beach');
    expect(readIdea('a rocket to the stars', dictionary).kindHint).toBe('galaxy');
    expect(readIdea('my bunny cannot sleep', dictionary).kindHint).toBe('bedtime');
  });

  it('drops blocked words before anything else', () => {
    const idea = readIdea('a stupid dragon', dictionary);
    expect(idea.removed).toEqual(['stupid']);
    expect(idea.heard).not.toContain('stupid');
  });
});
