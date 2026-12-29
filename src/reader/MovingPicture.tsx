import { Pressable, usePagerIsActive, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand } from '@/theme/palette';

import { clockFaces, type ClockFace, type Picture, type Visitor } from './books';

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

/** A clock face rocking softly, tick and tock, so its hands seem to move. */
const tick = css.keyframes({
  '0%': { transform: [{ rotate: '-2deg' }] },
  '45%': { transform: [{ rotate: '-2deg' }] },
  '50%': { transform: [{ rotate: '2deg' }] },
  '95%': { transform: [{ rotate: '2deg' }] },
  '100%': { transform: [{ rotate: '-2deg' }] },
});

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

/** A visiting character bouncing gently on the spot. */
const bob = css.keyframes({
  from: { transform: [{ translateY: 0 }, { rotate: '-2deg' }] },
  to: { transform: [{ translateY: -8 }, { rotate: '2deg' }] },
});

/** Where visiting characters stand: either side of the child in a made story's picture. */
const visitorSpots = [
  { left: '1%', bottom: '3%' },
  { right: '1%', bottom: '40%' },
] as const;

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
 * twinkle over it, now and then a star drifts down and painted clocks tick.
 * A tap sends out a little puff of sparkles. Night mode moves slower still.
 * Nothing moves when the device asks for reduced motion.
 */
export function MovingPicture({
  picture,
  label,
  night,
  visitors = [],
}: {
  readonly picture: Picture;
  readonly label: string;
  readonly night: boolean;
  /** Characters who stand in front of the painting, at most two; a family's photo gets a frame. */
  readonly visitors?: readonly Visitor[];
}) {
  // Pages out of sight in a pager stay still, so only the shown picture animates.
  const reduced = useReducedMotion();
  const shown = usePagerIsActive();
  const still = reduced || !shown;
  const pace = night ? 1.5 : 1;
  const clock = clockFaces.get(picture);
  const [bursts, setBursts] = useState<readonly Burst[]>([]);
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
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setBursts((current) => current.filter((burst) => burst.id !== id));
    }, burstMs);
    timers.current.add(timer);
  };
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
        {clock === undefined ? null : (
          <TickingClock picture={picture} face={clock} still={still} pace={pace} />
        )}
      </Animated.View>
      {visitors.slice(0, visitorSpots.length).map((visitor, index) => (
        <Animated.View
          key={index}
          pointerEvents="none"
          style={[
            styles.visitor,
            visitorSpots[index],
            !still && motion.bob,
            !still && { animationDelay: `${index * -1.4}s`, animationDuration: `${3 * pace}s` },
          ]}
        >
          <Image
            source={visitor}
            style={typeof visitor === 'string' ? styles.photo : StyleSheet.absoluteFill}
            contentFit="contain"
            accessible={false}
          />
        </Animated.View>
      ))}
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
    </View>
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
      <Image
        source={picture}
        style={{
          position: 'absolute',
          width: `${100 / size}%`,
          height: `${100 / size}%`,
          left: `${(-(face.x - face.radius) / size) * 100}%`,
          top: `${(-(face.y - face.radius) / size) * 100}%`,
        }}
        contentFit="cover"
        accessible={false}
      />
    </Animated.View>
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
  photo: {
    position: 'absolute',
    inset: '8%',
    borderRadius: 9999,
    borderWidth: 4,
    borderColor: brand.moonlight,
    boxShadow: `0 0 14px 3px ${brand.starGlow}`,
  },
  visitor: { position: 'absolute', width: '32%', aspectRatio: 1 },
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
  drift: {
    animationName: drift,
    animationDuration: '20s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
  bob: {
    animationName: bob,
    animationDuration: '3s',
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
