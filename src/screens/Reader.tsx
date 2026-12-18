import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button, Heading, Spinner, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { BookReader } from '@/reader/BookReader';
import { getBook } from '@/reader/books';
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

/** The book's words didn't arrive, most often because the connection dropped. */
function CouldNotOpen({ resetErrorBoundary }: { readonly resetErrorBoundary: () => void }) {
  const { book } = useLocalSearchParams<{ book: string }>();
  const ctrl = useController();
  const retry = () => {
    // Asks again, then shows the book, or this page if it still can't load.
    void ctrl.fetch(getBook, { book }).finally(resetErrorBoundary);
  };
  return (
    <Page>
      <Stack gap="4" align="center">
        <Heading level="1" size="lg">
          📖 The book is stuck
        </Heading>
        <Text role="body" tone="secondary">
          This book couldn’t open. Check the internet connection and try again.
        </Text>
        <Button tone="accent" size="lg" onPress={retry}>
          Try again
        </Button>
        <Link href="/library" asChild>
          <Button tone="accent" variant="soft" size="lg">
            Go to the shelf
          </Button>
        </Link>
      </Stack>
    </Page>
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
    <Page>
      <Screen.Screen options={{ title: 'Pick a book' }} />
      <Stack gap="4" align="center">
        <Heading level="1" size="lg">
          📚 Pick a book
        </Heading>
        <Text role="body" tone="secondary">
          This book isn’t on the shelf.
        </Text>
        <Link href="/library" asChild>
          <Button tone="accent" size="lg">
            Go to the shelf
          </Button>
        </Link>
      </Stack>
    </Page>
  );
}

const styles = StyleSheet.create({
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
