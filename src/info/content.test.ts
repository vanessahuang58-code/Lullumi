import { describe, expect, it } from '@jest/globals';

import { heroBooks } from '@/heroes/books';
import { moodList, stories } from '@/stories/catalog';

import { starringBooks, worldBooks } from './content';

const byId = new Map(stories.map((story) => [story.id, story]));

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

describe('books that star the visitor', () => {
  it('are the one to try and every book drawn for it, all on the shelf', () => {
    const [toTry, ...drawn] = starringBooks;
    expect(toTry).toBe('sock-monster-who-wanted-a-pair');
    expect([...drawn].sort()).toEqual([...heroBooks.keys()].sort());
    expect(starringBooks.filter((id) => !byId.has(id))).toEqual([]);
  });
});
