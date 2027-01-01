import { useEffect } from 'react';
import { AppState } from 'react-native';

import { forNow } from '@/storage/device';

/** Coming back after this long counts as opening the app again. */
const awayMs = 30 * 60_000;

// Kept outside the page, because some links load the whole site again.
const offeredName = 'keep-reading-offered';
const leftName = 'app-left-at';

/** Back in front, or loaded again: after long enough away the app counts as newly opened. */
function comeBack() {
  const left = forNow.load(leftName);
  if (left === null) return;
  forNow.forget(leftName);
  if (Date.now() - Number(left) >= awayMs) forNow.forget(offeredName);
}

/** True once each time the app is opened. */
export function takeOffer(): boolean {
  comeBack();
  if (forNow.load(offeredName) !== null) return false;
  forNow.save(offeredName, 'yes');
  return true;
}

/** Keeps track, on every page, of when the app was left. */
export function useOpenings() {
  useEffect(() => {
    comeBack();
    const watching = AppState.addEventListener('change', (state) => {
      if (state === 'active') comeBack();
      else if (forNow.load(leftName) === null) forNow.save(leftName, `${Date.now()}`);
    });
    return () => watching.remove();
  }, []);
}
