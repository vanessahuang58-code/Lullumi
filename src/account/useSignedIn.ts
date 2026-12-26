import { useDLE } from '@data-client/react';

import { useHydrated } from '@/ui/useHydrated';

import { getAccount } from './session';

/**
 * Whether a parent is signed in, for screens that show before it is known:
 * undefined until the page runs and the saved login is read. It changes as
 * soon as a parent signs in or out.
 */
export function useSignedIn(): boolean | undefined {
  // The build can't read a saved login, so the first render doesn't ask.
  const hydrated = useHydrated();
  return useDLE(getAccount, ...(hydrated ? [] : [null])).data?.signedIn;
}
