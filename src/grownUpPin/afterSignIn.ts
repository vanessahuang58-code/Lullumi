import { loadSaved } from '@/storage/device';

import { hasPin, resettingPin } from './pin';

/**
 * Where a parent goes once signed in, on the way to `next`: setup, when this
 * device has no child's name yet (it picks the PIN too), else the PIN page
 * when the device has no PIN or the parent forgot it, else `next`.
 */
export function afterSignIn(next: string): string {
  if (next.startsWith('/welcome')) return next;
  const child = loadSaved<{ name?: unknown }>('reader-settings');
  if (typeof child?.name !== 'string' || child.name.trim() === '') return '/welcome?from=account';
  if (!hasPin() || resettingPin()) return `/grown-up-pin?next=${encodeURIComponent(next)}`;
  return next;
}
