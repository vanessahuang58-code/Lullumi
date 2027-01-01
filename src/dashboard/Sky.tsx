import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import dayWide from '@/assets/dashboard/day-sky.webp';
import dayTall from '@/assets/dashboard/day-sky-tall.webp';
import wideSky from '@/assets/dashboard/map/sky.webp';
import tallSky from '@/assets/dashboard/map/sky-tall.webp';
import type { TimeOfDay } from '@/modes/time';
import { brand } from '@/theme/palette';
import { useHydrated } from '@/ui/useHydrated';
import { Layer } from '@/ui/WorldWindow';

import { afloat } from './afloat';
import { SkyLife } from './SkyLife';

const skies = {
  night: { wide: wideSky, tall: tallSky },
  day: { wide: dayWide, tall: dayTall },
} as const;

/** The same sky holding still, and dimmer at night, behind a book to read. */
export function SkyPicture({ at }: { readonly at: TimeOfDay }) {
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Layer source={skies[at][height > width ? 'tall' : 'wide']} />
      {at === 'night' ? (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: brand.skyVeil.dark }]} />
      ) : null}
    </View>
  );
}

/** The galaxy, or by day the soft blue sky, behind the whole page, slowly floating by. */
export function Sky({ at }: { readonly at: TimeOfDay }) {
  const still = useReducedMotion();
  const { width, height } = useWindowDimensions();
  // The pre-rendered page can't know the window's shape, so it leaves the night color.
  if (!useHydrated()) return null;
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, !still && motion.drifting]}
      >
        <Layer source={skies[at][height > width ? 'tall' : 'wide']} />
      </Animated.View>
      <SkyLife at={at} />
    </>
  );
}

const motion = css.create({
  drifting: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ scale: 1.03 }, { translateX: '-0.8%' }, { rotate: '0.5deg' }] },
      '100%': { transform: [{ scale: 1.12 }, { translateX: '1.6%' }, { rotate: '-1.2deg' }] },
    }),
    animationDuration: '36s',
  },
});
