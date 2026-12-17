import { useRef, useState } from 'react';

/**
 * Runs `action` when a button is pressed, once at a time: presses while it
 * runs are ignored, and `busy` is true meanwhile so the button can show it.
 * A failure is rethrown, so it isn't lost.
 */
export function useSubmit(action: () => Promise<void>): [run: () => Promise<void>, busy: boolean] {
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  async function run() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    try {
      await action();
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return [run, busy];
}
