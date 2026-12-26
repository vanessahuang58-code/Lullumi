import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { stories } from './catalog';

describe('stories', () => {
  it('shelves the painted books first, each with its first page as the cover', () => {
    const first = stories.slice(0, paintedPages.size);
    expect(first.map((story) => paintedPages.get(story.id)?.[0])).toEqual(
      first.map((story) => story.cover),
    );
  });
});
