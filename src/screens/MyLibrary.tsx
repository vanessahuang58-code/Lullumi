import { Button, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';

import { allStories } from '@/stories/catalog';
import { getFavorites } from '@/stories/favorites';
import { MadeShelf } from '@/stories/MadeShelf';
import { ShelfRow } from '@/stories/ShelfRow';
import { getMadeStories } from '@/storyMaker/endpoints';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useHydrated } from '@/ui/useHydrated';

/** The books that are this child's own: the ones they gave a heart, and the stories they made. */
export function MyLibrary() {
  const hydrated = useHydrated();
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'My Library' }} />
      <Glass>
        <Stack gap="5">
          <PageTitle>My Library</PageTitle>
          {/* Saved stories are only known once the page is running. */}
          {hydrated ? (
            <Suspense fallback={null}>
              <OwnBooks />
            </Suspense>
          ) : null}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

function OwnBooks() {
  const { books } = useSuspense(getFavorites);
  const made = useSuspense(getMadeStories);
  const loved = books.flatMap((id) => allStories.find((story) => story.id === id) ?? []);
  if (loved.length + made.length === 0) {
    return (
      <Stack gap="4" align="start">
        <Text role="body">Books you give a heart and stories you make will live here.</Text>
        <Link href="/make" asChild>
          <Button tone="accent">✨ Make a story</Button>
        </Link>
      </Stack>
    );
  }
  return (
    <>
      {loved.length > 0 && (
        <ShelfRow name="💜 My Favorites" books={loved.map((story) => ({ story }))} />
      )}
      <MadeShelf />
    </>
  );
}
