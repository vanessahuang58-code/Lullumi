import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { onBothShelves } from './bothShelves';
import {
  allStories,
  isIllustrated,
  moodsOf,
  onlyIllustratedBooks,
  shelfBlurb,
  stories,
} from './catalog';
import { heldBack } from './heldBack';

describe('stories', () => {
  it('shows a book only once every page has its picture, and loses none', () => {
    expect(isIllustrated({ id: 'night-the-stars-fell-down', pages: 10 })).toBe(true);
    expect(isIllustrated({ id: 'night-the-stars-fell-down', pages: 11 })).toBe(false);
    expect(isIllustrated({ id: 'sock-monster-who-wanted-a-pair', pages: 8 })).toBe(true);
    expect(isIllustrated({ id: 'night-bakery', pages: 10 })).toBe(false);
    const shown = allStories.filter((story) => isIllustrated(story) && !heldBack.has(story.id));
    expect(stories).toEqual(onlyIllustratedBooks ? shown : allStories);
    expect(allStories.length).toBeGreaterThan(900);
  });

  it('holds back only books that are in the app', () => {
    const known = new Set(allStories.map((story) => story.id));
    expect([...heldBack].filter((id) => !known.has(id))).toEqual([]);
  });

  it('shelves the painted books first, each with its first page as the cover', () => {
    const first = allStories.slice(0, paintedPages.size);
    expect(first.map((story) => paintedPages.get(story.id)?.[0])).toEqual(
      first.map((story) => story.cover),
    );
  });

  it('offers every book listed for both times by day and at bedtime', () => {
    const both = allStories.filter((story) => moodsOf(story).length === 2);
    expect(both.map((story) => story.id).sort()).toEqual([...onBothShelves].sort());
    // The list is only for daytime books that also suit the evening.
    expect(both.filter((story) => story.mood !== 'daytime')).toEqual([]);
  });
});

describe('shelfBlurb', () => {
  it('starts every sentence with a capital and leaves a pause in one alone', () => {
    expect(shelfBlurb('Up they go! {name} waves… and {name} hides. {name} naps.')).toBe(
      'Up they go! Your child waves… and your child hides. Your child naps.',
    );
  });
});
