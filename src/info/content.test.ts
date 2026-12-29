import { describe, expect, it } from '@jest/globals';

import { moodList, stories } from '@/stories/catalog';

import { exampleBooks, worldBooks } from './content';

const byId = new Map(stories.map((story) => [story.id, story]));

describe('example books', () => {
  it('are all on the shelf', () => {
    expect(exampleBooks.filter((id) => !byId.has(id))).toEqual([]);
  });
});

describe("our world's books", () => {
  it.each(moodList)('are 10 to 12 different %s books, all on the shelf', (mood) => {
    const books = worldBooks[mood];
    expect(books.filter((id) => byId.get(id)?.mood !== mood)).toEqual([]);
    expect(new Set(books).size).toBe(books.length);
    expect(books.length).toBeGreaterThanOrEqual(10);
    expect(books.length).toBeLessThanOrEqual(12);
  });

  it.each(moodList)('have both short and long %s books', (mood) => {
    const lengths = worldBooks[mood].map((id) => byId.get(id)?.pages ?? 0);
    expect(Math.min(...lengths)).toBeLessThanOrEqual(10);
    expect(lengths.filter((pages) => pages >= 15).length).toBeGreaterThanOrEqual(4);
  });
});
