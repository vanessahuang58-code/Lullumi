import { useSuspense } from '@data-client/react';

import { getReaderSettings } from '@/reader/settings';

import { getSpookyBooks, isLocked } from './spooky';

/** Tells which books, by id, this child finds locked. Suspends while the saved grade loads. */
export function useLocked(): (book: string) => boolean {
  const { grade } = useSuspense(getReaderSettings);
  const { opened } = useSuspense(getSpookyBooks);
  return (book) => isLocked(book, grade, opened);
}
