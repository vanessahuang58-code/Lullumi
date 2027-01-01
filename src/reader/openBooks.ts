import { useSuspense } from '@data-client/react';
import type { Href } from 'expo-router';

import { allStories, moodsOf, type Mood, type Story } from '@/stories/catalog';
import { onShelf } from '@/stories/MadeShelf';
import { getMadeStories } from '@/storyMaker/endpoints';

import { getOpenBooks } from './settings';

/** A book the child is partway through. */
export interface LeftBook extends Story {
  /** The page to go on from, counted from 1. */
  readonly page: number;
  /** Opens the book at that page. */
  readonly href: Href;
  readonly optional: boolean;
  /** The shelf it was read from. */
  readonly readAs: Mood;
}

/** The books the child is partway through, all or those of one mood, the last one read first. */
export function useOpenBooks(mood?: Mood): readonly LeftBook[] {
  const { books } = useSuspense(getOpenBooks);
  const madeStories = useSuspense(getMadeStories);
  return books.flatMap(({ book, page, optional, mood: readAs }) => {
    const made = madeStories.find(({ id }) => id === book);
    const story = made ? onShelf(made) : allStories.find(({ id }) => id === book);
    if (!story || (mood && !moodsOf(story).includes(mood))) return [];
    const href: Href = made
      ? { pathname: '/make', params: { story: book, resume: '1' } }
      : { pathname: '/read', params: { book, resume: '1' } };
    return [{ ...story, page: page + 1, optional, readAs: readAs ?? story.mood, href }];
  });
}
