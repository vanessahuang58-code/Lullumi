import { Suspense, type ReactNode } from 'react';

import { useHydrated } from './useHydrated';
import { Waiting } from './Waiting';

/**
 * Shows `children` once the page is running and their saved data has loaded.
 * The first render is pre-rendered, so nothing saved on the device is read
 * before then; a spinner shows meanwhile.
 */
export function Loaded({
  children,
  text = 'Getting ready…',
}: {
  readonly children: ReactNode;
  /** The line under the spinner. */
  readonly text?: string;
}) {
  const hydrated = useHydrated();
  const waiting = <Waiting text={text} />;
  return hydrated ? <Suspense fallback={waiting}>{children}</Suspense> : waiting;
}
