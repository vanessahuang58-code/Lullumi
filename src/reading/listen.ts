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

export async function hearingSupport(): Promise<Hearing> {
  return 'unavailable';
}

export async function prepareHearing(): Promise<boolean> {
  return false;
}

export function listen({ onEnd }: ListenHandlers): { readonly stop: () => void } {
  onEnd(true);
  return { stop: () => {} };
}
