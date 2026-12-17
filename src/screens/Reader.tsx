import { Button, Heading, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense } from 'react';

import { BookReader } from '@/reader/BookReader';
import { findBook } from '@/reader/books';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

function Opening() {
  return (
    <Waiting>
      <Text role="bodySm" tone="secondary">
        Opening the book…
      </Text>
    </Waiting>
  );
}

/** Reads one book, named in the address (`?book=`), from its cover to goodnight. */
export function Reader() {
  const params = useLocalSearchParams<{ book?: string }>();
  const hydrated = useHydrated();
  // The address and saved settings are only known once the page is running.
  if (!hydrated) return <Opening />;
  const book = findBook(params.book);
  if (!book) return <NoBook />;
  return (
    <>
      <Screen.Screen options={{ title: book.story.title }} />
      <Suspense fallback={<Opening />}>
        <BookReader key={book.story.id} book={book} />
      </Suspense>
    </>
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
