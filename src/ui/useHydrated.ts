import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False while the web's pre-rendered first paint hydrates, true after. Values
 * the build can't know (search params, saved data) wait for it, so the first
 * client render matches the exported page.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
