import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button, Heading, Spinner, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { BookReader } from '@/reader/BookReader';
import { BookLoadError, getBook } from '@/reader/books';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

/** Reads one book, named in the address (`?book=`), from its cover to goodnight. */
export function Reader() {
  const params = useLocalSearchParams<{ book?: string }>();
  const hydrated = useHydrated();
  // The address and saved settings are only known once the page is running.
  if (!hydrated) return <Waiting />;
  if (typeof params.book !== 'string') return <NoBook />;
  return (
    <ErrorBoundary key={params.book} fallbackComponent={CouldNotOpen}>
      <Suspense fallback={<Waiting />}>
        <OpenBook id={params.book} />
      </Suspense>
    </ErrorBoundary>
  );
}

/** Loads the book's words, then reads it. */
function OpenBook({ id }: { readonly id: string }) {
  const book = useSuspense(getBook, { book: id });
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
    ctrl.fetch(getBook, { book: error.book }).then(resetErrorBoundary, resetErrorBoundary);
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

function Waiting() {
  return (
    // The layout check waits for this to go before it measures the page.
    <View style={styles.waiting} testID="waiting">
      <Spinner size="lg" />
      <Text role="bodySm" tone="secondary">
        Opening the book…
      </Text>
    </View>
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

/** A page that says why there's no book to read right now, and what to do instead. */
function Notice({
  heading,
  text,
  children,
}: {
  readonly heading: string;
  readonly text: string;
  readonly children: ReactNode;
}) {
  return (
    <Page>
      <Stack gap="4" align="center">
        <Heading level="1" size="lg">
          {heading}
        </Heading>
        <Text role="body" tone="secondary">
          {text}
        </Text>
        {children}
      </Stack>
    </Page>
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
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
