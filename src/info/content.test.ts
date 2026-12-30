import { describe, expect, it } from '@jest/globals';

import { heroBooks } from '@/heroes/books';
import { moodList, stories, type Mood } from '@/stories/catalog';
import { heldBack } from '@/stories/heldBack';

import { bookToTry, starringBooks, worldBooks, worldShelfSize } from './content';

const byId = new Map(stories.map((story) => [story.id, story]));

/** The books our world shows for `mood`, held back ones left out. */
const onShelf = (mood: Mood) =>
  worldBooks[mood].flatMap((id) => byId.get(id) ?? []).slice(0, worldShelfSize);

describe("our world's books", () => {
  it.each(moodList)('are 10 to 12 different %s books, all on the shelf', (mood) => {
    const books = worldBooks[mood];
    expect(new Set(books).size).toBe(books.length);
    expect(books.filter((id) => !byId.has(id) && !heldBack.has(id))).toEqual([]);
    const shown = onShelf(mood);
    expect(shown.filter((story) => story.mood !== mood)).toEqual([]);
    expect(shown.length).toBeGreaterThanOrEqual(10);
  });

  it.each(moodList)('have both short and long %s books', (mood) => {
    const lengths = onShelf(mood).map((story) => story.pages);
    expect(Math.min(...lengths)).toBeLessThanOrEqual(10);
    expect(lengths.filter((pages) => pages >= 15).length).toBeGreaterThanOrEqual(4);
  });
});

describe('books that star the visitor', () => {
  it('are the one to try and every book drawn for it, all on the shelf', () => {
    const drawn = starringBooks.filter((id) => id !== bookToTry);
    expect(starringBooks).toContain(bookToTry);
    expect(drawn.sort()).toEqual([...heroBooks.keys()].sort());
    expect(starringBooks.filter((id) => !byId.has(id) && !heldBack.has(id))).toEqual([]);
  });
});
