import { useCache, useFetch } from '@data-client/react';
import { Card } from '@reactive/silk-native';
import { Suspense, useState } from 'react';

import { getAvatarLook } from '@/avatar/look';
import { useTimeOfDay } from '@/modes/useMode';
import { useHydrated } from '@/ui/useHydrated';

import { MysteryPrize } from './MysteryPrize';
import { getPrizes, prizesLeft } from './prizes';

/**
 * Mystery boxes waiting on the home page by day: a prize earned at bedtime is
 * opened in the morning, so nights stay calm.
 */
export function PrizeShelf() {
  if (!usePrizeWaiting()) return null;
  return (
    <Card padding="4" radius="lg">
      <Suspense fallback={null}>
        <MysteryPrize />
      </Suspense>
    </Card>
  );
}

/** Whether a mystery box waits to be opened, by day only. It says yes until the page is left. */
export function usePrizeWaiting(): boolean {
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getPrizes, ...args);
  useFetch(getAvatarLook, ...args);
  const prizes = useCache(getPrizes, ...args);
  const look = useCache(getAvatarLook, ...args);
  const reason = prizes?.waiting[0];
  // A child who has won everything has nothing to open.
  const waits = !!(prizes && look && reason && prizesLeft(reason, prizes, look).length > 0);
  // Stays until the page is left, so the prize just opened doesn't vanish.
  const [shown, setShown] = useState(false);
  if (waits && !shown) setShown(true);
  return mode !== 'night' && (waits || shown);
}
