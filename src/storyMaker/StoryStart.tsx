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
import { useId, type ReactNode } from 'react';
import { StyleSheet, Text as Words, View } from 'react-native';

import { AccountPerks } from '@/account/AccountPerks';
import { accounts } from '@/account/accounts';
import { SignUpButton } from '@/account/SignUpButton';
import { longestSaid } from '@/safety/safetyNotes';
import { tellAGrownUp, TuckedAway } from '@/safety/KindNotes';
import { brand, lavender, schemeSurfaces } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { InfoTip } from '@/ui/InfoTip';
import { LibraryButton } from '@/ui/LibraryButton';
import { NoticeCard } from '@/ui/Notice';
import { SparkButton } from '@/ui/SparkLink';
import { ReadToMe } from '@/ui/ReadToMe';

import { HearIdea } from './HearIdea';
import type { Spark } from './sparks';
import { bookLengthInfo, bookLengths, storyKindInfo, storyKinds } from './types';
import type { StoryStarter, StoryStop } from './useStoryStarter';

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
  spoken = false,
}: {
  readonly starter?: StoryStarter;
  /** Has speakers that read the question and the child's idea, for children who can't. */
  readonly spoken?: boolean;
}) {
  // Its own on each screen: the home page stays behind the story maker's.
  const label = useId();
  const byDay = useByDay();
  const spark = starter?.spark;
  const question = spark ? addQuestion : ideaQuestion;
  return (
    <Stack gap="2">
      {starter && spark ? (
        <SparkCard starter={starter} picked={spark} />
      ) : (
        <Button
          variant="soft"
          tone="accent"
          size="md"
          disabled={!starter}
          onPress={starter?.openSpark}
        >
          💡 Need an idea? Get a story starter
        </Button>
      )}
      <Inline gap="3" align="center" wrap="nowrap">
        {spoken ? (
          <ReadToMe size="small" text={spark ? `${addQuestion} ${addHint}` : ideaQuestion} />
        ) : null}
        <Text role="label" nativeID={label} style={styles.shrink}>
          {question}
        </Text>
      </Inline>
      {spark ? (
        <Text role="bodySm" tone="secondary">
          {addHint}
        </Text>
      ) : null}
      <ByDay>
        <Input
          size="lg"
          value={starter?.idea ?? ''}
          onChangeText={starter?.changeIdea}
          disabled={!starter}
          placeholder={
            !spark
              ? 'A dragon named Sparkle who loves pancakes…'
              : spark.friend
                ? `The ${spark.friend.kind} is blue and has a red hat…`
                : 'It’s a fuzzy raccoon with big feet…'
          }
          accessibilityLabelledBy={label}
          autoComplete="off"
          maxLength={longestSaid}
          multiline
          style={byDay && styles.mist}
        />
      </ByDay>
      {spoken ? <HearIdea idea={starter?.idea ?? ''} /> : null}
      {starter?.tuckedAway ? <TuckedAway /> : null}
    </Stack>
  );
}

/** The little ideas seen so far, one picked to build on, with a few chances to ask for another. */
function SparkCard({
  starter: { sparks, pickSpark, sparksLeft, anotherSpark, closeSpark },
  picked,
}: {
  readonly starter: StoryStarter;
  readonly picked: Spark;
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
          <Button variant="ghost" tone="accent" size="sm" onPress={closeSpark}>
            ✏️ Use my own idea
          </Button>
        </Inline>
      </Stack>
    </ByDay>
  );
}

/** By day the maker is lavender; the night colors are the theme's own. */
function useByDay(): boolean {
  return useTheme().theme.colorScheme === 'light';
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
  return (
    <Stack gap="2">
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
                  styles.kind,
                  byDay && styles.mist,
                  selected && styles.selected,
                  byDay && selected && styles.pickedByDay,
                ]}
                accessibilityRole="radio"
                {...a11yState({ checked: selected })}
                onPress={() => pickKind(selected ? undefined : k)}
              >
                <Inline gap="3" align="center" wrap="nowrap">
                  <Text role="body" style={styles.icon}>
                    {storyKindInfo[k].icon}
                  </Text>
                  <Stack gap="1" style={styles.shrink}>
                    <Heading level="2" size="sm">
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
      </ByDay>
    </Stack>
  );
}

const lengthQuestion = 'How long?';
const lengthsAloud = [
  lengthQuestion,
  ...bookLengths.map((b) => `${bookLengthInfo[b].label}: ${bookLengthInfo[b].pages} pages.`),
].join(' ');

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
    <Stack gap="2">
      <Inline gap="3" align="center" wrap="nowrap">
        {spoken ? (
          <ReadToMe size="small" text={lengthsAloud} label={`Read it to me: ${lengthQuestion}`} />
        ) : null}
        <Text role="label" style={styles.shrink}>
          {lengthQuestion}
        </Text>
      </Inline>
      <ByDay>
        <View
          style={styles.lengths}
          accessibilityRole="radiogroup"
          accessibilityLabel="How long the book is"
        >
          {bookLengths.map((b) => {
            const { label, pages } = bookLengthInfo[b];
            const selected = b === starter?.length;
            return (
              <Card
                key={b}
                interactive="true"
                padding="2"
                radius="lg"
                style={[
                  styles.length,
                  byDay && styles.mist,
                  selected && styles.selected,
                  byDay && selected && styles.pickedByDay,
                ]}
                accessibilityRole="radio"
                accessibilityLabel={`${label}, ${pages} pages`}
                {...a11yState({ checked: selected })}
                disabled={!starter}
                onPress={() => starter?.pickLength(b)}
              >
                <Text role="label" style={styles.centered}>
                  {label}
                </Text>
                <Text role="bodySm" tone="secondary" style={styles.centered}>
                  {pages} pages
                </Text>
              </Card>
            );
          })}
        </View>
      </ByDay>
    </Stack>
  );
}

/** Makes the story, with how many are left beside it and what to do when it fails. */
export function MakeRow({ starter }: { readonly starter?: StoryStarter }) {
  const making = starter?.making ?? false;
  const byDay = useByDay();
  const words = making ? '🪄 Mixing…' : '🪄 Make my story';
  const press = { disabled: !starter || making, onPress: starter?.make };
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
      </Inline>
      {starter?.welcome ? (
        <Text role="bodySm" tone="secondary" testID="welcome">
          🎁 {starter.welcome}
        </Text>
      ) : null}
      {starter ? <Stars starter={starter} /> : null}
      {starter?.failed ? (
        <Text role="body" tone="secondary" testID="make-failed">
          🦊 Lumi dropped the story pages. Tap Make my story to try again.
        </Text>
      ) : null}
    </>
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
  sparks: { gap: 10 },
  spark: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  kinds: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kind: { flexGrow: 1, flexShrink: 1, flexBasis: 260 },
  lengths: { flexDirection: 'row', gap: 8 },
  length: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minHeight: 44 },
  centered: { textAlign: 'center' },
  selected: { borderWidth: 2, borderColor: brand.violet },
  mist: { backgroundColor: lavender.mist, borderColor: lavender.edge },
  pickedByDay: { backgroundColor: lavender.picked },
  make: { backgroundColor: lavender.mist, borderWidth: 1.5, borderColor: brand.violet },
  makeWords: { color: schemeSurfaces.light.textPrimary },
  icon: { fontSize: 32, lineHeight: 40 },
  shrink: { flexShrink: 1 },
});
