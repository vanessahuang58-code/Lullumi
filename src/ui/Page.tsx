import { Surface } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

/** A scrolling screen on the theme's surface, its content in one centered column. */
export function Page({ children }: { readonly children: ReactNode }) {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.column}>{children}</View>
      </ScrollView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  column: { width: '100%', maxWidth: 760 },
});
