import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, useState } from 'react';

import { BookReader } from '@/reader/BookReader';
import { getLanguage } from '@/language/language';
import { BookLoadError, getBook } from '@/reader/books';
import { getBookmark } from '@/reader/settings';
import { bookSteps, resumeStep } from '@/reader/steps';
import { moodsOf } from '@/stories/catalog';
import { Notice } from '@/ui/Notice';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

const opening = 'Opening the book…';

/**
 * Reads one book, named in the address (`?book=`), from its cover to goodnight. A book for both
 * day and bedtime is read for the one in the address (`?mood=`), as the shelf it came from sets.
 * From a shelf of every book, one with a place saved at bedtime opens for bedtime, to keep reading.
 */
export function Reader() {
  const params = useLocalSearchParams<{ book?: string; mood?: string }>();
  const hydrated = useHydrated();
  // The address and saved settings are only known once the page is running.
  if (!hydrated) return <Waiting text={opening} />;
  if (typeof params.book !== 'string') return <NoBook />;
  return (
    <ErrorBoundary key={`${params.book} ${params.mood}`} fallbackComponent={CouldNotOpen}>
      <Suspense fallback={<Waiting text={opening} />}>
        <OpenBook id={params.book} mood={params.mood} />
      </Suspense>
    </ErrorBoundary>
  );
}

/** Loads the book's words, in the family's language when it is translated, then reads it. */
function OpenBook({ id, mood }: { readonly id: string; readonly mood?: string }) {
  const { language } = useSuspense(getLanguage);
  const book = useSuspense(getBook, { book: id, language });
  const bookmark = useSuspense(getBookmark, { book: id });
  // Fixed when the book opens: finishing it clears the saved place, and must not turn night to day.
  const [placeSaved] = useState(
    () => !!book && resumeStep(bookSteps({ ...book.story, mood: 'bedtime' }), bookmark.step) > 0,
  );
  if (!book) return <NoBook />;
  const { story } = book;
  const wanted = mood ?? (placeSaved ? 'bedtime' : story.mood);
  const readAs = moodsOf(story).find((kind) => kind === wanted) ?? story.mood;
  return (
    <>
      <Screen.Screen options={{ title: story.title }} />
      <BookReader book={{ ...book, story: { ...story, mood: readAs } }} />
    </>
  );
}

/** The book's words didn't arrive; any other error goes on to the app's error screen. */
function CouldNotOpen({
  error,
  resetErrorBoundary,
}: {
  readonly error: Error;
  readonly resetErrorBoundary: () => void;
}) {
  const ctrl = useController();
  if (!(error instanceof BookLoadError)) throw error;
  const retry = () => {
    // Asks again, then shows the book, or this page if it still can't load.
    ctrl
      .fetch(getBook, { book: error.book, language: error.language })
      .then(resetErrorBoundary, resetErrorBoundary);
  };
  return (
    <Notice
      heading="📖 The book is stuck"
      text="This book couldn’t open. Check the internet connection and try again."
    >
      <Button tone="accent" size="lg" onPress={retry}>
        Try again
      </Button>
      <ShelfLink variant="soft" />
    </Notice>
  );
}

function NoBook() {
  return (
    <>
      <Screen.Screen options={{ title: 'Pick a book' }} />
      <Notice heading="📚 Pick a book" text="This book isn’t on the shelf.">
        <ShelfLink />
      </Notice>
    </>
  );
}

function ShelfLink({ variant }: { readonly variant?: 'soft' }) {
  return (
    <Link href="/library" asChild>
      <Button tone="accent" variant={variant} size="lg">
        Go to the shelf
      </Button>
    </Link>
  );
}
