import { Surface } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { SideMenu } from './SideMenu';

/** A scrolling screen on the theme's surface, its content in one centered column. */
export function Page({ children }: { readonly children: ReactNode }) {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <Column>{children}</Column>
    </Surface>
  );
}

/**
 * A scrolling screen on the slowly changing sky, with the side menu at its
 * edge. Text belongs on `Glass`: the sky behind it can be dark or light.
 */
export function SkyPage({ children }: { readonly children: ReactNode }) {
  return (
    <View style={styles.page}>
      <Column>{children}</Column>
      <SideMenu />
    </View>
  );
}

/** The same sky and menu for a page made of `Band`s, which reach the screen's edges. */
export function BandPage({ children }: { readonly children: ReactNode }) {
  return (
    <View style={styles.page}>
      <ScrollView>{children}</ScrollView>
      <SideMenu />
    </View>
  );
}

function Column({ children }: { readonly children: ReactNode }) {
  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.column}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  column: { width: '100%', maxWidth: 760 },
});
