import { DataProvider } from '@data-client/react';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ModeRoot } from '@/modes/ModeRoot';
import { NoticeOpen } from '@/streak/NoticeOpen';
import { ClickStars } from '@/ui/ClickStars';
import { HoldOpens } from '@/ui/HoldOpens';
import { Sky } from '@/ui/Sky';
import { TabTitle } from '@/ui/TabTitle';
import { TapSound } from '@/ui/TapSound';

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
          <TabTitle />
          <NoticeOpen />
          <Sky />
          <ThemeProvider value={seeThrough}>
            {/* A slide would show both see-through screens side by side. */}
            <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
          </ThemeProvider>
          <ClickStars />
          <HoldOpens />
          <TapSound />
        </ModeRoot>
      </GestureHandlerRootView>
    </DataProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
