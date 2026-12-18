import { describe, expect, it, jest } from '@jest/globals';

import { coverArt } from '@/stories/coverArt';
import { starterStories } from '@/stories/starter';

import { library } from '@/stories/library';

import { BookLoadError, books, clockFaces, loadBook } from './books';

jest.mock('@/stories/library');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');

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

  it('says which book could not download, and why', async () => {
    mockLoad.fails = 1;
    const failed = loadBook('night-bakery');
    await expect(failed).rejects.toBeInstanceOf(BookLoadError);
    await expect(failed).rejects.toMatchObject({ book: 'night-bakery', cause: expect.any(Error) });
  });

  it('puts every painted book on the shelf', () => {
    const shelf = new Set(library.map((entry) => entry.id));
    for (const book of books) expect(shelf.has(book.story.id)).toBe(true);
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
