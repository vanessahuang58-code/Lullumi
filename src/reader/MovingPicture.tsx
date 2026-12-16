import { usePagerIsActive, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand } from '@/theme/palette';

/**
 * Slow drift: the picture creeps closer and sideways and back with a soft
 * swing, like a camera rocking over a painting. Calm enough for bedtime.
 */
const drift = css.keyframes({
  from: {
    transform: [{ scale: 1.06 }, { translateX: -12 }, { translateY: 7 }, { rotate: '-1deg' }],
  },
  to: {
    transform: [{ scale: 1.17 }, { translateX: 13 }, { translateY: -9 }, { rotate: '1deg' }],
  },
});

/** A star that drifts down a little, swaying, then fades away. */
const fall = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateY: 0 }, { translateX: 0 }] },
  '20%': { opacity: 0.9 },
  '50%': { transform: [{ translateY: 60 }, { translateX: 10 }] },
  '80%': { opacity: 0.7 },
  '100%': { opacity: 0, transform: [{ translateY: 120 }, { translateX: -4 }] },
});

/** Where the falling stars start, and when each one begins its fall. */
const fallingStars = [
  { left: '18%', top: '-2%', delay: 0.5 },
  { left: '56%', top: '4%', delay: 3.5 },
  { left: '82%', top: '-4%', delay: 6.5 },
  { left: '36%', top: '12%', delay: 9 },
] as const;

/** A sparkle that fades in and out; each one starts at its own time. */
const twinkle = css.keyframes({
  from: { opacity: 0.1, transform: [{ scale: 0.6 }] },
  to: { opacity: 0.95, transform: [{ scale: 1 }] },
});

/** Where the sparkles sit, as fractions of the picture, and when each starts. */
const sparkles = [
  { left: '12%', top: '14%', delay: 0 },
  { left: '78%', top: '10%', delay: 1.3 },
  { left: '64%', top: '32%', delay: 2.6 },
  { left: '24%', top: '44%', delay: 0.7 },
  { left: '86%', top: '56%', delay: 3.4 },
  { left: '40%', top: '20%', delay: 2 },
] as const;

/**
 * A book's painting, gently alive: it drifts and sways slowly, a few sparkles
 * twinkle over it and now and then a star drifts down. Night mode moves slower still. Nothing moves when the device asks
 * for reduced motion.
 */
export function MovingPicture({
  picture,
  label,
  night,
}: {
  readonly picture: number;
  readonly label: string;
  readonly night: boolean;
}) {
  // Pages out of sight in a pager stay still, so only the shown picture animates.
  const reduced = useReducedMotion();
  const shown = usePagerIsActive();
  const still = reduced || !shown;
  const pace = night ? 1.5 : 1;
  return (
    // The frame carries the label: the painting inside it moves past its edges.
    <View style={styles.frame} accessibilityLabel={label} accessibilityRole="image">
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          !still && motion.drift,
          !still && { animationDuration: `${20 * pace}s` },
        ]}
      >
        <Image
          source={picture}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
      </Animated.View>
      {still
        ? null
        : sparkles.map(({ left, top, delay }) => (
            <Animated.View
              key={`${left}-${top}`}
              pointerEvents="none"
              style={[
                styles.sparkle,
                {
                  left,
                  top,
                  animationDelay: `${delay * pace}s`,
                  animationDuration: `${2.8 * pace}s`,
                },
                motion.twinkle,
              ]}
            />
          ))}
      {still
        ? null
        : fallingStars.map(({ left, top, delay }) => (
            <Animated.View
              key={`fall-${left}-${top}`}
              pointerEvents="none"
              style={[
                styles.fallingStar,
                {
                  left,
                  top,
                  animationDelay: `${delay * pace}s`,
                  animationDuration: `${11 * pace}s`,
                },
                motion.fall,
              ]}
            />
          ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', aspectRatio: 1, borderRadius: 28, overflow: 'hidden' },
  sparkle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 12px 4px ${brand.starGlow}`,
  },
  fallingStar: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 10px 3px ${brand.starGlow}`,
  },
});

const motion = css.create({
  drift: {
    animationName: drift,
    animationDuration: '20s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
  fall: {
    animationName: fall,
    animationDuration: '11s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  twinkle: {
    animationName: twinkle,
    animationDuration: '2.8s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
});
