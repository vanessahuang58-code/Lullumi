import { storageKey } from './key';

/**
 * Where saved data lives: the browser's storage on the web. The iPhone app has
 * no browser storage yet, so there it lasts until the app closes.
 */
const memory = new Map<string, string>();

function read(key: string): string | null {
  // This visit's own saves first: they are here even when the browser refused them.
  const saved = memory.get(key);
  if (saved !== undefined) return saved;
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    // Storage can be switched off (private browsing).
    return null;
  }
}

function write(key: string, value: string): void {
  memory.set(key, value);
  try {
    globalThis.localStorage?.setItem(key, value);
  } catch {
    // Kept in memory above.
  }
}

/** The value saved under `name`, or undefined when there is none or it can't be read. */
export function loadSaved<T>(name: string): T | undefined {
  const raw = read(storageKey(name));
  if (raw === null) return undefined;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

export function save(name: string, value: unknown): void {
  write(storageKey(name), JSON.stringify(value));
}

/** Removes what is saved under `name`. */
export function forget(name: string): void {
  const key = storageKey(name);
  memory.delete(key);
  try {
    globalThis.localStorage?.removeItem(key);
  } catch {
    // Storage can be switched off (private browsing); the copy in memory is gone above.
  }
}
