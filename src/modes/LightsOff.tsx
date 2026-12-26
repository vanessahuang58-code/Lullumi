import { Button, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import type { Language } from '@/language/language';
import { hush, say } from '@/reading/speech';
import { brand, modeColors } from '@/theme/palette';

import { useMusicFadeOut } from './music';

/** The screen goes dark slowly, a moment after the last page appears. */
const fadeOut = css.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

/** The little moon breathes, slowly. */
const breathe = css.keyframes({
  from: { opacity: 0.55, transform: [{ scale: 1 }] },
  to: { opacity: 1, transform: [{ scale: 1.06 }] },
});

/** What the voice says after the last page, in the book's language. */
const goodnight: Readonly<Record<Language, (name: string) => string>> = {
  en: (name) => `Goodnight, ${name}. Sleep tight.`,
  es: (name) => `Buenas noches, ${name}. Que descanses.`,
  zh: (name) => `晚安，${name}。做个好梦。`,
};

/**
 * Lights-off listening: the last page's picture shows for a moment, then the
 * screen fades almost black while the voice reads the page and says
 * goodnight, and the music fades away. The screen stays dark after; a
 * grown-up can turn the lights on.
 */
export function LightsOff({
  text,
  language,
  name,
  onHeard,
  onLightsOn,
}: {
  /** The last page's words. */
  readonly text: string;
  /** The language the page is in, for the voice. */
  readonly language: Language;
  readonly name: string;
  /** The voice finished the page and its goodnight. */
  readonly onHeard: () => void;
  readonly onLightsOn: () => void;
}) {
  const reduced = useReducedMotion();
  const [heard, setHeard] = useState(false);
  useMusicFadeOut();
  const done = useEffectEvent(() => {
    setHeard(true);
    onHeard();
  });
  useEffect(() => {
    let live = true;
    say(text, {
      language,
      onDone: (how) => {
        if (!live) return;
        // Cut off: whatever cut in speaks now, so the book ends without the goodnight.
        if (how === 'cut') {
          done();
          return;
        }
        say(goodnight[language](name), { language, onDone: () => live && done() });
      },
    });
    return () => {
      live = false;
      hush();
    };
  }, [text, language, name]);

  return (
    <Animated.View style={[styles.dark, !reduced && motion.fadeOut]}>
      <Stack gap="5" align="center" style={styles.middle}>
        <Animated.View style={[styles.moon, !reduced && motion.breathe]} accessible={false} />
        <Text role="headingLg" style={styles.words}>
          {heard ? `Goodnight, ${name}.` : 'Lights off. Just listen.'}
        </Text>
        <Text role="bodySm" style={[styles.words, styles.soft]}>
          {heard ? 'Sweet dreams.' : 'The pictures are sleeping. The story goes on.'}
        </Text>
      </Stack>
      <View style={styles.corner}>
        <Button tone="neutral" variant="ghost" size="sm" onPress={onLightsOn}>
          ☀️ Lights on
        </Button>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dark: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: modeColors.lightsOff,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: { paddingHorizontal: 32 },
  moon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: modeColors.moon,
    boxShadow: `0 0 40px 12px ${modeColors.moonGlow}, inset -16px -8px 0 0 ${modeColors.lightsOff}`,
  },
  words: { color: brand.moonlight, opacity: 0.75, textAlign: 'center' },
  soft: { opacity: 0.55 },
  corner: { position: 'absolute', bottom: 24, opacity: 0.6 },
});

const motion = css.create({
  fadeOut: {
    animationName: fadeOut,
    animationDuration: '4s',
    animationDelay: '2s',
    animationFillMode: 'both',
    animationTimingFunction: 'ease-in-out',
  },
  breathe: {
    animationName: breathe,
    animationDuration: '6s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
});
