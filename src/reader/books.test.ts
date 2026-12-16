import { describe, expect, it } from '@jest/globals';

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

  it('gives an unpainted book one picture per page and a sticker', () => {
    const book = findBook('night-bakery');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    expect(book?.sticker).toBeTruthy();
    expect(findBook('night-the-stars-fell-down')?.sticker).toBeUndefined();
  });
});
