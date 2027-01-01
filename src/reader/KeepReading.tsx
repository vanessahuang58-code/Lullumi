import { Pressable, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { readyForTap } from '@/reading/recordedVoice';
import type { Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { GlowHeading } from '@/ui/GlowHeading';
import { Image } from '@/ui/Image';
import { useHydrated } from '@/ui/useHydrated';

import { useOpenBooks } from './openBooks';
import { readerWords } from './readerWords';

// The home page and library are in English, like the titles on them.
const copy = readerWords.en;

/**
 * The book the child read last and hasn't finished, of any mood or one, a tap away from its page;
 * nothing when there is none.
 */
export function KeepReading({ mood }: { readonly mood?: Mood }) {
  // What is saved is only known once the page is running.
  if (!useHydrated()) return null;
  return (
    <Suspense fallback={null}>
      <LeftOff mood={mood} />
    </Suspense>
  );
}

function LeftOff({ mood }: { readonly mood: Mood | undefined }) {
  const [book] = useOpenBooks(mood);
  useEffect(readyForTap, []);
  if (!book) return null;
  return (
    <Link href={book.href} asChild>
      <Pressable
        style={styles.card}
        accessibilityRole="link"
        accessibilityLabel={`Keep reading ${book.title}, page ${book.page} of ${book.pages}`}
      >
        <Image source={book.cover} style={styles.cover} accessible={false} alt="" />
        <View style={styles.words}>
          <Stack gap="1">
            <GlowHeading level="2" size="md" style={styles.light}>
              {copy.keepReading}
            </GlowHeading>
            <Text role="label" style={styles.light}>
              {book.title}
            </Text>
            <Text role="bodySm" style={styles.light}>
              {copy.pageOf(book.page, book.pages)}
            </Text>
          </Stack>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    padding: 14,
    maxWidth: 480,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: brand.glassEdge,
    backgroundColor: brand.night,
  },
  cover: { width: 96, aspectRatio: 3 / 4, borderRadius: 14 },
  words: { flex: 1 },
  light: { color: brand.moonlight },
});
