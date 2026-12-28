import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import dayWide from '@/assets/dashboard/day-sky.webp';
import dayTall from '@/assets/dashboard/day-sky-tall.webp';
import wideSky from '@/assets/dashboard/map/sky.webp';
import tallSky from '@/assets/dashboard/map/sky-tall.webp';
import type { TimeOfDay } from '@/modes/time';
import { useHydrated } from '@/ui/useHydrated';
import { Layer } from '@/ui/WorldWindow';

import { afloat } from './afloat';

const skies = {
  night: { wide: wideSky, tall: tallSky },
  day: { wide: dayWide, tall: dayTall },
} as const;

/** The galaxy, or by day the soft blue sky, behind the whole page, drifting too slowly to notice at first. */
export function Sky({ at }: { readonly at: TimeOfDay }) {
  const still = useReducedMotion();
  const { width, height } = useWindowDimensions();
  // The pre-rendered page can't know the window's shape, so it leaves the night color.
  if (!useHydrated()) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, !still && motion.drifting]}
    >
      <Layer source={skies[at][height > width ? 'tall' : 'wide']} />
    </Animated.View>
  );
}

const motion = css.create({
  drifting: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ scale: 1.01 }, { rotate: '0deg' }] },
      '100%': { transform: [{ scale: 1.07 }, { rotate: '-0.8deg' }] },
    }),
    animationDuration: '45s',
  },
});
