import { ErrorBoundary, useSuspense } from '@data-client/react';
import { Button, Stack } from '@reactive/silk-native';
import {
  Link,
  Stack as Screen,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import {
  Suspense,
  useCallback,
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from 'react';
import { StyleSheet } from 'react-native';

import { PromiseUpdateLink } from '@/account/PromiseUpdate';
import { looksSeen, noteLooks } from '@/artStyles/looksSeen';
import { recommend } from '@/artStyles/recommend';
import { picturedStyles } from '@/artStyles/samples';
import { StylePicker } from '@/artStyles/StylePicker';
import { useKeepTime } from '@/modes/bookTime';
import { BookReader } from '@/reader/BookReader';
import type { Book } from '@/reader/books';
import { BookTabs, type BookTab } from '@/storyMaker/BookTabs';
import { getMadeStory, getStoryMakerReady } from '@/storyMaker/endpoints';
import { kindHint } from '@/storyMaker/kindHints';
import { useLivePictures } from '@/storyMaker/livePictures';
import { pictureOf } from '@/storyMaker/pictures';
import { toldIdea } from '@/storyMaker/sparks';
import { StarterOffer } from '@/storyMaker/StarterOffer';
import { IdeaBox, KindPicker, LengthPicker, MakeRow, StoryStopCard } from '@/storyMaker/StoryStart';
import { storyKindInfo } from '@/storyMaker/types';
import { TrueBookPicker } from '@/storyMaker/TrueBookPicker';
import { useStoryStarter, type StoryStarter } from '@/storyMaker/useStoryStarter';
import { GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { Notice } from '@/ui/Notice';
import { SkyPage } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';
import { fluid } from '@/ui/wide';

const gettingReady = 'Getting the story mixer ready…';

/**
 * The Story mixer: the family types an idea and picks a kind of story, and a
 * new book is made for them; or, with `?type=true`, picks a topic for a true
 * book. `?story=` opens a book made earlier.
 */
export function MakeStory() {
  const params = useLocalSearchParams<{ story?: string; type?: string }>();
  const hydrated = useHydrated();
  // The address and saved stories are only known once the page is running.
  if (!hydrated) return <Waiting text={gettingReady} />;
  if (params.story) {
    return (
      <ErrorBoundary key={params.story} fallbackComponent={StoryGone}>
        <Suspense fallback={<Waiting text="Opening your story…" />}>
          <MadeReader id={params.story} />
        </Suspense>
      </ErrorBoundary>
    );
  }
  return (
    <Suspense fallback={<Waiting text={gettingReady} />}>
      <MakeForm isTrue={params.type === 'true'} />
    </Suspense>
  );
}

function MadeReader({ id }: { readonly id: string }) {
  const made = useSuspense(getMadeStory, { id });
  useKeepTime(made.time);
  // Each page shows the child and Lumi in the story's kind of place, which
  // drifts and twinkles like the shelf's unpainted books, until the picture
  // maker has painted it.
  const pictures = useLivePictures(made, pictureOf(made));
  const book: Book = { story: made.story, pictures, hero: 'painted', time: made.time };
  return (
    <>
      <Screen.Screen options={{ title: made.story.title }} />
      <BookReader key={made.id} book={book} />
    </>
  );
}

/** A made story lives only on the device that made it, so an old or shared link can miss. */
function StoryGone({ error }: { readonly error: Error & { readonly status?: number } }) {
  // Anything else goes on to the app's error screen.
  if (error.status !== 404) throw error;
  return (
    <>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Notice
        heading="✨ This story isn’t here"
        spoken
        text="It may be on another device, or it made room for newer stories. Let’s make a new one!"
      >
        <Link href="/make" asChild>
          <Button tone="accent" size="lg">
            Make a new story
          </Button>
        </Link>
      </Notice>
    </>
  );
}

function MakeForm({ isTrue }: { readonly isTrue: boolean }) {
  const router = useRouter();
  const starter = useStoryStarter();
  // Load the word list while the child types, not after they tap Make. True books don't use it.
  useEffect(() => {
    if (!isTrue) getStoryMakerReady();
  }, [isTrue]);

  if (starter.stop) {
    return (
      <SkyPage wide>
        <Screen.Screen options={{ title: 'Make a story' }} />
        <StoryStopCard stop={starter.stop} starter={starter} level="1" />
      </SkyPage>
    );
  }

  function go(tab: BookTab) {
    router.setParams({ type: tab === 'true' ? tab : undefined });
    if (tab === 'starter') starter.openSpark();
    else starter.closeSpark();
  }

  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Glass>
        <Stack gap="7">
          <GlowHeading level="1" size="lg" style={styles.title}>
            {isTrue ? '🔎 Make a true book' : '✨ Make a new story'}
          </GlowHeading>

          <BookTabs value={isTrue ? 'true' : starter.spark ? 'starter' : 'story'} onChange={go} />

          {isTrue ? (
            <>
              <IdeaBox
                spoken
                tabbed
                starter={starter}
                ask="What do you wonder about?"
                example="Sharks, the Moon, honey bees…"
              />
              <Suspense fallback={<Waiting text="Finding the facts…" />}>
                <TrueBookPicker starter={starter} />
              </Suspense>
            </>
          ) : (
            <>
              <IdeaBox spoken tabbed starter={starter} />
              {/* A story starter already has its kind. */}
              {starter.spark ? null : <KindPicker spoken starter={starter} />}
              <LengthPicker spoken starter={starter} />
              <LookAndMake starter={starter} />
              <PromiseUpdateLink />
            </>
          )}
        </Stack>
      </Glass>
      <StarterOffer
        waiting={
          !isTrue &&
          !starter.spark &&
          !starter.making &&
          !starter.surprise &&
          starter.spoken.shown === '' &&
          starter.spoken.mic !== 'listening'
        }
        onYes={starter.openSpark}
      />
    </SkyPage>
  );
}

/** The looks that fit the idea, to pick one for the pictures, then the button that makes the story. */
function LookAndMake({ starter }: { readonly starter: StoryStarter }) {
  const { spark } = starter;
  // What the child types, or the words so far while they say it.
  const idea = toldIdea(starter.spoken.shown, spark);
  const kind = spark?.kind ?? starter.kind;
  const [picked, setPicked] = useState<number | undefined>(undefined);
  // Worked out again as the child types (without holding up typing).
  const lookFor = useDeferredValue(idea);
  // Back from a story, the next one gets other looks.
  const [seen, setSeen] = useState(looksSeen);
  useFocusEffect(useCallback(() => setSeen(looksSeen()), []));
  const looks = useMemo(
    () =>
      recommend(kind ? `${lookFor} ${storyKindInfo[kind].feel}` : lookFor, picturedStyles, {
        bedtime: (kind ?? kindHint(lookFor)) === 'bedtime',
        seen,
      }),
    [lookFor, kind, seen],
  );
  const shown = looks.top.map((r) => r.style.number);
  const note = useEffectEvent(() => noteLooks(shown, seen));
  useEffect(() => note(), [looks]);
  // A pick that no longer suits the story (a day style once it is a bedtime story) is dropped.
  const pickedStyle = [...looks.top, ...looks.more].some((r) => r.style.number === picked)
    ? picked
    : undefined;
  return (
    <>
      <StylePicker top={looks.top} more={looks.more} picked={pickedStyle} onPick={setPicked} />
      <MakeRow starter={starter} make={() => starter.make(pickedStyle ?? shown[0])} />
    </>
  );
}

const styles = StyleSheet.create({
  // One line, even on a phone.
  title: { fontSize: fluid(24, 7.4, 44), lineHeight: fluid(36, 9.6, 58) },
});
