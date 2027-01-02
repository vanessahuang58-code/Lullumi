import { loadSaved } from '@/storage/device';

import { hasPin, resettingPin } from './pin';

/**
 * Where a parent goes once signed in, on the way to `next`: setup, when this
 * device hasn't finished setup yet (it picks the PIN too), else the PIN page
 * when the device has no PIN or the parent forgot it, else `next`.
 */
export function afterSignIn(next: string): string {
  // Setup and the PIN page pick the PIN themselves.
  if (next.startsWith('/welcome') || next.startsWith('/grown-up-pin')) return next;
  // A name typed on a book's cover alone doesn't count: only setup finished.
  if (loadSaved<{ done?: unknown }>('family')?.done !== true) return '/welcome?from=account';
  if (!hasPin() || resettingPin()) return `/grown-up-pin?next=${encodeURIComponent(next)}`;
  return next;
}
