import { describe, expect, it } from '@jest/globals';

import stars from '@/stories/starter/night-the-stars-fell-down';

import { fitsInPairs } from './BookPages';

const version = { age: '8-9', level: 'challenging' } as const;

/** The story with this many words on every page. */
const withWords = (count: number) => ({
  ...stars,
  text: {
    ...stars.text,
    '8-9': {
      ...stars.text['8-9'],
      challenging: stars.scenes.map(() => Array(count).fill('word').join(' ')),
    },
  },
});

describe('fitsInPairs', () => {
  it('keeps a book with a lot of words on each page to one page at a time', () => {
    expect(fitsInPairs(withWords(45), version)).toBe(true);
    expect(fitsInPairs(withWords(150), version)).toBe(false);
  });
});
