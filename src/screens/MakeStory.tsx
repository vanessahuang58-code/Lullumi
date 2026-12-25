import { ErrorBoundary, useSuspense } from '@data-client/react';
import { a11yState, Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BookReader } from '@/reader/BookReader';
import type { Book } from '@/reader/books';
import { getMadeStory, getStoryMakerReady } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';
import { IdeaBox, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { storyKindInfo, storyKinds, type StoryKind } from '@/storyMaker/types';
import { useStoryStarter } from '@/storyMaker/useStoryStarter';
import { brand } from '@/theme/palette';
import { GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { Notice } from '@/ui/Notice';
import { SkyPage } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

const gettingReady = 'Getting the story mixer ready…';

/**
 * The Story mixer: the family types an idea and picks a kind of story, and a
 * new book is made for them. `?story=` opens a book made earlier.
 */
export function MakeStory() {
  const params = useLocalSearchParams<{ story?: string }>();
  const hydrated = useHydrated();
  // The address and saved stories are only known once the page is running.
  if (!hydrated) return <Waiting text={gettingReady} />;
  if (params.story) {
    return (
      <ErrorBoundary key={params.story} fallbackComponent={StoryGone}>
        <Suspense fallback={<Waiting text="Opening your story…" />}>
          <MadeReader id={params.story} />
        </Suspense>
      </ErrorBoundary>
    );
  }
  return (
    <Suspense fallback={<Waiting text={gettingReady} />}>
      <IdeaForm />
    </Suspense>
  );
}

function MadeReader({ id }: { readonly id: string }) {
  const made = useSuspense(getMadeStory, { id });
  const picture = pictureOf(made);
  const book: Book = {
    story: made.story,
    // Until made stories are painted, every page shows the child and Lumi in
    // the story's kind of place, which drifts and twinkles like the shelf's
    // unpainted books.
    pictures: made.story.scenes.map(() => picture),
  };
  return (
    <>
      <Screen.Screen options={{ title: made.story.title }} />
      <BookReader key={made.id} book={book} />
    </>
  );
}

/** A made story lives only on the device that made it, so an old or shared link can miss. */
function StoryGone({ error }: { readonly error: Error & { readonly status?: number } }) {
  // Anything else goes on to the app's error screen.
  if (error.status !== 404) throw error;
  return (
    <>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Notice
        heading="✨ This story isn’t here"
        text="It may be on another device, or it made room for newer stories. Let’s make a new one!"
      >
        <Link href="/make" asChild>
          <Button tone="accent" size="lg">
            Make a new story
          </Button>
        </Link>
      </Notice>
    </>
  );
}

function IdeaForm() {
  const starter = useStoryStarter();
  const [kind, setKind] = useState<StoryKind | undefined>(undefined);
  // Load the word list while the child types, not after they tap Make.
  useEffect(getStoryMakerReady, []);

  if (starter.stop) {
    return (
      <SkyPage>
        <Screen.Screen options={{ title: 'Make a story' }} />
        <StoryStopCard stop={starter.stop} starter={starter} level="1" />
      </SkyPage>
    );
  }

  return (
    <SkyPage>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Glass>
        <Stack gap="5">
          <GlowHeading level="1" size="lg">
            ✨ Make a new story
          </GlowHeading>

          <IdeaBox starter={starter} />

          <Stack gap="2">
            <Text role="label">What kind of story?</Text>
            <View
              style={styles.kinds}
              accessibilityRole="radiogroup"
              accessibilityLabel="Kind of story"
            >
              {storyKinds.map((k) => {
                const selected = k === kind;
                return (
                  <Card
                    key={k}
                    interactive="true"
                    padding="3"
                    radius="lg"
                    style={[styles.kind, selected && styles.selected]}
                    accessibilityRole="radio"
                    {...a11yState({ checked: selected })}
                    onPress={() => setKind(selected ? undefined : k)}
                  >
                    <Inline gap="3" align="center" wrap="nowrap">
                      <Text role="body" style={styles.icon}>
                        {storyKindInfo[k].icon}
                      </Text>
                      <Stack gap="1" style={styles.shrink}>
                        <Heading level="3" size="sm">
                          {storyKindInfo[k].label}
                        </Heading>
                        <Text role="bodySm" tone="secondary">
                          {storyKindInfo[k].feel}
                        </Text>
                      </Stack>
                    </Inline>
                  </Card>
                );
              })}
            </View>
          </Stack>

          <MakeRow starter={starter} onMake={() => starter.make(kind)} />
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const styles = StyleSheet.create({
  kinds: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kind: { flexGrow: 1, flexBasis: 260 },
  selected: { borderWidth: 2, borderColor: brand.violet },
  icon: { fontSize: 32, lineHeight: 40 },
  shrink: { flexShrink: 1 },
});
