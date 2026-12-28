import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import vapor from '@/assets/dashboard/vapor.webp';
import vaporByDay from '@/assets/dashboard/vapor-day.webp';
import type { TimeOfDay } from '@/modes/time';
import { Image } from '@/ui/Image';

import { afloat } from './afloat';

/**
 * What moves in the sky behind a page (Vanessa, 12-28): soft mist floating past
 * and, at night, stars that go out and come back, and now and then a shooting
 * star.
 */
export function SkyLife({ at }: { readonly at: TimeOfDay }) {
  const still = useReducedMotion();
  const mist = at === 'night' ? vapor : vaporByDay;
  return (
    <View testID="sky-life" pointerEvents="none" style={[StyleSheet.absoluteFill, styles.clip]}>
      {(['low', 'high'] as const).map((place) => (
        <Animated.View key={place} style={[styles.mist, styles[place], !still && floating[place]]}>
          <Animated.View style={[StyleSheet.absoluteFill, !still && breathing[place]]}>
            <Image
              source={mist}
              contentFit="fill"
              accessible={false}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </Animated.View>
      ))}
      {at === 'night' &&
        stars.map(({ spot, blink }, i) => (
          <Animated.View key={i} style={[styles.star, spot, !still && blink]} />
        ))}
      {at === 'night' &&
        !still &&
        shooting.map(({ path, flight }, i) => (
          <View key={i} style={[styles.path, path]}>
            <Animated.View style={[styles.shooting, flight]}>
              <View style={styles.tail} />
              <View style={styles.head} />
            </Animated.View>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  mist: { position: 'absolute', width: '150%', height: '85%' },
  low: { left: '-35%', top: '28%' },
  high: { left: '-15%', top: '-18%' },
  star: { position: 'absolute', borderRadius: 9, backgroundColor: '#ffffff' },
  // Points down to the left, the way each one flies.
  path: { position: 'absolute', width: 1, height: 1 },
  shooting: { position: 'absolute', width: 170, height: 6, justifyContent: 'center', opacity: 0 },
  tail: {
    height: 3.5,
    borderRadius: 2,
    marginRight: 3,
    backgroundImage: 'linear-gradient(90deg, rgba(190, 170, 255, 0), rgba(255, 246, 225, 0.95))',
  },
  head: {
    position: 'absolute',
    right: 0,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
    boxShadow: '0 0 12px 3px rgba(255, 236, 200, 0.9)',
  },
});

const drift = (from: string, to: string, seconds: number, start: number) =>
  css.create({
    drift: {
      ...afloat,
      animationName: css.keyframes({
        '0%': { transform: [{ translateX: from }, { scale: 1 }] },
        '100%': { transform: [{ translateX: to }, { scale: 1.14 }] },
      }),
      animationDuration: `${seconds}s`,
      animationDelay: `${-start}s`,
    },
  }).drift;
/** The two layers of mist pass each other. */
const floating = { low: drift('-9%', '14%', 34, 9), high: drift('10%', '-12%', 43, 30) };

const breath = (low: number, seconds: number) =>
  css.create({
    breath: {
      ...afloat,
      animationName: css.keyframes({ '0%': { opacity: low }, '100%': { opacity: 1 } }),
      animationDuration: `${seconds}s`,
    },
  }).breath;
const breathing = { low: breath(0.55, 11), high: breath(0.45, 14) };

const goOut = css.keyframes({
  '0%': { opacity: 0, transform: [{ scale: 0.5 }] },
  '30%': { opacity: 0, transform: [{ scale: 0.5 }] },
  '100%': { opacity: 1, transform: [{ scale: 1 }] },
});

/** Spread evenly without lining up; each goes out and comes back at its own pace. */
const stars = Array.from({ length: 34 }, (_, i) => {
  const size = 2.5 + ((i * 7) % 5) * 0.75;
  return {
    spot: {
      left: `${((i * 0.618034 + 0.13) % 1) * 100}%`,
      top: `${((i * 0.754878 + 0.07) % 1) * 78}%`,
      width: size,
      height: size,
      boxShadow: `0 0 ${size * 3}px ${size * 0.8}px ${['rgba(200, 215, 255, 0.85)', 'rgba(255, 226, 180, 0.85)', 'rgba(235, 190, 255, 0.85)'][i % 3]}`,
    } as const,
    blink: css.create({
      blink: {
        ...afloat,
        animationName: goOut,
        animationDuration: `${1.7 + ((i * 5) % 7) * 0.35}s`,
        animationDelay: `${-0.83 * i}s`,
      },
    }).blink,
  };
});

const fly = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateX: 0 }] },
  '1.5%': { opacity: 1, transform: [{ translateX: 90 }] },
  '7%': { opacity: 1, transform: [{ translateX: 480 }] },
  '10%': { opacity: 0, transform: [{ translateX: 640 }] },
  '100%': { opacity: 0, transform: [{ translateX: 640 }] },
});

/** Where each shooting star starts and how it falls; they take turns. */
const shooting = (
  [
    ['68%', '4%', '152deg', 13, 3],
    ['12%', '9%', '24deg', 17, 9],
    ['94%', '26%', '160deg', 23, 5],
  ] as const
).map(([left, top, rotate, seconds, wait]) => ({
  path: { left, top, transform: [{ rotate }] } as const,
  flight: css.create({
    flight: {
      animationName: fly,
      animationDuration: `${seconds}s`,
      animationDelay: `${wait}s`,
      animationIterationCount: 'infinite',
      animationTimingFunction: cubicBezier(0.3, 0.1, 0.6, 1),
    },
  }).flight,
}));
