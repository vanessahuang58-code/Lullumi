import { SilkProvider } from '@reactive/silk-native';
import { useEffect, type ReactNode } from 'react';

import { schemeSurfaces } from './palette';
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
  // The page behind the app (seen past short screens and when a phone
  // overscrolls) follows the device's look, so Night paints it too.
  useEffect(() => {
    if (!night) return;
    document.body.style.backgroundColor = schemeSurfaces.dark.surface;
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, [night]);
  return <SilkProvider theme={night ? themes.dark : webTheme.theme}>{children}</SilkProvider>;
}
