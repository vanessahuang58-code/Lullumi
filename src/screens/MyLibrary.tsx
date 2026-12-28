import { Button, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';

import { MadeShelf } from '@/stories/MadeShelf';
import { getMadeStories } from '@/storyMaker/endpoints';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useHydrated } from '@/ui/useHydrated';

/** The books that are this child's own: the stories they made. */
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
              <MadeShelf />
              <NothingYet />
            </Suspense>
          ) : null}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

function NothingYet() {
  if (useSuspense(getMadeStories).length > 0) return null;
  return (
    <Stack gap="4" align="start">
      <Text role="body">The stories you make will live here.</Text>
      <Link href="/make" asChild>
        <Button tone="accent">✨ Make a story</Button>
      </Link>
    </Stack>
  );
}
