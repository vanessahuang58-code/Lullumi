import { Button, Stack } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense, useEffect } from 'react';

import { getStoryMakerReady } from '@/storyMaker/endpoints';
import { IdeaBox, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { useStoryStarter, type StoryStarter } from '@/storyMaker/useStoryStarter';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { useHydrated } from '@/ui/useHydrated';

/** Starts a story right on the home page: type an idea and go, with no sign-up first. */
export function HomeStarter() {
  const hydrated = useHydrated();
  // How many stories are left is saved on the device, so it's only known once the page runs.
  if (!hydrated) return <StarterForm />;
  return (
    <Suspense fallback={<StarterForm />}>
      <Starter />
    </Suspense>
  );
}

function Starter() {
  const starter = useStoryStarter();
  // The word list is big: it waits for a first letter, so just visiting stays quick.
  const typing = starter.idea !== '';
  useEffect(() => {
    if (typing) getStoryMakerReady();
  }, [typing]);
  if (starter.stop) return <StoryStopCard stop={starter.stop} starter={starter} level="2" />;
  return <StarterForm starter={starter} />;
}

function StarterForm({ starter }: { readonly starter?: StoryStarter }) {
  return (
    <Glass>
      <Stack gap="4">
        <GlowHeading level="2" size="md">
          Make your own story
        </GlowHeading>
        <IdeaBox starter={starter} />
        <MakeRow starter={starter} onMake={() => starter?.make()} />
        <Link href="/make" asChild>
          <Button variant="ghost" tone="accent" size="sm">
            🎭 Pick a kind of story
          </Button>
        </Link>
      </Stack>
    </Glass>
  );
}
