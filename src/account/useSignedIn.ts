import { useDLE } from '@data-client/react';

import { useHydrated } from '@/ui/useHydrated';

import { getAccount, type Account } from './session';

/**
 * This device's account, for screens that show before it is known: undefined
 * until the page runs and the saved login is read. It changes as soon as a
 * parent signs in or out.
 */
export function useKnownAccount(): Account | undefined {
  // The build can't read a saved login, so the first render doesn't ask.
  const hydrated = useHydrated();
  return useDLE(getAccount, ...(hydrated ? [] : [null])).data;
}

/** Whether a parent is signed in; undefined until it is known. */
export function useSignedIn(): boolean | undefined {
  return useKnownAccount()?.signedIn;
}
