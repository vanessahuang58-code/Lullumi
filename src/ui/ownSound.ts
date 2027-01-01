let last = -Infinity;

/** Tells that something starts to sound, or to listen, now: a tap that did it makes no tap sound. */
export function soundsNow(): void {
  last = Date.now();
}

/** Whether something did within the last moment. */
export function justSounded(): boolean {
  return Date.now() - last < 100;
}
