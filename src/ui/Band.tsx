import { SilkProvider } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';

import { VineColumn } from './VineColumn';
import { topBarHeight } from './topBarHeight';
import { fluid } from './wide';

/** Each band's ground, and the scheme whose words read well on it at any hour. */
const grounds = {
  sky: { scheme: 'dark', color: brand.bandSky },
  violet: { scheme: 'dark', color: brand.bandViolet, image: brand.bandVioletGlow },
  navy: { scheme: 'dark', color: brand.night },
  cream: { scheme: 'light', color: brand.bandCream },
  day: { scheme: 'light', color: brand.bandDay },
} as const satisfies Record<
  string,
  { readonly scheme: 'light' | 'dark'; readonly color: string; readonly image?: string }
>;

/**
 * One calm section of the front page, from edge to edge, its content in a
 * centered column with open space round it. Its colors stay the same in light
 * and dark mode. `sky` lets the changing sky through.
 */
export function Band({
  ground,
  vines = false,
  underBar = false,
  children,
}: {
  readonly ground: keyof typeof grounds;
  /** Vines climbing the page's two edges. */
  readonly vines?: boolean;
  /** The page's first band, which starts below the row that stays at the top. */
  readonly underBar?: boolean;
  readonly children: ReactNode;
}) {
  const { scheme, color, image }: (typeof grounds)[typeof ground] & { image?: string } =
    grounds[ground];
  return (
    <SilkProvider theme={themes[scheme]}>
      <View
        style={[
          styles.band,
          underBar && styles.belowBar,
          { backgroundColor: color, backgroundImage: image },
        ]}
      >
        {vines ? (
          <>
            <VineColumn side="left" />
            <VineColumn side="right" />
          </>
        ) : null}
        <View style={styles.column}>{children}</View>
      </View>
    </SilkProvider>
  );
}

const styles = StyleSheet.create({
  // Clips the outer half of the vines at the screen's edge.
  band: {
    flexGrow: 1,
    alignItems: 'center',
    // Clear of the menu's handle, which grows with the window.
    paddingHorizontal: fluid(32, 5, 60),
    paddingVertical: 56,
    overflow: 'hidden',
  },
  belowBar: { paddingTop: topBarHeight },
  column: { width: '100%', maxWidth: fluid(1080, 88, 1560), gap: 28 },
});
