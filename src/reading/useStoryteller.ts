import { useEffect, useLayoutEffect } from 'react';

import type { TimeOfDay } from '@/modes/time';

import { narrateAs, prepareNarration } from './recordedVoice';

/**
 * Gets ready to say `text` with the storyteller, so a tap plays it at once. It
 * may have `{name}` for the child's name.
 */
export function useRecordings(text: string): void {
  useEffect(() => void prepareNarration(text), [text]);
}

/** Has everything on this screen said with the child's name, and as the time of day calls for. */
export function useStoryteller(time: TimeOfDay, name: string): void {
  // Before a page inside this screen says which one it is, in an effect of its own.
  useLayoutEffect(() => {
    narrateAs({ time, name, page: 0, pages: 1 });
    return () => narrateAs();
  }, [time, name]);
}
