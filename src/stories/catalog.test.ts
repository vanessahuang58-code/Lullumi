import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { onBothShelves } from './bothShelves';
import { moodsOf, stories } from './catalog';

describe('stories', () => {
  it('shelves the painted books first, each with its first page as the cover', () => {
    const first = stories.slice(0, paintedPages.size);
    expect(first.map((story) => paintedPages.get(story.id)?.[0])).toEqual(
      first.map((story) => story.cover),
    );
  });

  it('offers every book listed for both times by day and at bedtime', () => {
    const both = stories.filter((story) => moodsOf(story).length === 2);
    expect(both.map((story) => story.id).sort()).toEqual([...onBothShelves].sort());
    // The list is only for daytime books that also suit the evening.
    expect(both.filter((story) => story.mood !== 'daytime')).toEqual([]);
  });
});
