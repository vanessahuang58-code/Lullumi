import { describe, expect, it } from '@jest/globals';

import { coverArt } from '@/stories/coverArt';
import { starterStories } from '@/stories/starter';

import { allBooks, books, clockFaces, findBook } from './books';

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

describe('allBooks', () => {
  it('puts every starter story on the shelf once, painted books first', () => {
    expect(allBooks.slice(0, books.length)).toEqual(books);
    expect(new Set(allBooks.map((book) => book.story.id))).toEqual(
      new Set(starterStories.map((story) => story.id)),
    );
    expect(allBooks).toHaveLength(starterStories.length);
  });

  it('shows an unpainted book its own drawn cover on every page', () => {
    const book = findBook('night-bakery');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    expect(new Set(book?.pictures)).toEqual(new Set([coverArt['night-bakery']]));
  });

  it('has a drawn cover for every unpainted story, and none left over', () => {
    const painted = new Set(books.map((book) => book.story.id));
    const unpainted = starterStories.filter((story) => !painted.has(story.id));
    expect(new Set(Object.keys(coverArt))).toEqual(new Set(unpainted.map((story) => story.id)));
  });
});
