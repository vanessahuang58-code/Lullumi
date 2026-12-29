import { describe, expect, it, jest } from '@jest/globals';

import { extraStories, starsInWords } from './stars';

// The stars' own tests: families don't see them yet.
jest.mock('@/storyMaker/starsOn', () => ({ starsOn: true }));

describe('extraStories', () => {
  it('gives one more on every fifth day', () => {
    const extras = Array.from({ length: 11 }, (_, i) => extraStories(i + 1));
    expect(extras).toEqual([0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]);
  });
});

describe('starsInWords', () => {
  it('lights a star a day, then starts a new set', () => {
    expect(starsInWords(4)).toContain('★★★★☆ 4 of 5');
    expect(starsInWords(5)).toContain('extra story today');
    expect(starsInWords(6)).toContain('★☆☆☆☆ 1 of 5');
  });
});
