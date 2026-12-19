import { useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { books } from '@/reader/books';
import { say } from '@/reading/speech';
import { getWordBank, knowItAfter, storiesWithWords, type SavedWord } from '@/reading/wordBank';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

/** The child's word stars: every word saved from a story, and books to meet them again. */
export function WordStars() {
  const hydrated = useHydrated();
  return (
    <Page>
      <Screen.Screen options={{ title: 'My word stars' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/library" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back to the shelf">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            ⭐ My word stars
          </Heading>
        </Inline>
        {/* Saved words are only known once the page is running. */}
        {hydrated ? (
          <Suspense fallback={<Spinner size="lg" />}>
            <Words />
          </Suspense>
        ) : (
          <Spinner size="lg" />
        )}
      </Stack>
    </Page>
  );
}

function Words() {
  const { words } = useSuspense(getWordBank);
  if (words.length === 0) {
    return (
      <Card padding="5" radius="lg">
        <Stack gap="3" align="center">
          <Text role="headingXl" accessible={false}>
            ☆
          </Text>
          <Text role="body" style={styles.center}>
            Tap a word in a story, then tap the star. It shines here, and you’ll meet it again in
            more stories.
          </Text>
        </Stack>
      </Card>
    );
  }
  const stories = storiesWithWords(
    words.map((saved) => saved.word),
    books.map((book) => book.story),
  );
  return (
    <Stack gap="6">
      <Inline gap="3" wrap="wrap">
        {words.map((saved) => (
          <WordStar key={saved.word} saved={saved} />
        ))}
      </Inline>
      {stories.length > 0 ? (
        <Stack gap="3">
          <Heading level="2" size="sm">
            Meet your words again
          </Heading>
          {stories.map(({ story, words: found }) => (
            <Link key={story.id} href={{ pathname: '/read', params: { book: story.id } }} asChild>
              <Button tone="accent" variant="soft" size="lg" style={styles.story}>
                {`📖 ${story.title} · ⭐ ${found.join(', ')}`}
              </Button>
            </Link>
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
}

/** One saved word: tap to hear it. It fills up as the child meets it, then says "I know it!". */
function WordStar({ saved }: { readonly saved: SavedWord }) {
  const known = saved.met >= knowItAfter;
  const met = Math.min(saved.met, knowItAfter);
  return (
    <View style={styles.star}>
      <Button
        tone="accent"
        variant={known ? 'solid' : 'soft'}
        size="lg"
        accessibilityLabel={`Hear ${saved.word}${known ? ', you know it' : ''}`}
        onPress={() => say(saved.word)}
        style={styles.starButton}
      >
        {`${known ? '🌟' : '⭐'} ${saved.word}`}
      </Button>
      <Text role="bodySm" tone="secondary" style={styles.center}>
        {known ? 'I know it!' : `${'●'.repeat(met)}${'○'.repeat(knowItAfter - met)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  star: { gap: 4, minWidth: 140 },
  starButton: { minHeight: 64 },
  story: { justifyContent: 'flex-start' },
});
