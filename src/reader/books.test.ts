import { describe, expect, it, jest } from '@jest/globals';

import { coverArt } from '@/stories/coverArt';
import { starterStories } from '@/stories/starter';

import { books, clockFaces, loadBook } from './books';

// Jest can't run the library's `import()`, so each story loads from the full list instead.
jest.mock('@/stories/library', () => {
  const { starterStories: stories } =
    jest.requireActual<typeof import('@/stories/starter')>('@/stories/starter');
  return {
    library: stories.map((story) => ({ id: story.id, load: async () => ({ default: story }) })),
  };
});

describe('clockFaces', () => {
  it('marks only pictures a book shows, with the face inside the picture', () => {
    const pictures = new Set(books.flatMap((book) => book.pictures));
    for (const [picture, face] of clockFaces) {
      expect(pictures.has(picture)).toBe(true);
      expect(face.x - face.radius).toBeGreaterThanOrEqual(0);
      expect(face.y - face.radius).toBeGreaterThanOrEqual(0);
      expect(face.x + face.radius).toBeLessThanOrEqual(1);
      expect(face.y + face.radius).toBeLessThanOrEqual(1);
    }
  });
});

describe('loadBook', () => {
  it('opens a painted book with its painted pages', async () => {
    expect(await loadBook(books[0]!.story.id)).toBe(books[0]);
  });

  it('shows an unpainted book its own drawn cover on every page', async () => {
    const book = await loadBook('night-bakery');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    expect(new Set(book?.pictures)).toEqual(new Set([coverArt['night-bakery']]));
  });

  it('finds no book for an id that is not on the shelf', async () => {
    expect(await loadBook('no-such-book')).toBeNull();
  });

  it('has a drawn cover for every unpainted story, and none left over', () => {
    const painted = new Set(books.map((book) => book.story.id));
    const unpainted = starterStories.filter((story) => !painted.has(story.id));
    expect(new Set(Object.keys(coverArt))).toEqual(new Set(unpainted.map((story) => story.id)));
  });
});
