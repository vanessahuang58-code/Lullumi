import { Suspense, type ReactNode } from 'react';

import { useHydrated } from './useHydrated';
import { Waiting } from './Waiting';

/**
 * Shows `children` once the page is running and their saved data has loaded.
 * The first render is pre-rendered, so nothing saved on the device is read
 * before then; a spinner shows meanwhile.
 */
export function Loaded({ children }: { readonly children: ReactNode }) {
  const hydrated = useHydrated();
  return hydrated ? <Suspense fallback={<Waiting />}>{children}</Suspense> : <Waiting />;
}
