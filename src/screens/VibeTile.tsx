import { a11yState, Card, Text, useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import cloud from '@/assets/brand/times/cloud.png';
import moon from '@/assets/brand/times/moon.png';
import sun from '@/assets/brand/times/sun.png';
import { moods, type Mood } from '@/stories/catalog';
import { brand, playful } from '@/theme/palette';
import { BouncyHeading } from '@/ui/BouncyHeading';
import { Stars } from '@/ui/Twinkle';
import { fluid, useWide } from '@/ui/wide';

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
  const wide = useWide();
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
        {/* One picture in layers: the cloud passes over the sun. */}
        <View style={[styles.art, wide && styles.bigArt]} accessible={false} aria-hidden role="img">
          <Animated.View style={[styles.face, !still && motion.rock]}>
            <Image source={look.face} alt="" style={StyleSheet.absoluteFill} />
          </Animated.View>
          {kind === 'bedtime' ? (
            <Stars places={stars} still={still} />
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
  bigArt: { transform: [{ scale: 1.5 }], marginVertical: 26 },
  face: { width: 88, height: 88 },
  cloud: { position: 'absolute', left: 58, top: 54, width: 58, height: 34 },
  name: { justifyContent: 'center', marginTop: 8, marginBottom: 6 },
  // Round and bouncy, for the two words children look for first.
  letter: {
    fontFamily: playful,
    fontSize: fluid(23, 1.9, 34),
    lineHeight: fluid(28, 2.3, 42),
    fontWeight: 600,
  },
  feel: { textAlign: 'center', fontSize: fluid(14, 1.05, 19), lineHeight: fluid(20, 1.5, 27) },
});

const looks = {
  bedtime: {
    face: moon,
    card: { backgroundImage: brand.dusk },
    words: { color: brand.duskText },
  },
  daytime: {
    face: sun,
    card: { backgroundImage: brand.morning },
    words: { color: brand.morningText },
  },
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
