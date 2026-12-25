import { Button, Stack } from '@reactive/silk-native';
import { Suspense, useEffect, useState } from 'react';

import { getStoryMakerReady } from '@/storyMaker/endpoints';
import { IdeaBox, KindPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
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
  // The kinds take a lot of room, so they open only when asked for.
  const [kindsOpen, setKindsOpen] = useState(false);
  return (
    <Glass>
      <Stack gap="4">
        <GlowHeading level="2" size="md">
          Make your own story
        </GlowHeading>
        <IdeaBox starter={starter} />
        {kindsOpen && starter ? (
          <KindPicker starter={starter} />
        ) : (
          <Button
            variant="ghost"
            tone="accent"
            size="sm"
            disabled={!starter}
            onPress={() => setKindsOpen(true)}
          >
            🎭 Pick a kind of story
          </Button>
        )}
        <MakeRow starter={starter} />
      </Stack>
    </Glass>
  );
}
