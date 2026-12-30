import { useCache, useFetch } from '@data-client/react';
import { Card } from '@reactive/silk-native';
import { Suspense } from 'react';

import { getAvatarLook } from '@/avatar/look';
import { useTimeOfDay } from '@/modes/useMode';
import { useHydrated } from '@/ui/useHydrated';

import { MysteryPrize } from './MysteryPrize';
import { getPrizes, nextToOpen } from './prizes';

/** The mystery boxes, opened from the present that waits on the dashboard. */
export function PrizeShelf() {
  return (
    <Card padding="4" radius="lg">
      <Suspense fallback={null}>
        <MysteryPrize />
      </Suspense>
    </Card>
  );
}

/**
 * Whether a mystery box waits to be opened. A prize earned at bedtime is opened
 * in the morning, so nights stay calm; only the very first one shows at any
 * hour, so a child who makes a character in the evening gets the gift for it.
 */
export function usePrizeWaiting(): boolean {
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getPrizes, ...args);
  useFetch(getAvatarLook, ...args);
  const prizes = useCache(getPrizes, ...args);
  const look = useCache(getAvatarLook, ...args);
  if (!prizes || !look || !nextToOpen(prizes, look)) return false;
  return mode !== 'night' || prizes.won.length === 0;
}
