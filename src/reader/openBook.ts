import { useSuspense } from '@data-client/react';
import type { Href } from 'expo-router';

import { allStories, type Story } from '@/stories/catalog';
import { onShelf } from '@/stories/MadeShelf';
import { getMadeStories } from '@/storyMaker/endpoints';

import { getBookmark, getOpenBook } from './settings';

/** A book the child is partway through. */
export interface LeftBook extends Story {
  /** The page to go on from, counted from 1. */
  readonly page: number;
  /** Opens the book at that page. */
  readonly href: Href;
  readonly optional: boolean;
}

/** The book the child is partway through, if there is one. */
export function useOpenBook(): LeftBook | undefined {
  const { book, optional } = useSuspense(getOpenBook);
  const page = useSuspense(getBookmark, book ? { book } : null)?.page ?? 0;
  const made = useSuspense(getMadeStories).find(({ id }) => id === book);
  const story = made ? onShelf(made) : allStories.find(({ id }) => id === book);
  if (!story || page === 0) return undefined;
  return {
    ...story,
    page: page + 1,
    optional,
    href: made
      ? { pathname: '/make', params: { story: book, resume: '1' } }
      : { pathname: '/read', params: { book, resume: '1' } },
  };
}
