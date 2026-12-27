import { useController } from '@data-client/react';
import { useEffect, useLayoutEffect } from 'react';

import type { TimeOfDay } from '@/modes/time';

import { getRecordings, narrateAs, prepareNarration } from './recordedVoice';

/** Gets the list of recordings ready, so words on this screen can be said by the storyteller. */
export function useRecordings(): void {
  const ctrl = useController();
  useEffect(() => prepareNarration(() => ctrl.fetch(getRecordings)), [ctrl]);
}

/** The same, for a screen that says the child's name or reads as night does. */
export function useStoryteller(time: TimeOfDay, name: string, nameSound?: string): void {
  useRecordings();
  // Before a page inside this screen says which one it is, in an effect of its own.
  useLayoutEffect(() => {
    narrateAs({ time, name, nameSound, page: 0, pages: 1 });
    return () => narrateAs();
  }, [time, name, nameSound]);
}
