import { SilkProvider } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { themes } from './themes';
import { webTheme } from './web';

/**
 * Web: one theme of CSS variables, so the pre-rendered page reads no scheme.
 * Night mode, known only once the page runs, is always the night sky.
 */
export function ThemeRoot({
  night = false,
  children,
}: {
  readonly night?: boolean;
  readonly children: ReactNode;
}) {
  return <SilkProvider theme={night ? themes.dark : webTheme.theme}>{children}</SilkProvider>;
}
