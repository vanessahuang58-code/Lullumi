import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, View, type TextStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import type { TimeOfDay } from '@/modes/time';
import { playful } from '@/theme/palette';
import { Image } from '@/ui/Image';

import { afloat } from './afloat';
import type { Place } from './arch';
import type { Floating } from './places';

/** How flat a galaxy lies, seen from the child's planet. */
const flat = 0.64;

/**
 * One place to go: a turning galaxy at night and a cloud by day, with its name
 * glowing in the middle. A sleeping one is pale and says when it wakes.
 */
export function FloatingPlace({
  place,
  time,
  index,
  at,
  width,
  wakes,
  onAsleep,
}: {
  readonly place: Floating;
  readonly time: TimeOfDay;
  readonly index: number;
  readonly at: Place;
  readonly width: number;
  /** Only for a sleeping place: when it wakes, such as "7 pm". */
  readonly wakes?: string;
  readonly onAsleep: () => void;
}) {
  const router = useRouter();
  const still = useReducedMotion();
  const asleep = wakes !== undefined;
  const night = time === 'night';
  const letters = Math.max(17, width * (width > 220 ? 0.142 : 0.13));
  const height = width * 0.72;
  const tilt = -14 + (index - 3) * 5;
  return (
    <Animated.View
      style={[
        styles.spot,
        { width, height, left: at.x - width / 2, top: at.y - height / 2 },
        !still && across[index % across.length],
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !still && up[index % up.length]]}>
        <Pressable
          accessibilityRole={asleep ? 'button' : 'link'}
          accessibilityLabel={asleep ? `${place.title}, asleep until ${wakes}` : place.title}
          onPress={asleep ? onAsleep : () => router.push(place.href)}
          style={styles.button}
        >
          {night ? (
            <View
              pointerEvents="none"
              style={[
                styles.spot,
                {
                  width,
                  height: width,
                  top: (height - width) / 2,
                  transform: [{ rotate: `${tilt}deg` }, { scaleY: flat }],
                },
              ]}
            >
              <Animated.View style={[StyleSheet.absoluteFill, !still && turning[index % 3]]}>
                <Image source={place.shape.night} accessible={false} style={styles.fill} />
              </Animated.View>
            </View>
          ) : (
            <Image
              source={place.shape.day}
              accessible={false}
              contentFit="contain"
              style={[
                styles.spot,
                { width: width * 1.24, height: width * 0.86, top: -width * 0.09 },
                asleep && styles.pale,
              ]}
            />
          )}
          <View pointerEvents="none" style={[styles.words, !night && { paddingTop: width * 0.04 }]}>
            <Image
              source={place.icon[time]}
              accessible={false}
              style={[{ width: letters * 1.45, height: letters * 1.45 }, asleep && styles.dim]}
            />
            <Text
              style={[
                styles.name,
                { fontSize: letters, lineHeight: letters * 1.24 },
                night ? glowing(place.glow) : inked,
                asleep && styles.dim,
              ]}
            >
              {place.title}
            </Text>
            {asleep && (
              <Text
                style={[
                  styles.name,
                  { fontSize: Math.max(13, letters * 0.56), lineHeight: letters * 0.8 },
                  night ? glowing(place.glow) : inked,
                ]}
              >
                {`Zzz… ${wakes}`}
              </Text>
            )}
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

/** Lit letters: a dark edge to read them by, then their own color of light. */
export const glowing = (light: string) =>
  Platform.select<TextStyle & { textShadow?: string }>({
    web: {
      color: '#ffffff',
      textShadow: `0 0 3px #1a0c4a, 0 1px 6px #1a0c4a, 0 0 12px ${light}, 0 0 24px ${light}, 0 0 40px ${light}`,
    },
    default: {
      color: '#ffffff',
      textShadowColor: light,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 12,
    },
  });

/** The same on a white cloud: deep violet, with white light round it. */
export const inked = Platform.select<TextStyle & { textShadow?: string }>({
  web: { color: '#432893', textShadow: '0 0 4px #fff, 0 0 10px #fff, 0 0 20px #fff' },
  default: {
    color: '#432893',
    textShadowColor: '#ffffff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});

const styles = StyleSheet.create({
  spot: { position: 'absolute' },
  fill: { flex: 1 },
  button: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // Room for the light round the letters.
  words: { alignItems: 'center', width: '130%' },
  name: { fontFamily: playful, fontWeight: 600, textAlign: 'center' },
  dim: { opacity: 0.62 },
  pale: { opacity: 0.6 },
});

const turn = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '100%': { transform: [{ rotate: '-360deg' }] },
});
const turning = [58, 71, 64].map(
  (seconds, i) =>
    css.create({
      turning: {
        animationName: turn,
        animationDuration: `${seconds}s`,
        animationDelay: `${-17 * i}s`,
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',
      },
    }).turning,
);

const upName = css.keyframes({
  '0%': { transform: [{ translateY: 8 }] },
  '100%': { transform: [{ translateY: -8 }] },
});
const acrossName = css.keyframes({
  '0%': { transform: [{ translateX: -5 }] },
  '100%': { transform: [{ translateX: 5 }] },
});
/** Up and down, and side to side, each at its own slow pace, so each one wanders in a soft loop. */
const up = [0, 1, 2, 3, 4, 5, 6].map(
  (i) =>
    css.create({
      up: {
        ...afloat,
        animationName: upName,
        animationDuration: `${5.2 + (i % 3) * 0.6}s`,
        animationDelay: `${-1.7 * i}s`,
      },
    }).up,
);
const across = [0, 1, 2, 3, 4].map(
  (i) =>
    css.create({
      across: {
        ...afloat,
        animationName: acrossName,
        animationDuration: `${7.8 + (i % 2) * 0.9}s`,
        animationDelay: `${-2.3 * i}s`,
      },
    }).across,
);
