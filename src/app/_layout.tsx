import { DataProvider } from '@data-client/react';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { CountVisits } from '@/account/CountVisits';
import { ModeRoot } from '@/modes/ModeRoot';
import { Opening } from '@/opening/Opening';
import { ClickStars } from '@/ui/ClickStars';
import { HoldOpens } from '@/ui/HoldOpens';
import { Sky } from '@/ui/Sky';
import { TabTitle } from '@/ui/TabTitle';

/** Screens are see-through, so the sky shows behind the pages that don't paint their own surface. */
const seeThrough = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function RootLayout() {
  return (
    <DataProvider>
      <GestureHandlerRootView style={styles.root}>
        <ModeRoot>
          {/* It lies over everything, and comes first so a slow page can't show before it. */}
          <Opening />
          <TabTitle />
          <CountVisits />
          <Sky />
          <ThemeProvider value={seeThrough}>
            {/* A slide would show both see-through screens side by side. */}
            <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
          </ThemeProvider>
          <ClickStars />
          <HoldOpens />
        </ModeRoot>
      </GestureHandlerRootView>
    </DataProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
