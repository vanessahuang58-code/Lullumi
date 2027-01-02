import { useSyncExternalStore } from 'react';

/**
 * Tells screens when the grown-up PIN, a forgotten-PIN trip or a fresh sign-in
 * changes, here or in another tab, so a screen left open underneath (reached
 * again with Back) shows what is true now.
 */
let version = 0;
const listeners = new Set<() => void>();

/** Call after saving or forgetting anything the PIN screens read. */
export function pinChanged(): void {
  version++;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  // Another tab saved something: one page-wide listener while any screen listens.
  if (listeners.size === 0) globalThis.addEventListener?.('storage', pinChanged);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) globalThis.removeEventListener?.('storage', pinChanged);
  };
}

/**
 * Draws the calling screen again whenever the PIN state changes. Screens that
 * read the PIN while drawing also opt out of the compiler's caching ("use no
 * memo"), since what they read lives outside React.
 */
export function usePinVersion(): number {
  return useSyncExternalStore(
    subscribe,
    () => version,
    () => version,
  );
}
