import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Input,
  Spinner,
  Stack,
  Text,
  Tooltip,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import {
  Link,
  Stack as Screen,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BookReader } from '@/reader/BookReader';
import type { Book } from '@/reader/books';
import { getReaderSettings } from '@/reader/settings';
import { tellAGrownUp, TuckedAway } from '@/safety/KindNotes';
import { useKindWords } from '@/safety/useKindWords';
import { getDailyLimit, storiesLeft, useToday } from '@/storyMaker/dailyLimit';
import { getMadeStory, getStoryMakerReady, makeStory } from '@/storyMaker/endpoints';
import { pickFriendPhoto } from '@/storyMaker/friendPhoto';
import { pictureOf, visitorsIn } from '@/storyMaker/pictures';
import { storyKindInfo, storyKinds, type StoryKind } from '@/storyMaker/types';
import { brand } from '@/theme/palette';
import { Notice } from '@/ui/Notice';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';
import { stretchedGrade } from '@/words/grades';

const gettingReady = 'Getting the story mixer ready…';

/**
 * The Story mixer: the family types an idea and picks a kind of story, and a
 * new book is made for them. `?story=` opens a book made earlier.
 */
export function MakeStory() {
  const params = useLocalSearchParams<{ story?: string }>();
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
      <IdeaForm />
    </Suspense>
  );
}

function MadeReader({ id }: { readonly id: string }) {
  const made = useSuspense(getMadeStory, { id });
  const picture = pictureOf(made);
  const book: Book = {
    story: made.story,
    // Until made stories are painted, every page shows the child and Lumi in
    // the story's kind of place, which drifts and twinkles like the shelf's
    // unpainted books.
    pictures: made.story.scenes.map(() => picture),
    visitors: visitorsIn(made),
  };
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

/** The day's new stories are all made: a calm stop, with the ones they made to read again. */
function AllMadeToday() {
  return (
    <>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Notice
        heading="🌙 That’s all the new stories for today"
        text="Lumi will be ready to make more tomorrow. You can read your stories again as many times as you like!"
      >
        <Inline gap="3" justify="center" wrap="wrap" testID="all-made">
          <Link href="/library" asChild>
            <Button tone="accent" size="lg">
              📚 My library
            </Button>
          </Link>
          <Link href="/grown-ups" asChild>
            <Button variant="ghost" tone="neutral" size="lg">
              🔒 For grown-ups
            </Button>
          </Link>
        </Inline>
      </Notice>
    </>
  );
}

function IdeaForm() {
  const ctrl = useController();
  const router = useRouter();
  const settings = useSuspense(getReaderSettings);
  const left = storiesLeft(useSuspense(getDailyLimit), useToday());
  const [idea, setIdea] = useState('');
  const [kind, setKind] = useState<StoryKind | undefined>(undefined);
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const kindWords = useKindWords({ text: idea, onText: setIdea, place: 'idea', listen: true });
  // Load the word list while the child types, not after they tap Make.
  useEffect(getStoryMakerReady, []);
  // "opened": the new story is showing; back here, the form is ready for another.
  const [status, setStatus] = useState<'ready' | 'making' | 'opened' | 'failed'>('ready');
  const making = status === 'making' || status === 'opened';
  // Whether this screen is showing: a story finished after the child left opens nowhere.
  const showing = useRef(true);
  // Back from the story it opened: ready to make another.
  useFocusEffect(
    useCallback(() => {
      showing.current = true;
      setStatus((now) => (now === 'opened' ? 'ready' : now));
      return () => {
        showing.current = false;
      };
    }, []),
  );

  /** Checks the idea and makes a story from it, unless it worried Lumi. */
  function make() {
    const checked = kindWords.finish();
    if (!checked.worried) void makeFrom(checked.text, kind, photo);
  }

  /** After a worry: a calm bedtime story from no idea, so nothing the child typed is in it. */
  function makeCozy() {
    kindWords.startOver();
    void makeFrom('', 'bedtime');
  }

  async function makeFrom(
    storyIdea: string,
    storyKind: StoryKind | undefined,
    storyPhoto?: string,
  ) {
    setStatus('making');
    try {
      const { made } = await ctrl.fetch(makeStory, {
        idea: storyIdea,
        ...(storyKind && { kind: storyKind }),
        ...(storyPhoto && { photo: storyPhoto }),
        mood: storyKind === 'bedtime' ? 'bedtime' : 'daytime',
        // Words the child is reading now: the parent's easier or harder setting counts.
        grade: stretchedGrade(settings.grade, settings.words),
      });
      // The child went elsewhere while it was being made: it is saved, and they stay put.
      if (!showing.current) {
        setStatus('ready');
        return;
      }
      setStatus('opened');
      router.push({ pathname: '/make', params: { story: made.id } });
    } catch (error) {
      console.warn('Could not make a story', error);
      setStatus('failed');
      // It may be that another tab made the last of today's stories: ask how many are left.
      void ctrl.fetch(getDailyLimit);
    }
  }

  if (kindWords.worry !== undefined && !making) {
    return (
      <>
        <Screen.Screen options={{ title: 'Make a story' }} />
        <Notice heading="💛 Lumi is listening" text={tellAGrownUp}>
          <Inline gap="3" justify="center" wrap="wrap" testID="worry">
            <Button tone="accent" size="lg" onPress={makeCozy}>
              🌙 Make a cozy story
            </Button>
            <Button tone="accent" variant="soft" size="lg" onPress={kindWords.startOver}>
              ✏️ New idea
            </Button>
          </Inline>
        </Notice>
      </>
    );
  }

  if (left === 0 && !making) return <AllMadeToday />;

  return (
    <Page>
      <Screen.Screen options={{ title: 'Make a story' }} />
      <Stack gap="5">
        <Heading level="1" size="lg">
          ✨ Make a new story
        </Heading>

        <Stack gap="2">
          <Text role="label" nativeID="story-idea">
            What should the story be about?
          </Text>
          <Input
            size="lg"
            value={idea}
            onChangeText={kindWords.change}
            placeholder="A dragon named Sparkle who loves pancakes…"
            accessibilityLabelledBy="story-idea"
            autoComplete="off"
            maxLength={200}
            multiline
          />
          {kindWords.tuckedAway ? <TuckedAway /> : null}
          <FriendPhoto photo={photo} onChange={setPhoto} disabled={making} />
        </Stack>

        <Stack gap="2">
          <Text role="label">What kind of story?</Text>
          <View
            style={styles.kinds}
            accessibilityRole="radiogroup"
            accessibilityLabel="Kind of story"
          >
            {storyKinds.map((k) => {
              const selected = k === kind;
              return (
                <Card
                  key={k}
                  interactive="true"
                  padding="3"
                  radius="lg"
                  style={[styles.kind, selected && styles.selected]}
                  accessibilityRole="radio"
                  {...a11yState({ checked: selected })}
                  onPress={() => setKind(selected ? undefined : k)}
                >
                  <Inline gap="3" align="center" wrap="nowrap">
                    <Text role="body" style={styles.icon}>
                      {storyKindInfo[k].icon}
                    </Text>
                    <Stack gap="1" style={styles.shrink}>
                      <Heading level="3" size="sm">
                        {storyKindInfo[k].label}
                      </Heading>
                      <Text role="bodySm" tone="secondary">
                        {storyKindInfo[k].feel}
                      </Text>
                    </Stack>
                  </Inline>
                </Card>
              );
            })}
          </View>
        </Stack>

        <Inline gap="3" align="center" wrap="wrap">
          <Button tone="accent" size="lg" disabled={making} onPress={make}>
            {making ? '🪄 Mixing…' : '🪄 Make my story'}
          </Button>
          {making ? (
            <Spinner size="sm" />
          ) : Number.isFinite(left) ? (
            <Text role="bodySm" tone="secondary" testID="stories-left">
              {left} new {left === 1 ? 'story' : 'stories'} left today
            </Text>
          ) : null}
        </Inline>
        {status === 'failed' ? (
          <Text role="body" tone="secondary" testID="make-failed">
            🦊 Lumi dropped the story pages. Tap Make my story to try again.
          </Text>
        ) : null}
      </Stack>
    </Page>
  );
}

const aboutPhoto =
  'Is there a friend Lumi may not know? Add a drawing, a toy or a character, and it joins the story. The picture stays on this device.';

/** Adds the family's own picture of the friend to the story, shows it, and takes it off again. */
function FriendPhoto({
  photo,
  onChange,
  disabled,
}: {
  readonly photo: string | undefined;
  readonly onChange: (photo: string | undefined) => void;
  readonly disabled: boolean;
}) {
  const [failed, setFailed] = useState(false);

  async function pick() {
    setFailed(false);
    try {
      const picked = await pickFriendPhoto();
      // Choosing nothing keeps the picture already there.
      if (picked) onChange(picked);
    } catch (error) {
      console.warn('Could not read the picture', error);
      setFailed(true);
    }
  }

  return (
    <Stack gap="2">
      <Inline gap="3" align="center" wrap="wrap">
        {photo ? (
          <Image
            source={photo}
            style={styles.photo}
            accessibilityLabel="Your picture of a friend for the story"
          />
        ) : null}
        <Button
          tone="accent"
          variant="soft"
          disabled={disabled}
          onPress={() => void pick()}
          testID="add-photo"
        >
          {photo ? '📷 Change picture' : '📷 Add a picture'}
        </Button>
        {photo ? (
          <Button
            tone="neutral"
            variant="ghost"
            disabled={disabled}
            accessibilityLabel="Take the picture off"
            onPress={() => onChange(undefined)}
          >
            ✕
          </Button>
        ) : null}
        <Tooltip.Root>
          <Tooltip.Trigger accessibilityLabel="About pictures" accessibilityHint={aboutPhoto}>
            <Text role="body">ⓘ</Text>
          </Tooltip.Trigger>
          <Tooltip.Content>{aboutPhoto}</Tooltip.Content>
        </Tooltip.Root>
      </Inline>
      {failed ? (
        <Text role="bodySm" tone="secondary" testID="photo-failed">
          🦊 Lumi couldn’t open that picture. Try another one.
        </Text>
      ) : null}
    </Stack>
  );
}

const styles = StyleSheet.create({
  kinds: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kind: { flexGrow: 1, flexBasis: 260 },
  selected: { borderWidth: 2, borderColor: brand.violet },
  icon: { fontSize: 32, lineHeight: 40 },
  photo: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: brand.violet },
  shrink: { flexShrink: 1 },
});
