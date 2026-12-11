import { Surface } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

/** A scrolling screen on the theme's surface, its content in one centered column. */
export function Page({ children }: { readonly children: ReactNode }) {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>{children}</ScrollView>
    </Surface>
  );
}

/** Width of the column a page's content sits in. */
export const pageColumn = { width: '100%', maxWidth: 760 } as const;

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { alignItems: 'center', padding: 16, paddingBottom: 40 },
});
