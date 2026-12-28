import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import wideSky from '@/assets/dashboard/map/sky.webp';
import tallSky from '@/assets/dashboard/map/sky-tall.webp';
import { useHydrated } from '@/ui/useHydrated';
import { Layer } from '@/ui/WorldWindow';

import { afloat } from './afloat';

/** The galaxy behind the whole dashboard, drifting too slowly to notice at first. */
export function Sky() {
  const still = useReducedMotion();
  const { width, height } = useWindowDimensions();
  // The pre-rendered page can't know the window's shape, so it leaves the night color.
  if (!useHydrated()) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, !still && motion.drifting]}
    >
      <Layer source={height > width ? tallSky : wideSky} />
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
