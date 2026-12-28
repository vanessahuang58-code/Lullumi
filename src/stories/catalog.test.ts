import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { allStories, isIllustrated, onlyIllustratedBooks, shelfBlurb, stories } from './catalog';

describe('stories', () => {
  it('shows a book only once every page has its picture, and loses none', () => {
    expect(isIllustrated({ id: 'night-the-stars-fell-down', pages: 10 })).toBe(true);
    expect(isIllustrated({ id: 'night-the-stars-fell-down', pages: 11 })).toBe(false);
    expect(isIllustrated({ id: 'sock-monster-who-wanted-a-pair', pages: 8 })).toBe(true);
    expect(isIllustrated({ id: 'night-bakery', pages: 10 })).toBe(false);
    expect(stories).toEqual(onlyIllustratedBooks ? allStories.filter(isIllustrated) : allStories);
    expect(allStories.length).toBeGreaterThan(900);
  });

  it('shelves the painted books first, each with its first page as the cover', () => {
    const first = allStories.slice(0, paintedPages.size);
    expect(first.map((story) => paintedPages.get(story.id)?.[0])).toEqual(
      first.map((story) => story.cover),
    );
  });
});

describe('shelfBlurb', () => {
  it('starts every sentence with a capital and leaves a pause in one alone', () => {
    expect(shelfBlurb('Up they go! {name} waves… and {name} hides. {name} naps.')).toBe(
      'Up they go! Your child waves… and your child hides. Your child naps.',
    );
  });
});
