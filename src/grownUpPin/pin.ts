import { forget, loadSaved, save } from '@/storage/device';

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
}

const pinName = 'grown-up-pin';
/** Set when a signed-in parent forgot their PIN and is logging in again to pick a new one. */
const resetName = 'grown-up-pin-reset';

const ascii = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0) & 0xff);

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

function savedPin(): SavedPin | undefined {
  const saved = loadSaved<Partial<SavedPin>>(pinName);
  if (typeof saved?.salt !== 'string' || typeof saved.hash !== 'string') return undefined;
  return {
    salt: saved.salt,
    hash: saved.hash,
    wrong: Number.isInteger(saved.wrong) && saved.wrong! > 0 ? saved.wrong! : 0,
    waitUntil: typeof saved.waitUntil === 'number' ? saved.waitUntil : 0,
  };
}

/** Whether this device has a grown-up PIN. */
export const hasPin = () => savedPin() !== undefined;

/** True for exactly four digits. */
export const isPin = (pin: string) => new RegExp(`^[0-9]{${pinLength}}$`).test(pin);

/** Saves a new PIN in place of any old one, and ends any forgotten-PIN trip. */
export function setPin(pin: string): void {
  if (!isPin(pin)) throw new Error('A PIN is four digits.');
  const salt = newSalt();
  save(pinName, { salt, hash: scramble(pin, salt), wrong: 0, waitUntil: 0 } satisfies SavedPin);
  forget(resetName);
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
  if (!saved) return { ok: true };
  const waitMs = Math.max(0, saved.waitUntil - now);
  if (waitMs > 0) return { ok: false, triesLeft: 0, waitMs };
  if (scramble(pin, saved.salt) === saved.hash) {
    if (saved.wrong > 0 || saved.waitUntil > 0) save(pinName, { ...saved, wrong: 0, waitUntil: 0 });
    return { ok: true };
  }
  const wrong = saved.wrong + 1;
  const over = wrong - freeTries;
  const wait = over < 0 ? 0 : Math.min(firstWaitMs * 2 ** over, longestWaitMs);
  save(pinName, { ...saved, wrong, waitUntil: wait > 0 ? now + wait : 0 });
  return { ok: false, triesLeft: Math.max(0, freeTries - wrong), waitMs: wait };
}

/** Marks that a signed-in parent forgot their PIN: once they log in again, they pick a new one. */
export const startPinReset = () => save(resetName, true);

/** Whether a forgotten-PIN trip is waiting for its new PIN. */
export const resettingPin = () => loadSaved<boolean>(resetName) === true;

/** Removes the PIN and any trip, for tests. */
export function forgetPin(): void {
  forget(pinName);
  forget(resetName);
}

/** A wait in words, such as "30 seconds" or "2 minutes". */
export function waitInWords(ms: number): string {
  const seconds = Math.ceil(ms / 1000);
  if (seconds < 60) return `${seconds} second${seconds === 1 ? '' : 's'}`;
  const minutes = Math.ceil(seconds / 60);
  return `${minutes} minute${minutes === 1 ? '' : 's'}`;
}
