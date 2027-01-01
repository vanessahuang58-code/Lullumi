import { useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { say } from '@/reading/speech';
import { getWordBank, knowItAfter, type SavedWord } from '@/reading/wordBank';
import { getStoriesWithWords } from '@/reading/wordStories';
import { useLocked } from '@/stories/useLocked';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { useHydrated } from '@/ui/useHydrated';

/** The child's word stars: every word saved from a story, and books to meet them again. */
export function WordStars() {
  const hydrated = useHydrated();
  return (
    <SkyPage>
      <Screen.Screen options={{ title: 'My word stars' }} />
      <Glass>
        <Stack gap="5">
          <PageTitle back="/library">⭐ My word stars</PageTitle>
          {/* Saved words are only known once the page is running. */}
          {hydrated ? (
            <Suspense fallback={<Spinner size="lg" />}>
              <Words />
            </Suspense>
          ) : (
            <Spinner size="lg" />
          )}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const howStarsWork =
  'Tap a word in a story, then tap the star. It shines here, and you’ll meet it again in more stories.';

function Words() {
  const { words } = useSuspense(getWordBank);
  if (words.length === 0) {
    return (
      <Card padding="5" radius="lg">
        <Stack gap="3" align="center">
          <Text role="headingXl" accessible={false}>
            ☆
          </Text>
          <Inline gap="3" align="center" justify="center" wrap="nowrap">
            <ReadToMe size="small" text={howStarsWork} />
            <Text role="body" style={[styles.center, styles.shrink]}>
              {howStarsWork}
            </Text>
          </Inline>
        </Stack>
      </Card>
    );
  }
  return (
    <Stack gap="6">
      <Inline gap="3" wrap="wrap">
        {words.map((saved) => (
          <WordStar key={saved.word} saved={saved} />
        ))}
      </Inline>
      <Suspense fallback={null}>
        <MeetAgain words={words.map((saved) => saved.word)} />
      </Suspense>
    </Stack>
  );
}

/** The most books to offer. */
const booksToShow = 6;

/** Books whose pages have the saved words in them. */
function MeetAgain({ words }: { readonly words: readonly string[] }) {
  const locked = useLocked();
  const found = useSuspense(getStoriesWithWords, { words: words.join(' ') });
  const stories = found.filter(({ id }) => !locked(id)).slice(0, booksToShow);
  if (stories.length === 0) return null;
  return (
    <Stack gap="3">
      <Heading level="2" size="sm">
        Meet your words again
      </Heading>
      {stories.map(({ id, title, words: inIt }) => (
        <Link key={id} href={{ pathname: '/read', params: { book: id } }} asChild>
          <Button tone="accent" variant="soft" size="lg" style={styles.story}>
            {`📖 ${title} · ⭐ ${inIt.join(', ')}`}
          </Button>
        </Link>
      ))}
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
