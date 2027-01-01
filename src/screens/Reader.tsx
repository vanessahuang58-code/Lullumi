import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, useEffect, useEffectEvent } from 'react';
import { StyleSheet, View } from 'react-native';

import { BookReader } from '@/reader/BookReader';
import { getLanguage } from '@/language/language';
import { BookLoadError, getBook } from '@/reader/books';
import { Notice } from '@/ui/Notice';
import { useHydrated } from '@/ui/useHydrated';
import { WaitingWithGame } from '@/ui/WaitingWithGame';

/** Reads one book, named in the address (`?book=`), from its cover to goodnight. */
export function Reader() {
  const params = useLocalSearchParams<{ book?: string }>();
  const hydrated = useHydrated();
  // The address and saved settings are only known once the page is running.
  if (!hydrated) return <OpeningBook />;
  if (typeof params.book !== 'string') return <NoBook />;
  return (
    <ErrorBoundary key={params.book} fallbackComponent={CouldNotOpen}>
      <Suspense fallback={<OpeningBook />}>
        <OpenBook id={params.book} />
      </Suspense>
    </ErrorBoundary>
  );
}

const OpeningBook = () => <WaitingWithGame text="Opening the book…" />;

/** Loads the book's words, in the family's language when it is translated, then reads it. */
function OpenBook({ id }: { readonly id: string }) {
  const { language } = useSuspense(getLanguage);
  const book = useSuspense(getBook, { book: id, language });
  if (!book) return <NoBook />;
  return (
    <>
      <Screen.Screen options={{ title: book.story.title }} />
      <BookReader book={book} />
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
  const retryNow = useEffectEvent(retry);
  useEffect(() => {
    // The iPhone app has no such event, and its books are on the device.
    const back = () => retryNow();
    globalThis.addEventListener?.('online', back);
    return () => globalThis.removeEventListener?.('online', back);
  }, []);
  if (globalThis.navigator?.onLine === false) {
    return (
      <View style={styles.offline}>
        <WaitingWithGame text="No internet right now. Your book will open as soon as it’s back." />
        <View style={styles.shelf}>
          <ShelfLink variant="soft" />
        </View>
      </View>
    );
  }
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

const styles = StyleSheet.create({
  offline: { flex: 1 },
  shelf: { padding: 16, alignItems: 'center' },
});
