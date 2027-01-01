import type { ReactNode } from 'react';

import type { PuffLook } from './puffLook';

/** Draws the words in `children` as puffy clay. Only browsers can yet; elsewhere they show as they are. */
export function Puffy({ children }: { readonly look: PuffLook; readonly children: ReactNode }) {
  return children;
}
