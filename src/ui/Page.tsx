import { Surface, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { MusicCorner } from '@/modes/MusicButton';
import { StickerMeter } from '@/stickers/StickerMeter';
import { brand } from '@/theme/palette';

import { SideMenu } from './SideMenu';
import { fluid } from './wide';

/** A scrolling screen on the theme's surface, its content in one centered column. */
export function Page({
  children,
  pictureFirst = false,
  wide = false,
}: {
  readonly children: ReactNode;
  /** Opens with a picture, which may run under the music button. */
  readonly pictureFirst?: boolean;
  /** Uses more of a big screen, for a picture beside its choices. */
  readonly wide?: boolean;
}) {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView>
        <Column underCorner={pictureFirst} style={wide && styles.beside}>
          {children}
        </Column>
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
export function SkyPage({
  children,
  wide = false,
}: {
  readonly children: ReactNode;
  /** Uses more of a big screen, for shelves and choices rather than words to read. */
  readonly wide?: boolean;
}) {
  const { colorScheme } = useTheme().theme;
  return (
    <>
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: brand.skyVeil[colorScheme] }]}
      />
      <BandPage>
        <Column style={wide ? styles.wide : styles.roomy}>{children}</Column>
      </BandPage>
    </>
  );
}

/** The same sky and menu with no side margins, for a page made of full-width `Band`s. */
export function BandPage({ children }: { readonly children: ReactNode }) {
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.whole}>
        {children}
        <MusicCorner>
          <StickerMeter />
        </MusicCorner>
      </ScrollView>
      <SideMenu />
    </View>
  );
}

function Column({
  children,
  underCorner = false,
  style,
}: {
  readonly children: ReactNode;
  readonly underCorner?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.margins, !underCorner && styles.belowCorner]}>
      <View style={[styles.column, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  // As tall as the window even with little in it, so its last band can reach the bottom.
  whole: { flexGrow: 1 },
  margins: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  // Clears the music button.
  belowCorner: { paddingTop: 60 },
  column: { width: '100%', maxWidth: 760 },
  roomy: { maxWidth: fluid(760, 50, 940) },
  beside: { maxWidth: 1080 },
  wide: { maxWidth: fluid(760, 88, 1560) },
});
