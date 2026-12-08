import { SilkProvider } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { webTheme } from './web';

/** Web: one theme of CSS variables, so the pre-rendered page reads no scheme. */
export function ThemeRoot({ children }: { readonly children: ReactNode }) {
  return <SilkProvider theme={webTheme.theme}>{children}</SilkProvider>;
}
