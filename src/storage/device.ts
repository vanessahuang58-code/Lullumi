import { storageKey } from './key';

/**
 * What the browser's storage couldn't take, until the page closes. The iPhone
 * app has no browser storage yet, so there it holds everything.
 */
const memory = new Map<string, string>();

function read(key: string): string | null {
  // Saves the browser refused come first; anything else is read from the
  // browser every time, because another tab may have saved since.
  const kept = memory.get(key);
  if (kept !== undefined) return kept;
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
    if (!globalThis.localStorage) return;
    globalThis.localStorage.setItem(key, value);
    memory.delete(key);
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

/**
 * Saves that last only until the browser tab closes, such as a login a parent
 * asked us not to remember on a shared computer. Without a browser they last
 * until the app closes.
 */
export const forNow = {
  load(name: string): string | null {
    const key = storageKey(name);
    try {
      const kept = globalThis.sessionStorage?.getItem(key);
      if (kept != null) return kept;
    } catch {
      // Storage can be switched off (private browsing).
    }
    return forNowMemory.get(key) ?? null;
  },
  save(name: string, value: string): void {
    const key = storageKey(name);
    forNowMemory.set(key, value);
    try {
      if (!globalThis.sessionStorage) return;
      globalThis.sessionStorage.setItem(key, value);
      forNowMemory.delete(key);
    } catch {
      // Kept in memory above.
    }
  },
  forget(name: string): void {
    const key = storageKey(name);
    forNowMemory.delete(key);
    try {
      globalThis.sessionStorage?.removeItem(key);
    } catch {
      // Gone from memory above.
    }
  },
};

const forNowMemory = new Map<string, string>();
