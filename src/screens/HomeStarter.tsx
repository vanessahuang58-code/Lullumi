import { a11yState, Button, Stack, Text } from '@reactive/silk-native';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import lumi from '@/assets/crew/cutout/lumi.webp';
import { getStoryMakerReady } from '@/storyMaker/endpoints';
import { IdeaBox, KindPicker, LengthPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { kindChoiceInfo } from '@/storyMaker/types';
import { useStoryStarter, type StoryStarter } from '@/storyMaker/useStoryStarter';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { Image } from '@/ui/Image';
import { useHydrated } from '@/ui/useHydrated';
import { fluid, useWide } from '@/ui/wide';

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
  const { idea, spark } = starter;
  // The word list is big: it waits for the first pause in typing, so visiting stays quick
  // and loading never stalls the letters.
  useEffect(() => {
    if (idea === '' && !spark) return;
    const timer = setTimeout(getStoryMakerReady, typingPauseMs);
    return () => clearTimeout(timer);
  }, [idea, spark]);
  if (starter.stop) return <StoryStopCard stop={starter.stop} starter={starter} level="2" />;
  return <StarterForm starter={starter} />;
}

function StarterForm({ starter }: { readonly starter?: StoryStarter }) {
  // The kinds take a lot of room, so they open only when asked for.
  const [kindsOpen, setKindsOpen] = useState(false);
  const kind = starter?.kindChoice;
  const wide = useWide();
  return (
    <Glass vines={false} style={styles.frame}>
      <View style={styles.row}>
        <View style={styles.words}>
          <GlowHeading level="2" size="lg" style={styles.title}>
            Make your own story
          </GlowHeading>
          <Text role="body" style={styles.line}>
            Tell Lumi your idea, and a brand-new book is ready to read.
          </Text>
          {wide ? (
            <Image
              source={lumi}
              style={styles.lumi}
              contentFit="contain"
              accessible={false}
              alt=""
            />
          ) : null}
        </View>
        <Stack gap="4" style={styles.form}>
          <IdeaBox starter={starter} />
          {/* A story starter already has its kind. */}
          {starter?.spark ? null : (
            <>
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
                  ? `${kindChoiceInfo[kind].icon} ${kindChoiceInfo[kind].label}`
                  : '🎭 Pick a kind of story'}
              </Button>
              {kindsOpen && starter ? <KindPicker starter={starter} /> : null}
            </>
          )}
          <LengthPicker starter={starter} />
          <MakeRow starter={starter} />
        </Stack>
      </View>
    </Glass>
  );
}

const styles = StyleSheet.create({
  // Space of its own round it on the page, and wider margins inside on a big screen.
  frame: {
    marginVertical: fluid(8, 1.5, 28),
    paddingHorizontal: fluid(22, 4, 72),
    paddingVertical: fluid(28, 3, 52),
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: fluid(20, 3, 56),
    rowGap: 20,
  },
  words: { flexGrow: 1, flexShrink: 1, flexBasis: 260, gap: 12 },
  title: { fontSize: fluid(32, 2.8, 50), lineHeight: fluid(42, 3.6, 64) },
  line: { fontSize: fluid(16, 1.2, 22), lineHeight: fluid(24, 1.8, 32) },
  lumi: { width: '60%', maxWidth: 260, aspectRatio: 1, alignSelf: 'center' },
  form: { flexGrow: 2, flexShrink: 1, flexBasis: 300 },
});
