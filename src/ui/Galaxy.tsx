import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import mist from '@/assets/brand/sky/night-mist.webp';
import far from '@/assets/brand/sky/stars-far.webp';
import near from '@/assets/brand/sky/stars-near.webp';
import swirl from '@/assets/brand/sky/swirl.webp';
import girl from '@/assets/brand/world/girl.webp';
import pup from '@/assets/brand/world/pup.webp';
import star from '@/assets/brand/world/star.webp';

import { Twinkle } from './Twinkle';
import { Layer, placeIn, sway, windowRatio, WorldWindow } from './WorldWindow';

/** Stars that blink as they go round with the swirl, as percentages of its square. */
const blinking = [
  { left: 50, top: 31, size: 30 },
  { left: 62, top: 35, size: 16 },
  { left: 73, top: 44, size: 34 },
  { left: 82, top: 57, size: 18 },
  { left: 68, top: 62, size: 22 },
  { left: 56, top: 71, size: 32 },
  { left: 43, top: 66, size: 16 },
  { left: 33, top: 74, size: 24 },
  { left: 24, top: 60, size: 34 },
  { left: 17, top: 46, size: 18 },
  { left: 29, top: 40, size: 22 },
  { left: 38, top: 27, size: 18 },
  { left: 66, top: 21, size: 24 },
  { left: 47, top: 84, size: 20 },
] as const;

/**
 * The galaxy at night, with a girl and a pup floating in the middle of it, both
 * reaching for a star. The mist winds slowly round them and the stars blink as
 * they pass, also behind the glass of their helmets. With reduced motion it is
 * the same picture, holding still.
 */
export function Galaxy({ label }: { readonly label: string }) {
  const still = useReducedMotion();
  return (
    <WorldWindow label={label} testID="galaxy">
      <Layer source={mist} />
      <Animated.View style={[styles.wheel, !still && [turning.round, turning.mist]]}>
        <Layer source={swirl} />
      </Animated.View>
      <Animated.View style={[styles.wheel, !still && [turning.round, turning.stars]]}>
        <Animated.View style={[StyleSheet.absoluteFill, !still && glowing.far]}>
          <Layer source={far} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, !still && glowing.near]}>
          <Layer source={near} />
        </Animated.View>
        {blinking.map(({ left, top, size }, i) => (
          <Twinkle
            key={i}
            light="star"
            size={size}
            seconds={1.8 + (i % 5) * 0.35}
            wait={(i * 1.7) % 6}
            still={still}
            style={{ left: `${left}%`, top: `${top}%` }}
          />
        ))}
      </Animated.View>
      <View style={styles.friends}>
        <Animated.View style={[styles.star, !still && floating.star]}>
          <Layer source={star} />
        </Animated.View>
        <Animated.View style={[styles.pup, !still && [floating.friend, floating.pup]]}>
          <Layer source={pup} />
        </Animated.View>
        <Animated.View style={[styles.girl, !still && [floating.friend, floating.girl]]}>
          <Layer source={girl} />
        </Animated.View>
      </View>
    </WorldWindow>
  );
}

/** How much of the painting the friends' box shows: its left, top, width and height there. */
const scene = { left: 170, top: 254, width: 898, height: 636 };

// The boxes scripts/world/cut-friends.py cuts.
const place = placeIn(scene);

const styles = StyleSheet.create({
  // A square wider than the window's corners are apart, so turning never shows its edge.
  wheel: {
    position: 'absolute',
    width: '124%',
    aspectRatio: 1,
    left: '-12%',
    // Percentages of the window's height: its middle, less half the square.
    top: `${50 - (124 * windowRatio) / 2}%`,
  },
  friends: {
    position: 'absolute',
    height: '74%',
    top: '13%',
    aspectRatio: scene.width / scene.height,
    alignSelf: 'center',
  },
  girl: place(170, 356, 700, 534),
  pup: place(672, 254, 396, 348),
  star: place(580, 352, 160, 160),
});

const turning = css.create({
  round: {
    animationIterationCount: 'infinite',
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '360deg' }] },
    }),
    animationTimingFunction: 'linear',
  },
  mist: { animationDuration: '110s' },
  stars: { animationDuration: '170s' },
});

const dim = css.keyframes({ '0%': { opacity: 1 }, '100%': { opacity: 0.35 } });

const glowing = css.create({
  far: { ...sway, animationName: dim, animationDuration: '3.4s' },
  near: { ...sway, animationName: dim, animationDuration: '2.6s', animationDelay: '-2s' },
});

const floating = css.create({
  friend: sway,
  girl: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: '-1.2%' }, { rotate: '-1.5deg' }] },
      '100%': { transform: [{ translateY: '1.2%' }, { rotate: '1.5deg' }] },
    }),
    animationDuration: '5.5s',
  },
  pup: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: '2.5%' }, { rotate: '2deg' }] },
      '100%': { transform: [{ translateY: '-2.5%' }, { rotate: '-2.5deg' }] },
    }),
    animationDuration: '4.3s',
  },
  star: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ scale: 0.92 }] },
      '100%': { transform: [{ scale: 1.1 }] },
    }),
    animationDuration: '2.4s',
  },
});
