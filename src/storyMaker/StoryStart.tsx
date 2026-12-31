import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Input,
  SilkProvider,
  Spinner,
  Stack,
  Text,
  useTheme,
} from '@reactive/silk-native';
import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
} from 'react';
import { StyleSheet, Text as Words, View, type TextInput } from 'react-native';

import { AccountPerks } from '@/account/AccountPerks';
import { accounts } from '@/account/accounts';
import { SignUpButton } from '@/account/SignUpButton';
import { paintingPromise, voicePromise } from '@/family/promise';
import { longestSaid } from '@/safety/safetyNotes';
import { tellAGrownUp, TuckedAway } from '@/safety/KindNotes';
import { brand, lavender, schemeSurfaces } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { ClearableBox, clearRoom } from '@/ui/ClearableBox';
import { InfoTip } from '@/ui/InfoTip';
import { LibraryButton } from '@/ui/LibraryButton';
import { NoticeCard } from '@/ui/Notice';
import { SparkButton } from '@/ui/SparkLink';
import { ReadToMe } from '@/ui/ReadToMe';
import { SmallPrint } from '@/ui/SmallPrint';
import { fluid, useWiderThan } from '@/ui/wide';

import { AskDialog } from './AskDialog';
import { HearIdea } from './HearIdea';
import type { Spark } from './sparks';
import { bookLengthInfo, bookLengths, storyKindInfo, storyKinds, type BookLength } from './types';
import type { StoryStarter, StoryStop } from './useStoryStarter';

/** From here a kind's card has room for its picture beside its words. */
const tablet = 700;

const ideaQuestion = 'What should the story be about?';
const addQuestion = 'What would you add?';
const addHint = 'Take turns! What color is it? What does it wear? Who comes along?';
const kindQuestion = 'What kind of story?';
/** The question, then each kind to pick, for children who can't read the cards. */
const kindsAloud = [
  kindQuestion,
  ...storyKinds.map((kind) => `${storyKindInfo[kind].label}: ${storyKindInfo[kind].feel}`),
].join(' ');

/** The box for the story's idea. Without a starter it rests, while the page gets ready. */
export function IdeaBox({
  starter,
  ask = ideaQuestion,
  example = 'A dragon named Sparkle who loves pancakes…',
  spoken = false,
  tabbed = false,
}: {
  readonly starter?: StoryStarter;
  readonly ask?: string;
  readonly example?: string;
  /** Has speakers that read the question and the child's idea, for children who can't. */
  readonly spoken?: boolean;
  /** Whether the page has its own tab for story starters, so the box offers none. */
  readonly tabbed?: boolean;
}) {
  // Its own on each screen: the home page stays behind the story maker's.
  const label = useId();
  const byDay = useByDay();
  const box = useRef<ComponentRef<typeof TextInput>>(null);
  const talk = starter?.spoken;
  // What the X just emptied, for a child who tapped it by accident.
  const [cleared, setCleared] = useState('');
  const listening = talk?.mic === 'listening';
  const spark = starter?.spark;
  const question = spark ? addQuestion : ask;
  return (
    <Stack gap="4">
      {starter && spark ? <SparkCard starter={starter} picked={spark} tabbed={tabbed} /> : null}
      <Inline gap="3" align="center" wrap="nowrap">
        {spoken ? (
          <ReadToMe
            size="small"
            text={spark ? `${addQuestion} ${addHint}` : ask}
            disabled={listening}
          />
        ) : null}
        <Text role="label" nativeID={label} style={styles.shrink}>
          {question}
        </Text>
      </Inline>
      {/* Where there is a speaker, it says the hint. */}
      {spark && !spoken ? (
        <Text role="bodySm" tone="secondary">
          {addHint}
        </Text>
      ) : null}
      <ByDay>
        <ClearableBox
          label="Clear my idea"
          filled={!!talk?.shown && !listening}
          onClear={() => {
            setCleared(talk?.shown ?? '');
            starter?.changeIdea('');
            box.current?.focus();
          }}
        >
          <Input
            ref={box}
            size="lg"
            value={talk?.shown ?? ''}
            onChangeText={(text) => {
              setCleared('');
              starter?.changeIdea(text);
            }}
            // Reaching for the box to type means the child is done talking.
            onFocus={listening ? talk.stop : undefined}
            readOnly={listening}
            disabled={!starter}
            placeholder={
              !spark
                ? example
                : spark.friend
                  ? `The ${spark.friend.kind} is blue and has a red hat…`
                  : 'It’s a fuzzy raccoon with big feet…'
            }
            accessibilityLabelledBy={label}
            autoComplete="off"
            maxLength={longestSaid}
            multiline
            style={[styles.idea, byDay && styles.mist]}
          />
        </ClearableBox>
      </ByDay>
      {cleared && !talk?.shown ? (
        <Button
          variant="soft"
          tone="accent"
          size="md"
          onPress={() => {
            starter?.changeIdea(cleared);
            setCleared('');
          }}
        >
          ↩️ Bring it back
        </Button>
      ) : null}
      <SayIdea spoken={talk} onKeyboard={() => box.current?.focus()}>
        {spoken ? <HearIdea idea={talk?.shown ?? ''} disabled={listening} /> : null}
      </SayIdea>
      {starter?.tuckedAway ? <TuckedAway /> : null}
      {!tabbed && !spark ? (
        <Button
          variant="soft"
          tone="accent"
          size="md"
          disabled={!starter}
          onPress={starter?.openSpark}
        >
          💡 Need an idea?
        </Button>
      ) : null}
    </Stack>
  );
}

/** The little ideas seen so far, one picked to build on, with a few chances to ask for another. */
function SparkCard({
  starter: { sparks, pickSpark, sparksLeft, anotherSpark, closeSpark },
  picked,
  tabbed,
}: {
  readonly starter: StoryStarter;
  readonly picked: Spark;
  /** Whether another tab closes it. */
  readonly tabbed: boolean;
}) {
  const byDay = useByDay();
  return (
    <ByDay>
      <Stack gap="3" testID="sparks">
        {sparks.length > 1 ? <Text role="label">Which one do you like best?</Text> : null}
        <View
          style={styles.sparks}
          accessibilityRole="radiogroup"
          accessibilityLabel="Story starters"
        >
          {sparks.map((spark) => {
            const selected = spark === picked;
            return (
              <Inline key={spark.premise} gap="3" align="center" wrap="nowrap">
                <ReadToMe size="small" text={spark.text} label="Read the story starter to me" />
                <Card
                  interactive="true"
                  padding="4"
                  radius="lg"
                  style={[
                    styles.spark,
                    byDay && styles.mist,
                    selected && styles.selected,
                    byDay && selected && styles.pickedByDay,
                  ]}
                  accessibilityRole="radio"
                  accessibilityLabel={spark.text}
                  {...a11yState({ checked: selected })}
                  onPress={() => pickSpark(spark)}
                  testID={selected ? 'spark' : undefined}
                >
                  <Text role="body">{spark.text}</Text>
                </Card>
              </Inline>
            );
          })}
        </View>
        <Inline gap="2" align="center" wrap="wrap">
          <Button
            variant="soft"
            tone="accent"
            size="sm"
            disabled={sparksLeft === 0}
            onPress={anotherSpark}
          >
            {`🔄 Try another one (${sparksLeft} left)`}
          </Button>
          {sparksLeft === 0 ? (
            <InfoTip label="About: Try another one">
              That was the last one! Pick your favorite and build on it together, or tell Lumi your
              own idea.
            </InfoTip>
          ) : null}
          {tabbed ? null : (
            <Button variant="ghost" tone="accent" size="sm" onPress={closeSpark}>
              ✏️ Use my own idea
            </Button>
          )}
        </Inline>
      </Stack>
    </ByDay>
  );
}

/** By day the maker is lavender; the night colors are the theme's own. */
function useByDay(): boolean {
  return useTheme().theme.colorScheme === 'light';
}

/** The microphone under the idea box: a tap to talk, and another when done. */
function SayIdea({
  spoken,
  onKeyboard,
  children,
}: {
  readonly spoken: StoryStarter['spoken'] | undefined;
  /** Opens the keyboard, for a device that can only listen through it. */
  readonly onKeyboard: () => void;
  /** Another button for the same row. */
  readonly children?: ReactNode;
}) {
  const [asked, setAsked] = useState(false);
  const mic = spoken?.mic ?? 'off';
  const byKeyboard = asked && mic === 'keyboard';
  const openKeyboard = useEffectEvent(onKeyboard);
  // Found out only after the tap, such as when the microphone isn't allowed.
  useEffect(() => {
    if (byKeyboard) openKeyboard();
  }, [byKeyboard]);
  const listening = mic === 'listening';
  return (
    <Stack gap="2">
      {/* Right under the box, where the open keyboard doesn't cover it. */}
      {byKeyboard ? (
        <Text role="body" testID="keyboard-mic">
          Now tap the little 🎤 on your keyboard and say your idea.
        </Text>
      ) : null}
      <Inline gap="3" align="center" wrap="wrap">
        <Button
          tone="accent"
          variant={listening ? 'solid' : 'outline'}
          size="lg"
          disabled={!spoken || mic === 'readying'}
          onPress={() => {
            if (listening) return spoken?.stop();
            setAsked(true);
            // Straight from the tap, or an iPhone won't open its keyboard.
            if (mic === 'keyboard') onKeyboard();
            else spoken?.start();
          }}
        >
          {listening ? '👂 Listening… tap when done' : '🎤 Say it out loud'}
        </Button>
        {mic === 'readying' ? <Spinner size="sm" /> : null}
        {spoken ? <VoicePromise mic={mic} /> : null}
        {children}
      </Inline>
    </Stack>
  );
}

/** What happens to the child's voice, behind the star beside the button. */
function VoicePromise({ mic }: { readonly mic: StoryStarter['spoken']['mic'] }) {
  return (
    <SmallPrint label="About: your voice">
      {mic === 'keyboard' ? voicePromise.keyboard : voicePromise.beside}
    </SmallPrint>
  );
}

/** Dark words for the lavender boxes, which stay pale on a computer whose own look is dark. */
function ByDay({ children }: { readonly children: ReactNode }) {
  const { theme } = useTheme();
  return <SilkProvider theme={useByDay() ? themes.light : theme}>{children}</SilkProvider>;
}

/** The kinds of story to pick from; picking the same one again lets it go. */
export function KindPicker({
  starter: { kind, pickKind },
  spoken = false,
}: {
  /** Has a speaker that reads the question and the kinds, for children who can't. */
  readonly spoken?: boolean;
  readonly starter: Pick<StoryStarter, 'kind' | 'pickKind'>;
}) {
  const byDay = useByDay();
  // A phone shows two in a row, with fewer words; the speaker still reads them all.
  const roomy = useWiderThan(tablet);
  return (
    <Stack gap="4">
      <Inline gap="3" align="center" wrap="nowrap">
        {spoken ? (
          <ReadToMe size="small" text={kindsAloud} label={`Read it to me: ${kindQuestion}`} />
        ) : null}
        <Text role="label" style={styles.shrink}>
          {kindQuestion}
        </Text>
      </Inline>
      <ByDay>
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
                style={[
                  roomy ? styles.kind : styles.smallKind,
                  byDay && styles.mist,
                  selected && styles.selected,
                  byDay && selected && styles.pickedByDay,
                ]}
                accessibilityRole="radio"
                accessibilityLabel={`${storyKindInfo[k].label}. ${storyKindInfo[k].feel}`}
                {...a11yState({ checked: selected })}
                onPress={() => pickKind(selected ? undefined : k)}
              >
                <View style={roomy ? styles.kindRow : styles.kindColumn}>
                  <Text role="body" style={styles.icon}>
                    {storyKindInfo[k].icon}
                  </Text>
                  <Stack gap="1" style={styles.shrink}>
                    <Heading level="2" size="sm" style={!roomy && styles.centered}>
                      {storyKindInfo[k].label}
                    </Heading>
                    {roomy ? (
                      <Text role="bodySm" tone="secondary">
                        {storyKindInfo[k].feel}
                      </Text>
                    ) : null}
                  </Stack>
                </View>
              </Card>
            );
          })}
        </View>
      </ByDay>
    </Stack>
  );
}

const lengthQuestion = 'How long?';
const lengthsAloud = [
  lengthQuestion,
  ...bookLengths.map((b) => `${bookLengthInfo[b].label}: ${pagesInWords(b)}.`),
].join(' ');

/** "8 to 10 pages" */
function pagesInWords(length: BookLength): string {
  const { fewest, most } = bookLengthInfo[length];
  return `${fewest} to ${most} pages`;
}

/** How long the book is. Without a starter it rests, while the page gets ready. */
export function LengthPicker({
  starter,
  spoken = false,
}: {
  readonly starter?: Pick<StoryStarter, 'length' | 'pickLength'>;
  /** Has a speaker that reads the question and the lengths, for children who can't. */
  readonly spoken?: boolean;
}) {
  const byDay = useByDay();
  return (
    <Stack gap="4">
      <Inline gap="3" align="center" wrap="nowrap">
        {spoken ? (
          <ReadToMe size="small" text={lengthsAloud} label={`Read it to me: ${lengthQuestion}`} />
        ) : null}
        <Text role="label" style={styles.shrink}>
          {lengthQuestion}
        </Text>
        <InfoTip label={`About: ${lengthQuestion}`}>
          The more you tell Lumi, the more pages the story has. Older children get a few more, too.
        </InfoTip>
      </Inline>
      <ByDay>
        <View
          style={styles.lengths}
          accessibilityRole="radiogroup"
          accessibilityLabel="How long the book is"
        >
          {bookLengths.map((b) => {
            const { label } = bookLengthInfo[b];
            const selected = b === starter?.length;
            return (
              <Card
                key={b}
                interactive="true"
                padding="2"
                radius="lg"
                style={[
                  styles.length,
                  b === 'medium' && styles.longName,
                  byDay && styles.mist,
                  selected && styles.selected,
                  byDay && selected && styles.pickedByDay,
                ]}
                accessibilityRole="radio"
                accessibilityLabel={`${label}, ${pagesInWords(b)}`}
                {...a11yState({ checked: selected })}
                disabled={!starter}
                onPress={() => starter?.pickLength(b)}
              >
                <Text role="label" style={styles.centered}>
                  {label}
                </Text>
                <Text role="bodySm" tone="secondary" style={styles.centered}>
                  {pagesInWords(b)}
                </Text>
              </Card>
            );
          })}
        </View>
      </ByDay>
    </Stack>
  );
}

/** Makes the story, or what `make` makes, with how many are left beside it and what to do when it fails. */
export function MakeRow({
  starter,
  label = 'Make my story',
  make = starter?.make,
  ready = true,
}: {
  readonly starter?: StoryStarter;
  readonly label?: string;
  readonly make?: () => void;
  /** Whether there is something to make yet. */
  readonly ready?: boolean;
}) {
  const making = starter?.making ?? false;
  const byDay = useByDay();
  const talking = starter?.spoken.mic === 'listening';
  const words = making ? '🪄 Mixing…' : `🪄 ${label}`;
  // A family that never agreed to our promise must see this before a story is painted (`mayPaint`).
  const tellFirst = !starter?.asked;
  const smallPrint = [starter?.welcome, tellFirst ? undefined : paintingPromise.beside]
    .filter(Boolean)
    .join(' ');
  const press = { disabled: !starter || making || talking || !ready, onPress: () => make?.() };
  return (
    <>
      <Inline gap="3" align="center" wrap="wrap">
        {byDay ? (
          <Button tone="accent" size="lg" {...press} style={styles.make}>
            <Words style={styles.makeWords}>{words}</Words>
          </Button>
        ) : (
          <SparkButton {...press}>{words}</SparkButton>
        )}
        {making ? <Spinner size="sm" /> : starter ? <StoriesLeft starter={starter} /> : null}
        {smallPrint ? <SmallPrint label="About: your stories">{smallPrint}</SmallPrint> : null}
      </Inline>
      {tellFirst ? (
        <Text role="bodySm" tone="secondary" testID="painting-promise">
          {paintingPromise.beside}
        </Text>
      ) : null}
      {starter ? <Stars starter={starter} /> : null}
      {starter ? <SurpriseOffer starter={starter} /> : null}
      {starter?.failed ? (
        <Text role="body" tone="secondary" testID="make-failed">
          🦊 Lumi dropped the story pages. Tap {label} to try again.
        </Text>
      ) : null}
    </>
  );
}

/** Nothing is typed: a surprise story, or back to the box. It counts like any other story. */
function SurpriseOffer({ starter }: { readonly starter: StoryStarter }) {
  const { surprise } = starter;
  return (
    <AskDialog
      testID="surprise-offer"
      open={surprise !== undefined}
      question="You didn’t type anything. Want a surprise story?"
      yes="✨ Yes, surprise me!"
      no="↩️ Go back"
      onYes={() => surprise?.yes()}
      onNo={() => surprise?.no()}
    >
      <StoriesLeft starter={starter} />
    </AskDialog>
  );
}

function Stars({ starter: { stars } }: { readonly starter: StoryStarter }) {
  return stars ? (
    <Text role="bodySm" tone="secondary" testID="stars">
      {stars}
    </Text>
  ) : null;
}

function StoriesLeft({ starter: { free, left } }: { readonly starter: StoryStarter }) {
  return (
    <Text role="bodySm" tone="secondary" testID="stories-left">
      {free
        ? 'Your first story is free'
        : `${left} new ${left === 1 ? 'story' : 'stories'} left today`}
    </Text>
  );
}

/** Says why no story can be started now, and what to do instead. */
export function StoryStopCard({
  stop,
  starter,
  level,
}: {
  readonly stop: StoryStop;
  readonly starter: StoryStarter;
  readonly level: '1' | '2';
}) {
  switch (stop) {
    case 'worry':
      return (
        <NoticeCard spoken level={level} heading="💛 Lumi is listening" text={tellAGrownUp}>
          <Inline gap="3" justify="center" wrap="wrap" testID="worry">
            <Button tone="accent" size="lg" onPress={starter.makeCozy}>
              🌙 Make a cozy story
            </Button>
            <Button tone="accent" variant="soft" size="lg" onPress={starter.startOver}>
              ✏️ New idea
            </Button>
          </Inline>
        </NoticeCard>
      );
    case 'sign-up':
      return (
        <NoticeCard
          spoken
          level={level}
          heading="✨ Want another story?"
          text="Ask your grown-up to sign up, and Lumi can make you more. Your first story is saved in your library to read again."
        >
          <AccountPerks />
          <Inline gap="3" justify="center" wrap="wrap" testID="sign-up-for-more">
            {accounts.signUpPage && <SignUpButton href={accounts.signUpPage} />}
            <LibraryButton soft />
          </Inline>
        </NoticeCard>
      );
    case 'all-made':
      return (
        <NoticeCard
          spoken
          level={level}
          heading="🌙 All done making stories today"
          text="Come back tomorrow to make a new one with Lumi! You can read your stories again as many times as you like."
        >
          <Inline gap="3" justify="center" wrap="wrap" testID="all-made">
            <LibraryButton />
          </Inline>
          <Stars starter={starter} />
        </NoticeCard>
      );
  }
}

const styles = StyleSheet.create({
  // Room for a whole idea, without crowding the words.
  idea: {
    minHeight: fluid(148, 13, 200),
    padding: 22,
    paddingRight: clearRoom,
    fontSize: 20,
    lineHeight: 30,
  },
  sparks: { gap: 16 },
  spark: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  kinds: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  kind: { flexGrow: 1, flexShrink: 1, flexBasis: 300 },
  smallKind: { flexGrow: 1, flexShrink: 1, flexBasis: '40%' },
  kindRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  kindColumn: { alignItems: 'center', gap: 10 },
  lengths: { flexDirection: 'row', gap: 8 },
  length: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minHeight: 44 },
  // Its name fits whole on the smallest phones.
  longName: { minWidth: 72 },
  centered: { textAlign: 'center' },
  selected: { borderWidth: 2, borderColor: brand.violet },
  mist: { backgroundColor: lavender.mist, borderColor: lavender.edge },
  pickedByDay: { backgroundColor: lavender.picked },
  make: { backgroundColor: lavender.mist, borderWidth: 1.5, borderColor: brand.violet },
  makeWords: { color: schemeSurfaces.light.textPrimary },
  icon: { fontSize: 32, lineHeight: 40 },
  shrink: { flexShrink: 1 },
});
