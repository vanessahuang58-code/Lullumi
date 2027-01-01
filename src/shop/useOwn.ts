import { useSuspense } from '@data-client/react';

import { getPrizes } from '@/prizes/prizes';

import { getShop } from './shop';

/** Everything the child has beyond the free choices: presents won, and things from the shop. */
export function useOwn(): readonly string[] {
  const { won } = useSuspense(getPrizes);
  const { bought } = useSuspense(getShop);
  return [...Object.keys(bought), ...won];
}
