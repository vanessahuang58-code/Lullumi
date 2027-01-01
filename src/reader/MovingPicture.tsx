import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { useHeroLayers } from '@/heroes/HeroCast';
import { HeroLayers } from '@/heroes/HeroLayers';
import { Image } from '@/ui/Image';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand } from '@/theme/palette';

import { clockFaces, lowPictures, type ClockFace, type Picture } from './books';
import { HeroInPicture } from './HeroInPicture';
import { MovingDetailsLayer } from './moving/MovingDetailsLayer';
import { PictureCrop } from './moving/PictureCrop';
import type { MovingDetails } from './moving/types';
import { useStepIsInSight } from './shownStep';
import { scenes } from './starring';

/**
 * Slow drift: the picture creeps closer and sideways and back with a soft
 * swing, like a camera rocking over a painting. Calm enough for bedtime. The
 * shifts are shares of its size, small enough for each scale that its edges
 * never come into its frame.
 */
const drift = css.keyframes({
  from: {
    transform: [
      { scale: 1.075 },
      { translateX: '-2%' },
      { translateY: '1.2%' },
      { rotate: '-1deg' },
    ],
  },
  to: {
    transform: [
      { scale: 1.17 },
      { translateX: '2.5%' },
      { translateY: '-1.5%' },
      { rotate: '1deg' },
    ],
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

/** A clock face rocking softly, tick and tock, so its hands seem to move. */
const tick = css.keyframes({
  '0%': { transform: [{ rotate: '-2deg' }] },
  '45%': { transform: [{ rotate: '-2deg' }] },
  '50%': { transform: [{ rotate: '2deg' }] },
  '95%': { transform: [{ rotate: '2deg' }] },
  '100%': { transform: [{ rotate: '-2deg' }] },
});

/** A happy wiggle when a child taps the picture in Day mode. */
const wiggleFrames = {
  '0%': { transform: [{ rotate: '0deg' }, { scale: 1 }] },
  '20%': { transform: [{ rotate: '-3deg' }, { scale: 1.03 }] },
  '45%': { transform: [{ rotate: '3deg' }, { scale: 1.04 }] },
  '70%': { transform: [{ rotate: '-1.5deg' }, { scale: 1.02 }] },
  '100%': { transform: [{ rotate: '0deg' }, { scale: 1 }] },
} as const;

/**
 * Two copies of the wiggle, used in turn: a new animation name starts the
 * wiggle over on each tap without rebuilding the picture.
 */
const wiggles = [css.keyframes(wiggleFrames), css.keyframes(wiggleFrames)] as const;

/** Directions the sparkles of a tap fly out in, as unit steps. */
const burstDirections = [0, 60, 120, 180, 240, 300].map((degrees) => {
  const radians = (degrees * Math.PI) / 180;
  return { x: Math.cos(radians), y: Math.sin(radians) };
});

/** One sparkle of a tap, flying out a little and fading away. */
const burstKeyframes = burstDirections.map(({ x, y }) =>
  css.keyframes({
    from: { opacity: 1, transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 1 }] },
    to: { opacity: 0, transform: [{ translateX: x * 34 }, { translateY: y * 34 }, { scale: 0.4 }] },
  }),
);

/** How long a tap's sparkles last, in milliseconds. */
const burstMs = 900;

/** The most sparkle puffs on screen at once, so fast tapping stays light. */
const maxBursts = 4;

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
 * twinkle over it, now and then a star drifts down, painted clocks tick, fire
 * flickers, water runs, vapor drifts and shiny things catch the light. A tap
 * sends out a little puff of sparkles, and in Day mode the picture wiggles
 * too. Night mode moves slower still.
 * Nothing moves when the device asks for reduced motion.
 */
export function MovingPicture({
  picture,
  details,
  label,
  night,
  playful = false,
  wide = false,
}: {
  readonly picture: Picture;
  /** What moves in the painting itself, if anything does. */
  readonly details: MovingDetails | undefined;
  readonly label: string;
  readonly night: boolean;
  /** A tap makes the whole picture wiggle. */
  readonly playful?: boolean;
  /** Show a wide slice of the painting instead of all of it. */
  readonly wide?: boolean;
}) {
  // Pages out of sight stay still, so only the shown picture animates.
  const reduced = useReducedMotion();
  const shown = useStepIsInSight();
  const still = reduced || !shown;
  const pace = night ? 1.5 : 1;
  const clock = clockFaces.get(picture);
  const scene = scenes.get(picture);
  const layers = useHeroLayers()(picture);
  const [bursts, setBursts] = useState<readonly Burst[]>([]);
  /** Taps that wiggled the picture so far. */
  const [wiggled, setWiggled] = useState(0);
  const nextBurst = useRef(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  // Timers that would clear a puff stop with the picture.
  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const timer of pending) clearTimeout(timer);
    };
  }, []);
  const sparkle = (event: GestureResponderEvent) => {
    const id = nextBurst.current++;
    // iOS gives the tap's spot as locationX/Y; the web's click gives offsetX/Y.
    const tap = event.nativeEvent as Partial<
      Record<'locationX' | 'locationY' | 'offsetX' | 'offsetY', number>
    >;
    const x = tap.locationX ?? tap.offsetX ?? 0;
    const y = tap.locationY ?? tap.offsetY ?? 0;
    setBursts((current) => [...current.slice(1 - maxBursts), { id, x, y }]);
    if (playful) setWiggled((count) => count + 1);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setBursts((current) => current.filter((burst) => burst.id !== id));
    }, burstMs);
    timers.current.add(timer);
  };
  return (
    // The frame carries the label: the painting inside it moves past its edges.
    <Animated.View
      style={[
        styles.frame,
        wide && styles.wide,
        playful && !still && wiggled > 0 && motion.wiggle,
        playful && !still && wiggled > 0 && { animationName: wiggles[wiggled % 2] },
      ]}
      accessibilityLabel={label}
      accessibilityRole="image"
    >
      <Animated.View
        style={[
          wide ? styles.whole : StyleSheet.absoluteFill,
          wide && lowPictures.has(picture) && styles.low,
          !still && motion.drift,
          !still && { animationDuration: `${20 * pace}s` },
        ]}
      >
        {layers ? (
          <HeroLayers layers={layers} />
        ) : (
          <Image
            source={picture}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessible={false}
          />
        )}
        {clock === undefined ? null : (
          <TickingClock picture={picture} face={clock} still={still} pace={pace} />
        )}
        {details === undefined || still ? null : (
          <MovingDetailsLayer details={details} pace={pace} />
        )}
        {scene === undefined ? null : <HeroInPicture scene={scene} />}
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
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={sparkle}
        // A sparkle is a treat for fingers, not a control: keep it out of the tab order.
        accessible={false}
        focusable={false}
        focusRing={false}
        disabled={still}
      />
      {still
        ? null
        : bursts.map((burst) => (
            <View
              key={burst.id}
              pointerEvents="none"
              style={[styles.burst, { left: burst.x, top: burst.y }]}
            >
              {burstKeyframes.map((keyframes, index) => (
                <Animated.View
                  key={index}
                  style={[styles.burstSparkle, motion.burst, { animationName: keyframes }]}
                />
              ))}
            </View>
          ))}
    </Animated.View>
  );
}

interface Burst {
  readonly id: number;
  readonly x: number;
  readonly y: number;
}

/**
 * A round piece of the painting cut out over its clock face, rocking a little
 * about the clock's middle. Being round, it covers the same spot at any angle,
 * so the face with its hands and numbers rocks, tick and tock, while the
 * painting around it stays put.
 */
function TickingClock({
  picture,
  face,
  still,
  pace,
}: {
  readonly picture: Picture;
  readonly face: ClockFace;
  readonly still: boolean;
  readonly pace: number;
}) {
  const size = face.radius * 2;
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.clock,
        {
          left: `${(face.x - face.radius) * 100}%`,
          top: `${(face.y - face.radius) * 100}%`,
          width: `${size * 100}%`,
        },
        !still && motion.tick,
        !still && { animationDuration: `${2 * pace}s` },
      ]}
    >
      <PictureCrop
        picture={picture}
        size={[1, 1]}
        crop={[face.x - face.radius, face.y - face.radius, size, size]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', aspectRatio: 1, borderRadius: 28, overflow: 'hidden' },
  wide: { aspectRatio: 16 / 10 },
  // The whole square painting behind the wide frame, set to show above its middle, where faces are.
  whole: { position: 'absolute', left: 0, right: 0, top: '-8%', aspectRatio: 1 },
  low: { top: '-40%' },
  sparkle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 12px 4px ${brand.starGlow}`,
  },
  clock: { position: 'absolute', aspectRatio: 1, borderRadius: 9999, overflow: 'hidden' },
  burst: { position: 'absolute', width: 0, height: 0 },
  burstSparkle: {
    position: 'absolute',
    left: -4,
    top: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 10px 3px ${brand.starGlow}`,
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
  wiggle: {
    animationDuration: '700ms',
    animationTimingFunction: 'ease-in-out',
  },
  drift: {
    animationName: drift,
    animationDuration: '20s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
  tick: {
    animationName: tick,
    animationDuration: '2s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  burst: {
    animationDuration: `${burstMs}ms`,
    animationFillMode: 'forwards',
    animationTimingFunction: 'ease-out',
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
