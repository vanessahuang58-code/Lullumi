import { pinChanged } from '@/grownUpPin/pinChanges';
import { forNow } from '@/storage/device';

/** How long after signing in a grown-up may pick a grown-up PIN without proving it again. */
export const freshSignInMs = 15 * 60 * 1000;

const freshName = 'account.signedInAt';

/** Notes that the grown-up with `email` just signed in or typed their password, in this tab. */
export function noteSignIn(email: string, now = Date.now()): void {
  forNow.save(freshName, JSON.stringify({ email: email.trim().toLowerCase(), at: now }));
  pinChanged();
}

/** Forgets that note, when the grown-up logs out. */
export function forgetSignIn(): void {
  forNow.forget(freshName);
  pinChanged();
}

/**
 * Whether the grown-up with `email` signed in (or typed their password) in
 * this tab a moment ago, so it is them, not a child on a phone left signed in.
 * With `since`, the sign-in must also be no older than that time.
 */
export function signedInJustNow(email: string | undefined, now = Date.now(), since = 0): boolean {
  if (email === undefined) return false;
  try {
    const note = JSON.parse(forNow.load(freshName) ?? 'null') as { email?: unknown; at?: unknown };
    return (
      note?.email === email.trim().toLowerCase() &&
      typeof note.at === 'number' &&
      // Only a sign-in from after `since` (when Forgot was tapped, say) counts.
      note.at >= since &&
      now - note.at >= 0 &&
      now - note.at < freshSignInMs
    );
  } catch {
    return false;
  }
}
