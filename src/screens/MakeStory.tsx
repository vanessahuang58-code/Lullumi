import { ErrorBoundary, useSuspense } from '@data-client/react';
import { Button, Stack } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, useEffect } from 'react';

import { PromiseUpdateLink } from '@/account/PromiseUpdate';
import { BookReader } from '@/reader/BookReader';
import type { Book } from '@/reader/books';
import { getMadeStory, getStoryMakerReady } from '@/storyMaker/endpoints';
import { useLivePictures } from '@/storyMaker/livePictures';
import { pictureOf } from '@/storyMaker/pictures';
import { IdeaBox, KindPicker, LengthPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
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
  // Each page shows the child and Lumi in the story's kind of place, which
  // drifts and twinkles like the shelf's unpainted books, until the picture
  // maker has painted it.
  const pictures = useLivePictures(made, pictureOf(made));
  const book: Book = { story: made.story, pictures, hero: 'painted' };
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
        spoken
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
  // Load the word list while the child types, not after they tap Make.
  useEffect(getStoryMakerReady, []);

  if (starter.stop) {
    return (
      <SkyPage wide>
        <Screen.Screen options={{ title: 'Make a story' }} />
        <StoryStopCard stop={starter.stop} starter={starter} level="1" />
      </SkyPage>
    );
  }

  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Glass>
        <Stack gap="5">
          <GlowHeading level="1" size="lg">
            ✨ Make a new story
          </GlowHeading>

          <IdeaBox spoken starter={starter} />

          {/* A story starter already has its kind. */}
          {starter.spark ? null : <KindPicker spoken starter={starter} />}

          <LengthPicker spoken starter={starter} />

          <MakeRow starter={starter} />
          <PromiseUpdateLink />
        </Stack>
      </Glass>
    </SkyPage>
  );
}
