import { describe, expect, it } from '@jest/globals';

import { books } from '@/reader/books';

import { stories } from './catalog';

describe('stories', () => {
  it('shelves the painted books first, in their own order, with their painted pages', () => {
    expect(stories.slice(0, books.length)).toMatchObject(
      books.map((book) => ({
        id: book.story.id,
        pages: book.pictures.length,
        cover: book.pictures[0],
      })),
    );
  });
});
