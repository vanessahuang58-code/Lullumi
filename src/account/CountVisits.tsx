import { useController } from '@data-client/react';
import { useEffect } from 'react';

import { useToday } from '@/family/days';
import { starsOn } from '@/storyMaker/starsOn';

import { useSignedIn } from './useSignedIn';
import { countVisit } from './visits';

/** Counts each day a signed-in family has Lullumi open, whichever page they are on, for their stars. */
export function CountVisits() {
  // Not known in the build, so nothing there asks what day it is.
  return useSignedIn() && starsOn ? <CountToday /> : null;
}

function CountToday() {
  const ctrl = useController();
  const on = useToday();
  useEffect(() => {
    void ctrl.fetch(countVisit, { on });
  }, [ctrl, on]);
  return null;
}
