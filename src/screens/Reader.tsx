import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTimeOfDay } from '@/modes/useMode';
import { BookReader } from '@/reader/BookReader';
import { getLanguage } from '@/language/language';
import { BookLoadError, getBook } from '@/reader/books';
import { LockedBook } from '@/reader/LockedBook';
import { useLocked } from '@/stories/useLocked';
import { Notice } from '@/ui/Notice';
import { SkyPage } from '@/ui/Page';
import { StarTap } from '@/ui/StarTap';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/** Reads one book, named in the address (`?book=`), from its cover to goodnight. */
export function Reader() {
  const params = useLocalSearchParams<{ book?: string; resume?: string }>();
  const hydrated = useHydrated();
  // The address and saved settings are only known once the page is running.
  if (!hydrated) return <OpeningBook />;
  if (typeof params.book !== 'string') return <NoBook />;
  return (
    <ErrorBoundary key={params.book} fallbackComponent={CouldNotOpen}>
      <Suspense fallback={<OpeningBook />}>
        <OpenBook id={params.book} resume={params.resume !== undefined} />
      </Suspense>
    </ErrorBoundary>
  );
}

/** On slow internet this can take a while, so on the web a game lies over the spinner,
    or by night a calm sky. */
function OpeningBook() {
  const text = 'Opening the book…';
  const { mode, settings } = useTimeOfDay();
  return (
    <View style={styles.opening}>
      <Waiting text={text} />
      <StarTap text={text} night={settings && mode === 'night'} />
    </View>
  );
}

/** Loads the book's words, in the family's language when it is translated, then reads it. */
function OpenBook({ id, resume }: { readonly id: string; readonly resume: boolean }) {
  const { language } = useSuspense(getLanguage);
  const locked = useLocked();
  const book = useSuspense(getBook, { book: id, language });
  if (!book) return <NoBook />;
  if (locked(id))
    return (
      <SkyPage>
        <LockedBook id={id} title={book.story.title} />
      </SkyPage>
    );
  return (
    <>
      <Screen.Screen options={{ title: book.story.title }} />
      <BookReader book={book} resume={resume} />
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
    <Link href="/library" dismissTo asChild>
      <Button tone="accent" variant={variant} size="lg">
        Go to the shelf
      </Button>
    </Link>
  );
}

const styles = StyleSheet.create({
  opening: { flex: 1 },
});
