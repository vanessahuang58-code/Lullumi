import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { stories } from './catalog';

describe('stories', () => {
  it('shelves the painted books first, each with its first page as the cover', () => {
    const first = stories.slice(0, paintedPages.size);
    expect(new Map(first.map((story) => [story.id, story.cover]))).toEqual(
      new Map([...paintedPages].map(([id, pictures]) => [id, pictures[0]])),
    );
  });
});
