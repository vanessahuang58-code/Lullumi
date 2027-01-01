import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, View, type TextStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import type { TimeOfDay } from '@/modes/time';
import { playful } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';
import { usePointed } from '@/ui/usePointed';
import { Puffy } from '@/ui/Puffy';
import type { PuffLook } from '@/ui/puffLook';

import { afloat } from './afloat';
import type { Place } from './arch';
import type { Floating } from './places';

/** How flat a galaxy lies, seen from the child's planet. */
const flat = 0.56;

/** A galaxy's picture, for a place one wide, and how far down it the middle is: over the name, so the whole swirl shows. */
const galaxy = { width: 1.5, middle: 0.34 };

/** A cloud's picture, for a place one wide, and how far down it the middle of the puff is. */
const cloud = { width: 1.36, height: 1.06, middle: 0.5 };

/**
 * One place to go: a turning galaxy at night and a cloud by day, with its name
 * glowing in the middle.
 */
export function FloatingPlace({
  place,
  time,
  index,
  at,
  width,
}: {
  readonly place: Floating;
  readonly time: TimeOfDay;
  readonly index: number;
  readonly at: Place;
  readonly width: number;
}) {
  const router = useRouter();
  const still = useReducedMotion();
  const night = time === 'night';
  const letters = Math.max(17, width * 0.12);
  const symbol = letters * (night ? 1.45 : 1.75);
  const height = width * 0.72;
  const { pointed, pointing } = usePointed();
  const title = night ? twoLines(place.title) : place.title;
  /** The name's own box at night, just under the galaxy. */
  const tall = letters * 1.24 * title.split('\n').length;
  const top = height * 0.74;
  const small = Math.max(0.7, 15 / letters);
  const disk = width * galaxy.width;
  const tilt = -14 + (index - 2) * 7;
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
      <Animated.View
        {...pointing}
        style={[StyleSheet.absoluteFill, !still && up[index % up.length]]}
      >
        <Livens light={place.glow} style={StyleSheet.absoluteFill}>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={place.title}
            onPress={() => router.navigate(place.href)}
            style={styles.button}
          >
            {night ? (
              <View
                pointerEvents="none"
                style={[
                  styles.spot,
                  {
                    width: disk,
                    height: disk,
                    top: height * galaxy.middle - disk / 2,
                    transform: [{ rotate: `${tilt}deg` }, { scaleY: flat }],
                  },
                ]}
              >
                <Animated.View
                  style={[StyleSheet.absoluteFill, !still && swirling[index % swirling.length]]}
                >
                  <Image
                    source={place.shape.night}
                    accessible={false}
                    style={StyleSheet.absoluteFill}
                  />
                </Animated.View>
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
                ]}
              />
            )}
            <Animated.View
              pointerEvents="none"
              style={
                night
                  ? [
                      styles.under,
                      !still && motion.rising,
                      { top, height: tall },
                      // Small under its galaxy, then big and bright over it (Vanessa, 12-29).
                      {
                        transform: pointed
                          ? [
                              { translateY: height * galaxy.middle - top - tall / 2 },
                              { scale: 1.25 },
                            ]
                          : [{ translateY: ((small - 1) * tall) / 2 }, { scale: small }],
                      },
                    ]
                  : styles.words
              }
            >
              {night && (
                <Animated.View
                  style={[
                    styles.halo,
                    {
                      backgroundImage: `radial-gradient(closest-side, ${place.glow}, transparent)`,
                    },
                    motion.lighting,
                    { opacity: pointed ? 0.5 : 0 },
                  ]}
                />
              )}
              <Puffy
                look={{ ...clay(time, letters, place.clay[time], place.glow), icon: place.drawing }}
              >
                <View style={night && styles.row}>
                  <Image
                    source={place.icon[time]}
                    accessible={false}
                    style={[
                      { width: symbol, height: symbol },
                      !night && styles.top,
                      !night && { marginBottom: letters * -0.22 },
                    ]}
                  />
                  <Text
                    style={[
                      styles.name,
                      { fontSize: letters, lineHeight: letters * 1.24 },
                      lettering(time, letters, place.glow),
                    ]}
                  >
                    {title}
                  </Text>
                </View>
              </Puffy>
            </Animated.View>
          </Pressable>
        </Livens>
      </Animated.View>
    </Animated.View>
  );
}

/** A long name breaks before its last word, so its symbol sits right beside it. */
const twoLines = (title: string) => (title.length > 13 ? title.replace(/ (?=\S+$)/, '\n') : title);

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

/** Puffy letters like the sticker chart's stars (Vanessa, 12-29), with the border and light of `lettering`. */
export function clay(time: TimeOfDay, size: number, color: string, light: string): PuffLook {
  return time === 'night'
    ? { size, color, edge: '#1f0d5c', glow: light }
    : { size, color, edge: '#ffffff', glow: light };
}

const styles = StyleSheet.create({
  spot: { position: 'absolute' },
  button: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // A long name takes two lines, so it stays on its cloud.
  words: { alignItems: 'center', width: '92%' },
  under: {
    position: 'absolute',
    left: '-15%',
    width: '130%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: { position: 'absolute', left: '-8%', right: '-8%', top: '-55%', bottom: '-55%' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  top: { alignSelf: 'center' },
  name: { flexShrink: 1, fontFamily: playful, fontWeight: 700, textAlign: 'center' },
});

const soft = { transitionDuration: '0.35s', transitionTimingFunction: 'ease-out' } as const;
const motion = css.create({
  rising: { ...soft, transitionProperty: 'transform' },
  lighting: { ...soft, transitionProperty: 'opacity' },
});

const turn = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '100%': { transform: [{ rotate: '-360deg' }] },
});
/** One slow turn, its arms trailing; no two galaxies face the same way. */
const swirling = [0, 1, 2, 3, 4].map(
  (i) =>
    css.create({
      swirl: {
        animationName: turn,
        animationDuration: '28s',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',
        animationDelay: `${-5 * i}s`,
      },
    }).swirl,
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
