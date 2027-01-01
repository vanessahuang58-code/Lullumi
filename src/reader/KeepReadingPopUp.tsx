import { useSuspense } from '@data-client/react';
import { Dialog, Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { Sky } from '@/dashboard/Sky';
import { getModeSettings, getTonight, nightOf, storiesAsleep } from '@/modes/settings';
import type { TimeOfDay } from '@/modes/time';
import { moodAt, useClock } from '@/modes/useMode';
import { brand, playful } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkButton } from '@/ui/SparkLink';

import { useOpenBooks } from './openBooks';
import { takeOffer } from './openings';
import { readerWords } from './readerWords';

// The dashboard is in English, like the titles on it.
const copy = readerWords.en;

/**
 * Over the whole dashboard, once each time the app is opened (Vanessa, 12-28):
 * the book the child read last and hasn't finished, to go on with or to close.
 */
export function KeepReadingPopUp({ time }: { readonly time: TimeOfDay }) {
  const modes = useSuspense(getModeSettings);
  const night = useClock((now) => nightOf(now, modes.dayFrom), `${modes.dayFrom}`);
  const tonight = useSuspense(getTonight, { night });
  // Only a book that opens now: the others sleep, and so do all of them once the night's are over.
  const [last] = useOpenBooks(moodAt[time]);
  const book = time === 'night' && storiesAsleep(tonight, modes) ? undefined : last;
  /** From opening the app until the child closes the pop-up or goes elsewhere. */
  const [offering, setOffering] = useState(false);
  // The dashboard stays under every page opened from it, so it offers only while it shows.
  useFocusEffect(
    useCallback(() => {
      const offer = () => {
        if (takeOffer()) setOffering(true);
      };
      offer();
      const watching = AppState.addEventListener('change', (state) => {
        if (state === 'active') offer();
      });
      return () => {
        watching.remove();
        setOffering(false);
      };
    }, []),
  );
  const { width, height } = useWindowDimensions();
  const still = useReducedMotion();
  if (!book) return null;

  const close = () => setOffering(false);
  const line = copy.waitsAt(book.title, book.page);
  // Side by side where the screen is wide, so it fits a phone on its side too.
  const wide = width > height;
  const cover = wide ? Math.min(height * 0.5, 400) : Math.min(width * 0.62, height * 0.28, 340);
  const words = time === 'night' ? styles.light : styles.dark;
  return (
    <Dialog.Root open={offering} onOpenChange={close}>
      <Dialog.Content
        testID="keep-reading"
        overlayStyle={styles.veil}
        style={[styles.page, { width, height }]}
      >
        <Sky at={time} />
        <Animated.View style={[styles.middle, wide && styles.beside, !still && motion.popping]}>
          {/* No onPress on these links: it would take the place of their own step to the page. */}
          <Link href={book.href} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`Go back to ${book.title}`}
              style={styles.cover}
            >
              <Image
                source={book.cover}
                style={[styles.picture, { width: cover }]}
                accessible={false}
                alt=""
              />
            </Pressable>
          </Link>
          <View style={[styles.words, wide && styles.shrink]}>
            <Dialog.Title size={width < 360 ? 'lg' : 'xl'} style={[styles.title, words]}>
              Keep reading?
            </Dialog.Title>
            <View style={styles.line}>
              <Text role="body" style={[styles.center, styles.shrink, styles.sentence, words]}>
                {line}
              </Text>
              <ReadToMe
                size="small"
                text={`Keep reading? ${copy.waitsAloud(book.title)}`}
                label={copy.readItToMe}
              />
            </View>
            <View style={styles.button}>
              <Link href={book.href} asChild>
                <SparkButton>{copy.keepReading}</SparkButton>
              </Link>
            </View>
          </View>
        </Animated.View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={close}
          style={styles.close}
        >
          <Text style={styles.cross} accessible={false}>
            ✕
          </Text>
        </Pressable>
      </Dialog.Content>
    </Dialog.Root>
  );
}

const styles = StyleSheet.create({
  veil: { padding: 0 },
  page: {
    maxWidth: '100%',
    maxHeight: '100%',
    padding: 0,
    borderWidth: 0,
    borderRadius: 0,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.night,
  },
  middle: { alignItems: 'center', gap: 20, paddingHorizontal: 24, maxWidth: 520 },
  beside: { flexDirection: 'row', gap: 40, maxWidth: 960 },
  words: { alignItems: 'center', gap: 16 },
  title: { fontFamily: playful, fontWeight: 700, textAlign: 'center' },
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  sentence: { fontSize: 19, lineHeight: 27 },
  light: { color: brand.moonlight },
  dark: { color: brand.night },
  cover: { borderRadius: 24, boxShadow: `0 0 60px 10px ${brand.silverGlow}` },
  picture: { aspectRatio: 3 / 4, borderRadius: 24 },
  button: { alignItems: 'center' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  close: {
    position: 'absolute',
    top: 18,
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: brand.glassEdge,
    backgroundImage: brand.nightGlass,
  },
  cross: { fontSize: 24, lineHeight: 30, color: brand.moonlight },
});

const motion = css.create({
  popping: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.85 }] },
      '70%': { opacity: 1, transform: [{ scale: 1.03 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    }),
    animationDuration: '0.6s',
    animationTimingFunction: 'ease-out',
  },
});
