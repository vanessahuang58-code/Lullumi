import { useController } from '@data-client/react';
import { useState } from 'react';

import { useSignedIn } from '@/account/useSignedIn';
import { today } from '@/family/days';

import { lightStar, savedStreak } from './streak';
import { streakOn } from './streakOn';

/**
 * Lights today's star when a book is finished, for a signed-in family. `lit` is how
 * many shine once this book lit one, and undefined when it lit none.
 */
export function useLightStar() {
  const ctrl = useController();
  const signedIn = useSignedIn();
  const [lit, setLit] = useState<number>();
  async function light() {
    setLit(undefined);
    if (!streakOn || !signedIn) return;
    const { day } = savedStreak();
    const { streak } = await ctrl.fetch(lightStar, { on: today() });
    if (streak.day !== day) setLit(streak.lit);
  }
  return { lit, light };
}
