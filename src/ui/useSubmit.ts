import { useRef, useState } from 'react';

/** What a screen says when `useSubmit`'s action failed. */
export const saveFailedMessage = 'That didn’t save. Please try again.';

/**
 * Runs `action` when a button is pressed, once at a time: presses while it
 * runs are ignored, and `busy` is true meanwhile so the button can show it.
 * When it fails, `failed` stays true until the next press, so the screen can
 * say so, and the error is logged.
 */
export function useSubmit(
  action: () => Promise<void>,
): [run: () => Promise<void>, busy: boolean, failed: boolean] {
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function run() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setFailed(false);
    try {
      await action();
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return [run, busy, failed];
}
