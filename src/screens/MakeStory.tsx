import { ErrorBoundary, useSuspense } from '@data-client/react';
import { Button, Stack } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, useDeferredValue, useEffect, useMemo, useState } from 'react';

import { artStyles } from '@/artStyles/catalog';
import { recommend } from '@/artStyles/recommend';
import { StylePicker } from '@/artStyles/StylePicker';
import { BookReader } from '@/reader/BookReader';
import type { Book } from '@/reader/books';
import { getMadeStory, getStoryMakerReady } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';
import { IdeaBox, KindPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { useStoryStarter } from '@/storyMaker/useStoryStarter';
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
    hero: 'painted',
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
  const { idea, kind } = starter;
  const [picked, setPicked] = useState<number | undefined>(undefined);
  // The looks that fit the idea, worked out again as the child types (without holding up typing).
  const lookFor = useDeferredValue(idea);
  const looks = useMemo(
    () => recommend(lookFor, artStyles, { bedtime: kind === 'bedtime' }),
    [lookFor, kind],
  );
  // A pick that no longer suits the story (a day style once it is a bedtime story) is dropped.
  const pickedStyle = [...looks.top, ...looks.more].some((r) => r.style.number === picked)
    ? picked
    : undefined;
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

          <KindPicker starter={starter} />

          <StylePicker top={looks.top} more={looks.more} picked={pickedStyle} onPick={setPicked} />

          <MakeRow starter={starter} pictureStyle={pickedStyle ?? looks.top[0]?.style.number} />
        </Stack>
      </Glass>
    </SkyPage>
  );
}
