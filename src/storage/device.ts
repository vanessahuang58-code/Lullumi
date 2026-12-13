import { storageKey } from './key';

/**
 * Where saved data lives: the browser's storage on the web. The iPhone app has
 * no browser storage yet, so there it lasts until the app closes.
 */
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return globalThis.localStorage
      ? globalThis.localStorage.getItem(key)
      : (memory.get(key) ?? null);
  } catch {
    // Storage can be switched off (private browsing); nothing is saved then.
    return memory.get(key) ?? null;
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
