/** What every platform's listener promises, whichever way it hears. */

/** Whether this device can listen: now, after a one-time download, or not at all. */
export type Hearing = 'ready' | 'needs-download' | 'unavailable';

export interface ListenHandlers {
  /** The microphone is on: any question about using it was answered. */
  readonly onStart?: () => void;
  /** Everything heard so far, updated as the child reads. */
  readonly onHeard: (transcript: string) => void;
  /** Listening stopped: the child paused, `stop` was called, or it failed. */
  readonly onEnd: (failed: boolean) => void;
}

/** A listener that is running: `stop` ends it and reports, `cancel` ends it silently. */
export interface Listener {
  readonly stop: () => void;
  readonly cancel: () => void;
}

/** A listener that couldn't start: it reports the failure later, as `listen` promises. */
export function deafListener(onEnd: ListenHandlers['onEnd']): Listener {
  queueMicrotask(() => onEnd(true));
  return { stop: () => {}, cancel: () => {} };
}
