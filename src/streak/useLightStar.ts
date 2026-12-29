import { useController } from '@data-client/react';

import { useSignedIn } from '@/account/useSignedIn';
import { today } from '@/family/days';

import { lightStar } from './streak';
import { streakOn } from './streakOn';

/** Lights today's star when a book is finished, for a signed-in family. */
export function useLightStar(): () => void {
  const ctrl = useController();
  const signedIn = useSignedIn();
  return () => {
    if (streakOn && signedIn) void ctrl.fetch(lightStar, { on: today() });
  };
}
