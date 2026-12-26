import { a11yState, Button, Heading, Stack } from '@reactive/silk-native';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getStoryMakerReady } from '@/storyMaker/endpoints';
import { IdeaBox, KindPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { storyKindInfo } from '@/storyMaker/types';
import { useStoryStarter, type StoryStarter } from '@/storyMaker/useStoryStarter';
import { useHydrated } from '@/ui/useHydrated';

const typingPauseMs = 600;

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
  const { idea } = starter;
  // The word list is big: it waits for the first pause in typing, so visiting stays quick
  // and loading never stalls the letters.
  useEffect(() => {
    if (idea === '') return;
    const timer = setTimeout(getStoryMakerReady, typingPauseMs);
    return () => clearTimeout(timer);
  }, [idea]);
  if (starter.stop) return <StoryStopCard stop={starter.stop} starter={starter} level="2" />;
  return <StarterForm starter={starter} />;
}

function StarterForm({ starter }: { readonly starter?: StoryStarter }) {
  // The kinds take a lot of room, so they open only when asked for.
  const [kindsOpen, setKindsOpen] = useState(false);
  const kind = starter?.kind;
  return (
    <View style={styles.row}>
      <View style={styles.words}>
        <Heading level="2" size="lg">
          Make your own story
        </Heading>
      </View>
      <Stack gap="4" style={styles.form}>
        <IdeaBox starter={starter} />
        <Button
          variant="ghost"
          tone="accent"
          size="sm"
          disabled={!starter}
          {...a11yState({ expanded: kindsOpen })}
          onPress={() => setKindsOpen((open) => !open)}
        >
          {/* Shut, it still says which kind is picked. */}
          {kind
            ? `${storyKindInfo[kind].icon} ${storyKindInfo[kind].label}`
            : '🎭 Pick a kind of story'}
        </Button>
        {kindsOpen && starter ? <KindPicker starter={starter} /> : null}
        <MakeRow starter={starter} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  words: { flexGrow: 1, flexShrink: 1, flexBasis: 260 },
  form: { flexGrow: 2, flexShrink: 1, flexBasis: 300 },
});
