import { DataProvider } from '@data-client/react';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ModeRoot } from '@/modes/ModeRoot';

export default function RootLayout() {
  return (
    <DataProvider>
      <GestureHandlerRootView style={styles.root}>
        <ModeRoot>
          <Stack screenOptions={{ headerShown: false }} />
        </ModeRoot>
      </GestureHandlerRootView>
    </DataProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
