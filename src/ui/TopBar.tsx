import { SilkProvider } from '@reactive/silk-native';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { AccountBar } from '@/account/AccountBar';
import { MusicButton, SettingsButton } from '@/modes/MusicButton';
import { StickerMeter } from '@/stickers/StickerMeter';
import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';

import { topBarHeight } from './topBarHeight';
import { fluid } from './wide';

/**
 * The row that stays at the top right while the page moves under it: for a
 * visitor, music and the way to an account; for a family with one, its
 * sticker meter, settings, music and the child's bubble. `scrolled` puts a dark strip
 * behind it, so what passes under never mixes with its buttons.
 */
export function TopBar({ scrolled }: { readonly scrolled: boolean }) {
  return (
    // The same at any hour, as the sky and the strip behind it are.
    <SilkProvider theme={themes.dark}>
      <View pointerEvents="box-none" style={styles.bar} testID="top-bar">
        <View pointerEvents="none" style={[styles.strip, fade, { opacity: scrolled ? 1 : 0 }]} />
        <StickerMeter />
        <SettingsButton />
        <MusicButton />
        <AccountBar />
      </View>
    </SilkProvider>
  );
}

/** A web style React Native's types don't know. */
const fade = { transitionProperty: 'opacity', transitionDuration: '200ms' } as ViewStyle;

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: topBarHeight,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: fluid(8, 1.1, 16),
    paddingHorizontal: fluid(12, 2.4, 36),
  },
  strip: {
    ...StyleSheet.absoluteFill,
    backgroundColor: brand.barGlass,
    boxShadow: `0 1px 0 ${brand.silverGlowDim}, 0 6px 20px ${brand.nightShadow}`,
  },
});
