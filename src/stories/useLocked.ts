import { useSuspense } from '@data-client/react';

import { getReaderSettings } from '@/reader/settings';

import type { Story } from './catalog';
import { getSpookyBooks, isLocked } from './spooky';

/** Whether this child finds the book locked. Suspends while the saved grade loads. */
export function useLocked(story: Pick<Story, 'id' | 'spooky'>): boolean {
  const { grade } = useSuspense(getReaderSettings);
  const { opened } = useSuspense(getSpookyBooks);
  return isLocked(story, grade, opened);
}
