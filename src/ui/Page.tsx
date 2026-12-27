import { Surface, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { MusicCorner } from '@/modes/MusicButton';
import { brand } from '@/theme/palette';

import { SideMenu } from './SideMenu';

/** A scrolling screen on the theme's surface, its content in one centered column. */
export function Page({
  children,
  pictureFirst = false,
}: {
  readonly children: ReactNode;
  /** Opens with a picture, which may run under the music button. */
  readonly pictureFirst?: boolean;
}) {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView>
        <Column underCorner={pictureFirst}>{children}</Column>
        <MusicCorner />
      </ScrollView>
    </Surface>
  );
}

/**
 * A scrolling screen on the slowly changing sky, with the side menu at its
 * edge. Text belongs on `Glass`: the sky behind it can be dark or light. A veil
 * quiets the sky, so the eye goes to what there is to read or do.
 */
export function SkyPage({ children }: { readonly children: ReactNode }) {
  const { colorScheme } = useTheme().theme;
  return (
    <>
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: brand.skyVeil[colorScheme] }]}
      />
      <BandPage>
        <Column>{children}</Column>
      </BandPage>
    </>
  );
}

/** The same sky and menu with no side margins, for a page made of full-width `Band`s. */
export function BandPage({ children }: { readonly children: ReactNode }) {
  return (
    <View style={styles.page}>
      <ScrollView>
        {children}
        <MusicCorner />
      </ScrollView>
      <SideMenu />
    </View>
  );
}

function Column({
  children,
  underCorner = false,
}: {
  readonly children: ReactNode;
  readonly underCorner?: boolean;
}) {
  return (
    <View style={[styles.margins, !underCorner && styles.belowCorner]}>
      <View style={styles.column}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  margins: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  // Clears the music button.
  belowCorner: { paddingTop: 60 },
  column: { width: '100%', maxWidth: 760 },
});
