import { useController, useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Input,
  Pager,
  SilkProvider,
  Stack,
  Surface,
  Text,
} from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook } from '@/avatar/look';
import { companions, type Companion } from '@/avatar/options';

import {
  ageGroupLabels,
  ageGroups,
  readingLevels,
  storyFiller,
  storyPages,
} from '@/stories/starter/reading';
import { storyPet } from '@/stories/starter/pet';
import type { ReadingLevel } from '@/stories/starter/types';
import { themes } from '@/theme/themes';
import { ChoiceChips } from '@/ui/ChoiceChips';
import { Page } from '@/ui/Page';

import type { Book } from './books';
import { keepUnscrolled } from './keepUnscrolled';
import { MovingPicture } from './MovingPicture';
import { PetOnPage } from './PetOnPage';
import {
  getBookmark,
  getReaderSettings,
  saveBookmark,
  saveReaderSettings,
  type ReaderSettingsValues,
  nameMaxLength,
} from './settings';
import { bookSteps, pickedLine, reachableSteps, type Progress, type Step } from './steps';

const levelList = Object.keys(readingLevels) as readonly ReadingLevel[];

/**
 * A book from cover to ending. Bedtime books read in Night mode: always the
 * dark night sky, slow and calm, with a rest-or-continue moment. Daytime books
 * follow the app's light or dark look.
 */
export function BookReader({ book }: { readonly book: Book }) {
  const night = book.story.mood === 'bedtime';
  const reader = <BookFlow book={book} night={night} />;
  return night ? <SilkProvider theme={themes.dark}>{reader}</SilkProvider> : reader;
}

/** Which screen shows: the cover, a step of the book, or goodnight after a bookmark. */
type Place =
  | { readonly at: 'cover' }
  | { readonly at: 'step'; readonly step: number }
  | { readonly at: 'saved' };

function BookFlow({ book, night }: { readonly book: Book; readonly night: boolean }) {
  const { story } = book;
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const bookmark = useSuspense(getBookmark, { book: story.id });
  const look = useSuspense(getAvatarLook);
  const [hero, setHero] = useState<ReaderSettingsValues>({
    name: settings.name,
    age: settings.age,
    level: settings.level,
    pet: settings.pet,
  });
  // The child's own companion, once a character is built, for books with a spot for it.
  const friend = story.petSpot && look.saved ? companions[look.companion] : undefined;
  const petComes = friend !== undefined && hero.pet;
  // Pictures of a pet-spot book leave the friend out; the app stands in whoever came along.
  const standIn = companions.findIndex((c) => c.name === story.petSpot?.standIn);
  const onPage = petComes ? look.companion : standIn >= 0 ? standIn : undefined;
  const [place, setPlace] = useState<Place>({ at: 'cover' });
  const [progress, setProgress] = useState<Progress>({ picks: [], keptGoing: false });

  const steps = bookSteps(story);
  // A place saved before the book changed shape may no longer exist: start over then.
  const resumeAt = bookmark.step < steps.length - 1 ? bookmark.step : 0;
  const restAt = steps.findIndex((step) => step.kind === 'rest');

  function open(from: number, picks: readonly number[]) {
    void ctrl.fetch(saveReaderSettings, { ...hero, name: hero.name.trim() });
    setProgress({ picks, keptGoing: restAt >= 0 && from > restAt });
    setPlace({ at: 'step', step: from });
  }

  function goTo(step: number) {
    setPlace({ at: 'step', step });
    // Reaching the end finishes the book, so it opens from the cover next time.
    if (steps[step]?.kind === 'end' && bookmark.step !== 0) {
      void ctrl.fetch(saveBookmark, { id: story.id, step: 0, picks: [] });
    }
  }

  function pick(choice: number, option: number, at: number) {
    const picks = [...progress.picks];
    picks[choice] = option;
    setProgress({ ...progress, picks });
    setPlace({ at: 'step', step: at + 1 });
  }

  function keepGoing(at: number) {
    setProgress({ ...progress, keptGoing: true });
    setPlace({ at: 'step', step: at + 1 });
  }

  function bookmarkForTomorrow(at: number) {
    void ctrl.fetch(saveBookmark, { id: story.id, step: at + 1, picks: progress.picks });
    setPlace({ at: 'saved' });
  }

  const name = hero.name.trim();

  if (place.at === 'cover') {
    return (
      <Cover
        book={book}
        hero={hero}
        friend={friend}
        onHeroChange={setHero}
        resumeAt={resumeAt}
        onOpen={() => open(0, [])}
        onResume={() => open(resumeAt, bookmark.picks)}
      />
    );
  }

  if (place.at === 'saved') {
    return (
      <Page>
        <Ending
          icon="🔖"
          title={`Sweet dreams, ${name}.`}
          note="Your place is saved. Tomorrow the story starts right where you stopped."
          onAgain={undefined}
        />
      </Page>
    );
  }

  const pet = petComes ? storyPet(friend) : undefined;
  const fill = storyFiller(story, name, pet);
  const pages = storyPages(story, hero.age, hero.level, name, pet);
  const shown = steps.slice(0, reachableSteps(steps, progress));
  const current = Math.min(place.step, shown.length - 1);
  const next = current + 1 < shown.length ? current + 1 : undefined;

  function renderStep(step: Step, at: number) {
    switch (step.kind) {
      case 'page': {
        const line = pickedLine(story, step.page, progress.picks);
        return (
          <BookPage
            picture={book.pictures[step.page]!}
            night={night}
            pageLabel={`Page ${step.page + 1} of ${pages.length}`}
            line={line === undefined ? undefined : fill(line)}
            text={pages[step.page]!}
            pet={onPage}
          />
        );
      }
      case 'choice': {
        const moment = story.choices![step.choice]!;
        return (
          <Question
            ask={fill(moment.ask)}
            options={moment.options.map((o) => `${o.icon} ${o.label}`)}
            picked={progress.picks[step.choice] ?? -1}
            onPick={(option) => pick(step.choice, option, at)}
          />
        );
      }
      case 'rest':
        return (
          <RestOrContinue
            name={name}
            onKeepGoing={() => keepGoing(at)}
            onBookmark={() => bookmarkForTomorrow(at)}
          />
        );
      case 'end':
        return night ? (
          <Ending
            icon="🌙"
            title={`Goodnight, ${name}.`}
            note={`For grown-ups: ${story.lesson}`}
            onAgain={() => setPlace({ at: 'cover' })}
          />
        ) : (
          <Ending
            icon="🎉"
            title={`Adventure complete, ${name}!`}
            note={`For grown-ups: ${story.lesson}`}
            onAgain={() => setPlace({ at: 'cover' })}
          />
        );
    }
  }

  return (
    <Surface elevation="flat" radius="none" style={styles.fill}>
      <Pager.Root
        ref={keepUnscrolled}
        value={String(current)}
        onValueChange={(value) => goTo(Number(value))}
        style={styles.fill}
      >
        {shown.map((step, at) => (
          <Pager.Page key={at} value={String(at)} style={styles.fill}>
            <Page>{renderStep(step, at)}</Page>
          </Pager.Page>
        ))}
      </Pager.Root>
      <Inline justify="between" align="center" style={styles.bar}>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel="Back a page"
          disabled={current === 0}
          onPress={() => goTo(current - 1)}
        >
          ←
        </Button>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel="Close the book"
          onPress={() => setPlace({ at: 'cover' })}
        >
          ✕
        </Button>
        <Button
          variant="soft"
          tone="accent"
          size="lg"
          accessibilityLabel="Next page"
          disabled={next === undefined}
          onPress={() => next !== undefined && goTo(next)}
        >
          →
        </Button>
      </Inline>
    </Surface>
  );
}

/** The closed book: moving cover art, who the hero is, how the words read, and Open. */
function Cover({
  book,
  hero,
  friend,
  onHeroChange,
  resumeAt,
  onOpen,
  onResume,
}: {
  readonly book: Book;
  readonly hero: ReaderSettingsValues;
  /** The child's companion, when the book has a spot for it. */
  readonly friend: Companion | undefined;
  readonly onHeroChange: (hero: ReaderSettingsValues) => void;
  /** The step a bookmark saved, or 0 for none. */
  readonly resumeAt: number;
  readonly onOpen: () => void;
  readonly onResume: () => void;
}) {
  const { story } = book;
  const ready = hero.name.trim().length > 0;
  return (
    <Page>
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/library" replace asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back to the shelf">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            {story.title}
          </Heading>
        </Inline>

        <MovingPicture
          picture={book.pictures[0]!}
          label={`Cover of ${story.title}`}
          night={story.mood === 'bedtime'}
        />

        <Text role="body" tone="secondary">
          {storyFiller(
            story,
            hero.name.trim() || 'your child',
            friend && hero.pet ? storyPet(friend) : undefined,
          )(story.blurb)}
        </Text>

        <Stack gap="2">
          <Text role="label" nativeID="hero-name">
            Who is the hero?
          </Text>
          <Input
            size="lg"
            value={hero.name}
            onChangeText={(name) => onHeroChange({ ...hero, name })}
            placeholder="Child's name"
            accessibilityLabelledBy="hero-name"
            autoComplete="off"
            maxLength={nameMaxLength}
          />
        </Stack>

        <Choices
          label="Age"
          options={ageGroups.map((age) => ({ value: age, text: ageGroupLabels[age] }))}
          value={hero.age}
          onChange={(age) => onHeroChange({ ...hero, age })}
        />
        <Choices
          label="Reading level"
          options={levelList.map((level) => ({ value: level, text: readingLevels[level] }))}
          value={hero.level}
          onChange={(level) => onHeroChange({ ...hero, level })}
        />

        {friend ? (
          <Choices
            label={`Bring ${storyPet(friend).name} along?`}
            options={[
              { value: 'yes', text: '🐾 Yes, come along!' },
              { value: 'no', text: 'Not this time' },
            ]}
            value={hero.pet ? 'yes' : 'no'}
            onChange={(answer) => onHeroChange({ ...hero, pet: answer === 'yes' })}
          />
        ) : null}

        <Inline gap="3" wrap="wrap">
          {resumeAt > 0 ? (
            <Button tone="accent" size="lg" disabled={!ready} onPress={onResume}>
              🔖 Keep reading
            </Button>
          ) : null}
          <Button
            tone="accent"
            variant={resumeAt > 0 ? 'soft' : 'solid'}
            size="lg"
            disabled={!ready}
            onPress={onOpen}
          >
            {resumeAt > 0 ? '↺ Start over' : '📖 Open the book'}
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

/** A row of buttons that picks one value, for a grown-up setting. */
function Choices<V extends string>(props: Parameters<typeof ChoiceChips<V>>[0]) {
  return (
    <Stack gap="2">
      <Text role="label">{props.label}</Text>
      <ChoiceChips {...props} />
    </Stack>
  );
}

/** One page: its painting, then the words, big enough to read together. */
function BookPage({
  picture,
  night,
  pageLabel,
  line,
  text,
  pet,
}: {
  readonly picture: number;
  readonly night: boolean;
  readonly pageLabel: string;
  /** A line the child's last answer added, read before the page's own words. */
  readonly line: string | undefined;
  readonly text: string;
  /** The friend standing in the picture's corner: the child's pet, or the book's stand-in. */
  readonly pet: number | undefined;
}) {
  return (
    <Stack gap="4">
      <View>
        <MovingPicture picture={picture} label={pageLabel} night={night} />
        {pet === undefined ? null : <PetOnPage companion={pet} height={96} style={styles.pet} />}
      </View>
      {line === undefined ? null : (
        <Text role="body" tone="secondary" style={[styles.words, styles.line]}>
          {line}
        </Text>
      )}
      <Text role="body" style={styles.words}>
        {text}
      </Text>
    </Stack>
  );
}

/** A choice moment: the story asks the child by name, and waits for an answer. */
function Question({
  ask,
  options,
  picked,
  onPick,
}: {
  readonly ask: string;
  readonly options: readonly string[];
  readonly picked: number;
  readonly onPick: (option: number) => void;
}) {
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <Text role="headingXl" accessible={false}>
          ✨
        </Text>
        <Heading level="2" size="md" style={styles.center}>
          {ask}
        </Heading>
        <Stack
          gap="3"
          style={styles.answers}
          accessibilityRole="radiogroup"
          accessibilityLabel={ask}
        >
          {options.map((option, index) => (
            <Button
              key={option}
              tone="accent"
              variant={picked === index ? 'solid' : 'soft'}
              size="lg"
              accessibilityRole="radio"
              {...a11yState({ checked: picked === index })}
              onPress={() => onPick(index)}
            >
              {option}
            </Button>
          ))}
        </Stack>
      </Stack>
    </Card>
  );
}

/** Night mode's pause after eight pages: keep going, or bookmark and sleep. */
function RestOrContinue({
  name,
  onKeepGoing,
  onBookmark,
}: {
  readonly name: string;
  readonly onKeepGoing: () => void;
  readonly onBookmark: () => void;
}) {
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <Text role="headingXl" accessible={false}>
          🌙
        </Text>
        <Heading level="2" size="md" style={styles.center}>
          {`What a journey, ${name}! Keep going, or save your place and say goodnight?`}
        </Heading>
        <Stack gap="3" align="stretch" style={styles.answers}>
          <Button tone="accent" variant="soft" size="lg" onPress={onKeepGoing}>
            📖 Keep going
          </Button>
          <Button tone="accent" size="lg" onPress={onBookmark}>
            🔖 Save my place
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
}

/** The last screen: goodnight in Night mode, a cheer in Day mode. */
function Ending({
  icon,
  title,
  note,
  onAgain,
}: {
  readonly icon: string;
  readonly title: string;
  readonly note: string;
  /** Read the book again from its cover; leave out where that makes no sense. */
  readonly onAgain: (() => void) | undefined;
}) {
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <Text role="headingXl" accessible={false}>
          {icon}
        </Text>
        <Heading level="2" size="lg" style={styles.center}>
          {title}
        </Heading>
        <Text role="bodySm" tone="secondary" style={styles.center}>
          {note}
        </Text>
        <Inline gap="3" wrap="wrap" justify="center">
          {onAgain ? (
            <Button tone="accent" variant="soft" size="lg" onPress={onAgain}>
              ↺ Read again
            </Button>
          ) : null}
          <Link href="/library" replace asChild>
            <Button tone="accent" size="lg">
              📚 Back to the shelf
            </Button>
          </Link>
        </Inline>
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  pet: { position: 'absolute', right: 6, bottom: 2 },
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  words: { fontSize: 22, lineHeight: 34 },
  line: { fontStyle: 'italic' },
  moment: { marginTop: 24 },
  answers: { width: '100%', maxWidth: 360 },
  bar: { paddingHorizontal: 16, paddingVertical: 8 },
});
