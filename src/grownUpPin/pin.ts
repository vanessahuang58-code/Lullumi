import { signedInJustNow } from '@/account/freshSignIn';
import { forget, loadSaved, save } from '@/storage/device';

import { pinChanged } from './pinChanges';
import { sha256, toHex } from './sha256';

/**
 * The grown-up PIN: four digits a parent picks, asked before settings and
 * anything else little hands shouldn't change. Only a scrambled copy is kept,
 * on this device, never the digits themselves.
 */
export const pinLength = 4;

/** Wrong tries allowed before a wait. */
export const freeTries = 5;
/** The first wait; each wrong try after it doubles the wait, up to `longestWaitMs`. */
const firstWaitMs = 30_000;
const longestWaitMs = 15 * 60_000;
/** How many times the PIN is scrambled over, so guessing from the saved copy is slow. */
const rounds = 2_000;

interface SavedPin {
  readonly salt: string;
  readonly hash: string;
  /** Wrong tries in a row. */
  readonly wrong: number;
  /** When typing may start again (ms since 1970); 0 for now. */
  readonly waitUntil: number;
  /**
   * A scrambled copy of the grown-up account's email it was made with (never
   * the email itself): only that login can replace it.
   */
  readonly owner?: string;
}

const pinName = 'grown-up-pin';
/** Set when a signed-in parent forgot their PIN and is logging in again to pick a new one. */
const resetName = 'grown-up-pin-reset';

const ascii = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0) & 0xff);
/** Text as UTF-8 bytes, with no TextEncoder needed. */
const utf8 = (text: string) =>
  ascii(
    encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (_, hex: string) =>
      String.fromCharCode(parseInt(hex, 16)),
    ),
  );

function scramble(pin: string, salt: string): string {
  let bytes: Uint8Array = ascii(`${salt}:${pin}`);
  for (let i = 0; i < rounds; i++) bytes = sha256(bytes);
  return toHex(bytes);
}

function newSalt(): string {
  const bytes = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return toHex(bytes);
}

/** The account's email, scrambled, so the device keeps no readable email with the PIN. */
const ownerKey = (email: string) =>
  toHex(sha256(utf8(`lullumi-pin-owner:${email.trim().toLowerCase()}`)));

function savedPin(): SavedPin | undefined {
  const saved = loadSaved<Partial<SavedPin>>(pinName);
  if (typeof saved?.salt !== 'string' || typeof saved.hash !== 'string') return undefined;
  return {
    salt: saved.salt,
    hash: saved.hash,
    // A preview copy saved the email itself: read it as its scrambled copy.
    ...(typeof saved.owner === 'string'
      ? { owner: saved.owner.includes('@') ? ownerKey(saved.owner) : saved.owner }
      : {}),
    wrong: Number.isInteger(saved.wrong) && saved.wrong! > 0 ? saved.wrong! : 0,
    waitUntil: typeof saved.waitUntil === 'number' ? saved.waitUntil : 0,
  };
}

/** Whether this device has a grown-up PIN. */
export const hasPin = () => savedPin() !== undefined;

/** True for exactly four digits. */
export const isPin = (pin: string) => new RegExp(`^[0-9]{${pinLength}}$`).test(pin);

/**
 * Saves a new PIN in place of any old one, and ends any forgotten-PIN trip.
 * `owner` is the email of the grown-up account signed in, if any.
 */
export function setPin(pin: string, owner?: string): void {
  if (!isPin(pin)) throw new Error('A PIN is four digits.');
  const salt = newSalt();
  // Changed with nobody signed in, it stays with the account that made it.
  const keptOwner = owner ? ownerKey(owner) : savedPin()?.owner;
  save(pinName, {
    salt,
    hash: scramble(pin, salt),
    wrong: 0,
    waitUntil: 0,
    ...(keptOwner ? { owner: keptOwner } : {}),
  } satisfies SavedPin);
  forget(resetName);
  pinChanged();
}

/** Whether the PIN was made by a signed-in grown-up account. */
export const pinHasOwner = () => savedPin()?.owner !== undefined;

/** Whether the PIN was made by the account with this email. */
export function pinOwnedBy(email: string | undefined): boolean {
  const owner = savedPin()?.owner;
  return owner !== undefined && email !== undefined && owner === ownerKey(email);
}

/**
 * Whether whoever is here may pick a new PIN without typing the old one: with
 * accounts open (`accounts`), only a grown-up (`email`) who signed in or typed
 * their password a moment ago, and, when the device has a PIN, only after
 * "Forgot" and with the account that made it.
 */
export function mayPickPin(
  accounts: boolean,
  email: string | undefined,
  now = Date.now(),
): boolean {
  if (!hasPin()) return !accounts || signedInJustNow(email, now);
  const since = resetStartedAt(now);
  // After Forgot, only a sign-in or password typed since then counts.
  if (since === undefined || (accounts && !signedInJustNow(email, now, since))) return false;
  return !pinHasOwner() || pinOwnedBy(email);
}

/** How long, in ms, before another try is allowed; 0 when typing is open. */
export function waitLeft(now = Date.now()): number {
  return Math.max(0, (savedPin()?.waitUntil ?? 0) - now);
}

export type PinCheck =
  | { readonly ok: true }
  | { readonly ok: false; readonly triesLeft: number; readonly waitMs: number };

/**
 * Checks a typed PIN. Wrong tries count on this device, even after the page
 * reloads; after `freeTries` of them each one starts a wait that grows.
 */
export function checkPin(pin: string, now = Date.now()): PinCheck {
  const saved = savedPin();
  // No PIN to match (it went away in another tab): nothing opens.
  if (!saved) return { ok: false, triesLeft: freeTries, waitMs: 0 };
  const waitMs = Math.max(0, saved.waitUntil - now);
  if (waitMs > 0) return { ok: false, triesLeft: 0, waitMs };
  if (scramble(pin, saved.salt) === saved.hash) {
    if (saved.wrong > 0 || saved.waitUntil > 0) save(pinName, { ...saved, wrong: 0, waitUntil: 0 });
    // Remembered after all: no new PIN is waiting.
    forget(resetName);
    pinChanged();
    return { ok: true };
  }
  const wrong = saved.wrong + 1;
  const over = wrong - freeTries;
  const wait = over < 0 ? 0 : Math.min(firstWaitMs * 2 ** over, longestWaitMs);
  save(pinName, { ...saved, wrong, waitUntil: wait > 0 ? now + wait : 0 });
  return { ok: false, triesLeft: Math.max(0, freeTries - wrong), waitMs: wait };
}

/** How long a forgotten-PIN trip waits for the grown-up to show it's them. */
const resetLife = 60 * 60 * 1000;

/** Marks that the grown-up forgot their PIN: once they show it's them, they pick a new one. */
export function startPinReset(now = Date.now()): void {
  save(resetName, now);
  pinChanged();
}

/** When the forgotten-PIN trip began, if one is waiting (for up to an hour). */
function resetStartedAt(now = Date.now()): number | undefined {
  const at = loadSaved<unknown>(resetName);
  return typeof at === 'number' && now - at >= 0 && now - at < resetLife ? at : undefined;
}

/** Whether a forgotten-PIN trip is waiting for its new PIN. */
export const resettingPin = (now = Date.now()) => resetStartedAt(now) !== undefined;

/** Removes the PIN and any trip, when its account is deleted (and in tests). */
export function forgetPin(): void {
  forget(pinName);
  forget(resetName);
  pinChanged();
}
