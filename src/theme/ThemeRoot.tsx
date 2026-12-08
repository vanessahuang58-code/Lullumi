import { SilkProvider } from '@reactive/silk-native';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { themes } from './themes';

/** Native: phones have no pre-rendered first paint, so read the scheme directly. */
export function ThemeRoot({ children }: { readonly children: ReactNode }) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return (
    <SilkProvider theme={themes[scheme]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      {children}
    </SilkProvider>
  );
}
