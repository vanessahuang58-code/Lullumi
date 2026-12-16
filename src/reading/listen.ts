/**
 * The iPhone app can't hear a child read yet: it needs Apple's on-device
 * speech recognizer, which comes with the iPhone work. Until then the reader
 * uses a grown-up's "We read it!" tap.
 */

/** Whether this device can listen: now, after a one-time download, or not at all. */
export type Hearing = 'ready' | 'needs-download' | 'unavailable';

export interface ListenHandlers {
  /** Everything heard so far, updated as the child reads. */
  readonly onHeard: (transcript: string) => void;
  /** Listening stopped: the child paused, `stop` was called, or it failed. */
  readonly onEnd: (failed: boolean) => void;
}

/** Whether this device has on-device listening at all; `hearingSupport` gives the full answer. */
export function mightHear(): boolean {
  return false;
}

export async function hearingSupport(): Promise<Hearing> {
  return 'unavailable';
}

export async function prepareHearing(): Promise<boolean> {
  return false;
}

/** A listener that is running: `stop` ends it and reports, `cancel` ends it silently. */
export interface Listener {
  readonly stop: () => void;
  readonly cancel: () => void;
}

/** Starts listening. `onEnd` always comes later, never during this call. */
export function listen({ onEnd }: ListenHandlers): Listener {
  queueMicrotask(() => onEnd(true));
  return { stop: () => {}, cancel: () => {} };
}
