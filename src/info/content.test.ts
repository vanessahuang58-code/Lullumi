import { describe, expect, it } from '@jest/globals';

import { heroBooks } from '@/heroes/books';
import { stories } from '@/stories/catalog';

import { exampleBooks, starringBooks } from './content';

const shelf = new Set(stories.map((story) => story.id));

describe('example books', () => {
  it('are all on the shelf', () => {
    expect(exampleBooks.filter((id) => !shelf.has(id))).toEqual([]);
  });
});

describe('books that star the visitor', () => {
  it('are the one to try and every book drawn for it, all on the shelf', () => {
    const [toTry, ...drawn] = starringBooks;
    expect(toTry).toBe('sock-monster-who-wanted-a-pair');
    expect([...drawn].sort()).toEqual([...heroBooks.keys()].sort());
    expect(starringBooks.filter((id) => !shelf.has(id))).toEqual([]);
  });
});
