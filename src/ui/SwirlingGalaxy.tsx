import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import arms from '@/assets/brand/sky/galaxy/arms.webp';
import core from '@/assets/brand/sky/galaxy/core.webp';
import stars from '@/assets/brand/sky/galaxy/stars.webp';

import { Layer, sway } from './WorldWindow';

/**
 * The spiral galaxy in the middle of the Lumiverse, tilted away from us and
 * always turning: the heart fastest, then the arms, then the bright stars, as
 * a real galaxy does. As wide as its parent and centered in it. With reduced
 * motion it holds still.
 */
export function SwirlingGalaxy() {
  const still = useReducedMotion();
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.middle]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="swirling-galaxy"
    >
      <View style={styles.disc}>
        <Animated.View style={[StyleSheet.absoluteFill, !still && [turning.round, turning.arms]]}>
          <Layer source={arms} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, !still && [turning.round, turning.stars]]}>
          <Layer source={stars} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, !still && breathing.glow]}>
          <Animated.View style={[StyleSheet.absoluteFill, !still && [turning.round, turning.core]]}>
            <Layer source={core} />
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  middle: { alignItems: 'center', justifyContent: 'center' },
  disc: {
    width: '100%',
    aspectRatio: 1,
    transform: [{ rotate: '-12deg' }, { scaleY: 0.46 }],
  },
});

const turning = css.create({
  // Against the way the arms trail, as galaxies turn.
  round: {
    animationIterationCount: 'infinite',
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '-360deg' }] },
    }),
    animationTimingFunction: 'linear',
  },
  core: { animationDuration: '32s' },
  arms: { animationDuration: '64s' },
  stars: { animationDuration: '90s' },
});

const breathing = css.create({
  glow: {
    ...sway,
    animationName: css.keyframes({ '0%': { opacity: 0.8 }, '100%': { opacity: 1 } }),
    animationDuration: '3.8s',
  },
});
