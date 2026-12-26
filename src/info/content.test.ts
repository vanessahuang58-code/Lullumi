import { describe, expect, it } from '@jest/globals';

import { stories } from '@/stories/catalog';

import { exampleBooks } from './content';

describe('example books', () => {
  it('are all on the shelf', () => {
    const shelf = new Set(stories.map((story) => story.id));
    expect(exampleBooks.filter((id) => !shelf.has(id))).toEqual([]);
  });
});
