import { DataProvider } from '@data-client/react';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ThemeRoot } from '@/theme/ThemeRoot';
import { ClickStars } from '@/ui/ClickStars';
import { Sky } from '@/ui/Sky';
import { SkyTimeProvider } from '@/ui/skyTime';

/** Screens are see-through, so the sky shows behind the pages that don't paint their own surface. */
const seeThrough = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function RootLayout() {
  return (
    <DataProvider>
      <GestureHandlerRootView style={styles.root}>
        <ThemeRoot>
          <SkyTimeProvider>
            <Sky />
            <ThemeProvider value={seeThrough}>
              {/* A slide would show both see-through screens side by side. */}
              <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
            </ThemeProvider>
          </SkyTimeProvider>
          <ClickStars />
        </ThemeRoot>
      </GestureHandlerRootView>
    </DataProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
