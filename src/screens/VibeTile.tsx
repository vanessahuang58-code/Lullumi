import { a11yState, Card, Text, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import cloud from '@/assets/brand/times/cloud.png';
import moon from '@/assets/brand/times/moon.png';
import sun from '@/assets/brand/times/sun.png';
import { moods, type Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { playful } from '@/theme/themes';
import { BouncyHeading } from '@/ui/BouncyHeading';
import { Twinkle } from '@/ui/Twinkle';

/** The little stars round the sleepy moon, as percentages of its box. */
const stars = [
  { left: 4, top: 26, size: 18 },
  { left: 92, top: 14, size: 24 },
  { left: 84, top: 72, size: 14 },
  { left: 14, top: 88, size: 12 },
] as const;

/** One of the two times of day to pick: a sleepy moon among stars, or a smiling sun and a passing cloud. */
export function VibeTile({
  kind,
  selected,
  onPick,
}: {
  readonly kind: Mood;
  readonly selected: boolean;
  readonly onPick: () => void;
}) {
  const still = useReducedMotion();
  const look = looks[kind];
  return (
    <Animated.View style={[styles.tile, selected && !still && motion.bounce]}>
      <Card
        interactive="true"
        padding="4"
        radius="lg"
        accessibilityRole="radio"
        {...a11yState({ checked: selected })}
        onPress={onPick}
        style={[styles.card, look.card, selected && styles.picked]}
      >
        <View style={styles.art} accessible={false} aria-hidden>
          <Animated.View style={[styles.face, !still && motion.rock]}>
            <Image
              source={kind === 'bedtime' ? moon : sun}
              alt=""
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
          {kind === 'bedtime' ? (
            stars.map(({ left, top, size }, i) => (
              <Twinkle
                key={i}
                light="star"
                size={size}
                seconds={3 + i * 0.5}
                wait={i * 2.1}
                still={still}
                style={{ left: `${left}%`, top: `${top}%` }}
              />
            ))
          ) : (
            <Animated.View style={[styles.cloud, !still && motion.drift]}>
              <Image source={cloud} alt="" style={StyleSheet.absoluteFill} />
            </Animated.View>
          )}
        </View>
        <BouncyHeading
          level={3}
          style={styles.name}
          letter={(letter) => <Text style={[styles.letter, look.words]}>{letter}</Text>}
        >
          {moods[kind].vibe}
        </BouncyHeading>
        <Text role="bodySm" style={[styles.feel, look.words]}>
          {moods[kind].feel}
        </Text>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // Side by side even on a phone.
  tile: { flexGrow: 1, flexBasis: 130 },
  card: { flexGrow: 1, alignItems: 'center' },
  // Round the outside, so picking never moves the words.
  picked: { boxShadow: `0 0 0 3px ${brand.violet}, 0 0 20px ${brand.lightLineGlow}` },
  art: { width: 108, height: 88, alignItems: 'center' },
  face: { width: 88, height: 88 },
  cloud: { position: 'absolute', left: 58, top: 54, width: 58, height: 34 },
  name: { justifyContent: 'center', marginTop: 8, marginBottom: 6 },
  // Round and bouncy, for the two words children look for first.
  letter: {
    fontFamily: playful,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: 600,
  },
  feel: { textAlign: 'center' },
});

const looks = {
  bedtime: StyleSheet.create({
    card: { backgroundImage: brand.dusk },
    words: { color: brand.duskText },
  }),
  daytime: StyleSheet.create({
    card: { backgroundImage: brand.morning },
    words: { color: brand.morningText },
  }),
};

const sway = {
  animationDirection: 'alternate',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-in-out',
} as const;

const motion = css.create({
  bounce: {
    animationName: css.keyframes({
      '0%': { transform: [{ scale: 1 }] },
      '30%': { transform: [{ scale: 0.97 }] },
      '65%': { transform: [{ scale: 1.015 }] },
      '100%': { transform: [{ scale: 1 }] },
    }),
    animationDuration: '0.5s',
    animationTimingFunction: 'ease-out',
  },
  rock: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '-2.5deg' }] },
      '100%': { transform: [{ rotate: '2.5deg' }] },
    }),
    animationDuration: '5s',
  },
  drift: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: 6 }] },
      '100%': { transform: [{ translateX: -10 }] },
    }),
    animationDuration: '7s',
  },
});
