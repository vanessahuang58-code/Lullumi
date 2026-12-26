import { useController } from '@data-client/react';
import { useEffect } from 'react';

import type { TimeOfDay } from '@/modes/time';

import { getRecordings, narrateAs, prepareNarration } from './recordedVoice';

/** Gets the list of recordings ready, so words on this screen can be said by the storyteller. */
export function useRecordings(): void {
  const ctrl = useController();
  useEffect(() => prepareNarration(() => ctrl.fetch(getRecordings)), [ctrl]);
}

/** The same, for a screen that says the child's name or reads as night does. */
export function useStoryteller(time: TimeOfDay, name: string): void {
  useRecordings();
  useEffect(() => {
    narrateAs({ time, name, page: 0, pages: 1 });
    // The next screen starts plain: by day, with no name.
    return () => narrateAs({ time: 'day', name: '', page: 0, pages: 1 });
  }, [time, name]);
}
