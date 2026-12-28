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

/** A cloud's picture, for a place one wide, and how far down it the middle of the puff is. */
const cloud = { width: 1.28, height: 0.92, middle: 0.47 };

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
  const letters = Math.max(17, width * 0.12);
  const symbol = letters * 1.75;
  const small = Math.max(13, letters * 0.56);
  const height = width * 0.72;
  const tilt = -14 + (index - 3) * 5;
  return (
    <Animated.View
      style={[
        styles.spot,
        { width, height, left: at.x - width / 2, top: at.y - height / 2 },
        // A higher one is in front, so no cloud covers the name above it.
        { zIndex: 1000 - Math.round(at.y) },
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
              {/* The middle turns faster than the arms, so the whole galaxy swirls. */}
              {(['arms', 'middle'] as const).map((part) => (
                <Animated.View
                  key={part}
                  style={[
                    StyleSheet.absoluteFill,
                    !still && swirling[part],
                    { animationDelay: `${-5 * index}s` },
                  ]}
                >
                  <Image source={place.shape.night} accessible={false} style={styles[part]} />
                </Animated.View>
              ))}
            </View>
          ) : (
            <Image
              source={place.shape.day}
              accessible={false}
              contentFit="fill"
              style={[
                styles.spot,
                {
                  width: width * cloud.width,
                  height: width * cloud.height,
                  top: height / 2 - width * cloud.height * cloud.middle,
                },
                asleep && styles.pale,
              ]}
            />
          )}
          <View pointerEvents="none" style={styles.words}>
            <Image
              source={place.icon[time]}
              accessible={false}
              style={[
                { width: symbol, height: symbol, marginBottom: letters * -0.22 },
                asleep && styles.dim,
              ]}
            />
            <Text
              style={[
                styles.name,
                { fontSize: letters, lineHeight: letters * 1.24 },
                lettering(time, letters, place.glow),
                asleep && styles.dim,
              ]}
            >
              {place.title}
            </Text>
            {asleep && (
              <Text
                style={[
                  styles.name,
                  { fontSize: small, lineHeight: letters * 0.8 },
                  lettering(time, small, place.glow),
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

/** A crisp border round letters, drawn as copies of them in a circle. */
const bordered = (color: string, thick: number) =>
  Array.from({ length: 16 }, (_, i) => {
    const turn = (i / 16) * 2 * Math.PI;
    return `${(Math.cos(turn) * thick).toFixed(2)}px ${(Math.sin(turn) * thick).toFixed(2)}px 0 ${color}`;
  }).join(', ');

/**
 * Letters that read over anything (Vanessa, 12-28: "a little border around
 * these words"): white with a dark border and their own light at night, violet
 * with a white border by day.
 */
export function lettering(time: TimeOfDay, size: number, light: string) {
  const [color, edge, shine] =
    time === 'night' ? ['#ffffff', '#1f0d5c', light] : ['#432893', '#ffffff', '#ffffff'];
  return Platform.select<TextStyle & { textShadow?: string }>({
    web: {
      color,
      textShadow: `${bordered(edge, Math.max(1.8, size * 0.115))}, 0 0 14px ${shine}, 0 0 28px ${shine}`,
    },
    // A phone app can only draw one soft shadow.
    default: {
      color,
      textShadowColor: edge,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 6,
    },
  });
}

const styles = StyleSheet.create({
  spot: { position: 'absolute' },
  arms: { flex: 1 },
  middle: { flex: 1, transform: [{ scale: 0.6 }], opacity: 0.75 },
  button: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // Room for the light round the letters.
  words: { alignItems: 'center', width: '130%' },
  name: { fontFamily: playful, fontWeight: 700, textAlign: 'center' },
  dim: { opacity: 0.78 },
  pale: { opacity: 0.6 },
});

const turn = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '100%': { transform: [{ rotate: '-360deg' }] },
});
const swirl = (seconds: number) =>
  css.create({
    swirl: {
      animationName: turn,
      animationDuration: `${seconds}s`,
      animationIterationCount: 'infinite',
      animationTimingFunction: 'linear',
    },
  }).swirl;
const swirling = { arms: swirl(30), middle: swirl(17) };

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
