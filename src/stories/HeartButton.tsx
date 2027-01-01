import { useCache, useController, useFetch } from '@data-client/react';
import { Button, Text, useReducedMotion } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import redHeart from '@/assets/stickers/heart.webp';
import { Sparkles } from '@/avatar/Sparkles';
import { heartGlow } from '@/theme/palette';
import { Image } from '@/ui/Image';

import { getFavorites, setFavorite } from './favorites';

/**
 * Keeps a book in the child's My Library, or takes it out again. A loved book's
 * heart is red, in a soft golden glow. Giving the heart also makes it shine once,
 * which `night` softens and reduced motion skips.
 */
export function HeartButton({
  story,
  label,
  night,
}: {
  readonly story: string;
  readonly label: string;
  readonly night: boolean;
}) {
  const ctrl = useController();
  // Never holds up the book's page.
  useFetch(getFavorites);
  const loved = useCache(getFavorites)?.books.includes(story) ?? false;
  const still = useReducedMotion();
  /** Whether the heart was given on this page: a book that was loved before opens without the shine. */
  const [justGiven, setJustGiven] = useState(false);
  const shines = loved && justGiven && !still;
  const time = night ? 'night' : 'day';

  return (
    <View style={styles.place}>
      {shines && (
        <Animated.View
          pointerEvents="none"
          style={[styles.light, night ? styles.lightNight : styles.lightDay]}
        />
      )}
      <Button
        tone="accent"
        variant="soft"
        size="lg"
        style={[styles.round, loved && lit[time]]}
        accessibilityRole="switch"
        accessibilityLabel={label}
        aria-checked={loved}
        onPress={() => {
          setJustGiven(!loved);
          void ctrl.fetch(setFavorite, { story, loved: !loved });
        }}
      >
        <View style={styles.hearts}>
          <Text role="headingLg" style={[styles.white, loved && styles.hidden]} accessible={false}>
            🤍
          </Text>
          {/* Always there, so it is loaded by the first tap. */}
          <Animated.View
            style={[styles.red, !loved && styles.hidden, shines && !night && styles.pop]}
          >
            <Image source={redHeart} style={styles.picture} accessible={false} />
          </Animated.View>
        </View>
      </Button>
      {shines && (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, night && styles.softStars]}>
          <Sparkles x={size / 2} y={size / 2} reach={size / 2} />
        </View>
      )}
    </View>
  );
}

/** How wide the round button is. */
const size = 52;
/** How wide the red heart's picture is. */
const heartSize = 38;

const popping = css.keyframes({
  '0%': { transform: [{ scale: 0.6 }] },
  '45%': { transform: [{ scale: 1.3 }] },
  '100%': { transform: [{ scale: 1 }] },
});

/** A ring of light that spreads out from the button and fades. */
const spreading = css.keyframes({
  '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
  '30%': { opacity: 1 },
  '100%': { opacity: 0, transform: [{ scale: 1.5 }] },
});

const lit = StyleSheet.create({
  day: {
    backgroundColor: heartGlow.day.face,
    boxShadow: `0 0 0 2.5px ${heartGlow.day.edge}, 0 0 12px 3px ${heartGlow.day.near}, 0 0 26px 4px ${heartGlow.day.far}`,
  },
  night: {
    backgroundColor: heartGlow.night.face,
    boxShadow: `0 0 0 2px ${heartGlow.night.edge}, 0 0 12px 2px ${heartGlow.night.near}, 0 0 22px 3px ${heartGlow.night.far}`,
  },
});

const styles = css.create({
  // At the top, where the buttons beside it put themselves.
  place: { width: size, height: size, alignSelf: 'flex-start' },
  round: {
    width: size,
    height: size,
    borderRadius: size / 2,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  hearts: { width: heartSize, height: heartSize, alignItems: 'center', justifyContent: 'center' },
  white: { fontSize: 26, lineHeight: 32 },
  red: { position: 'absolute', left: 0, top: 0, width: heartSize, height: heartSize },
  picture: { width: heartSize, height: heartSize },
  hidden: { opacity: 0 },
  pop: { animationName: popping, animationDuration: '0.5s', animationTimingFunction: 'ease-out' },
  light: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: size,
    height: size,
    borderRadius: size / 2,
    animationName: spreading,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
  },
  lightDay: { animationDuration: '0.8s', boxShadow: `0 0 30px 12px ${heartGlow.day.near}` },
  lightNight: { animationDuration: '1.4s', boxShadow: `0 0 22px 6px ${heartGlow.night.near}` },
  softStars: { opacity: 0.7 },
});
