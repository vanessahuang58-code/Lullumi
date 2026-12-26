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
import { StyleSheet } from 'react-native';

import { TuckedAway } from '@/safety/KindNotes';
import { useKindWords } from '@/safety/useKindWords';
import { storyPages, storyVersion, stretchAvailable, withName } from '@/stories/starter/reading';
import { themes } from '@/theme/themes';
import { Page } from '@/ui/Page';
import { schoolGrades, wordStretches } from '@/words/grades';

import type { Book, Picture } from './books';
import { keepUnscrolled } from './keepUnscrolled';
import { MovingPicture } from './MovingPicture';
import { Question } from './Question';
import { readerWords, type ReaderWords } from './readerWords';
import {
  getBookmark,
  getReaderSettings,
  saveBookmark,
  saveReaderSettings,
  type ReaderSettingsValues,
} from './settings';
import { bookSteps, pickedLine, reachableSteps, type Progress, type Step } from './steps';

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
  const say = readerWords[book.language ?? 'en'];
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const bookmark = useSuspense(getBookmark, { book: story.id });
  const [hero, setHero] = useState<ReaderSettingsValues>({
    name: settings.name,
    grade: settings.grade,
    words: settings.words,
  });
  const [place, setPlace] = useState<Place>({ at: 'cover' });
  const [progress, setProgress] = useState<Progress>({ picks: [], keptGoing: false });

  const steps = bookSteps(story);
  // A place saved before the book changed shape may no longer exist: start over then.
  const resumeAt = bookmark.step < steps.length - 1 ? bookmark.step : 0;
  const restAt = steps.findIndex((step) => step.kind === 'rest');

  /** Opens the book as `heroName`, the name box's text with any blocked words out. */
  function open(heroName: string, from: number, picks: readonly number[]) {
    void ctrl.fetch(saveReaderSettings, { ...hero, name: heroName.trim() });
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

  if (place.at === 'cover') {
    return (
      <Cover
        book={book}
        hero={hero}
        onHeroChange={setHero}
        resumeAt={resumeAt}
        onOpen={(heroName) => open(heroName, 0, [])}
        onResume={(heroName) => open(heroName, resumeAt, bookmark.picks)}
      />
    );
  }

  const name = hero.name.trim();

  if (place.at === 'saved') {
    return (
      <Page>
        <Ending
          say={say}
          icon="🔖"
          title={say.sweetDreams(name)}
          note={say.placeSaved}
          onAgain={undefined}
        />
      </Page>
    );
  }

  const pages = storyPages(story, storyVersion(hero.grade, hero.words), name);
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
            pageLabel={say.pageOf(step.page + 1, pages.length)}
            line={line === undefined ? undefined : withName(line, name)}
            text={pages[step.page]!}
          />
        );
      }
      case 'choice': {
        const moment = story.choices![step.choice]!;
        return (
          <Question
            say={say}
            ask={withName(moment.ask, name)}
            answers={moment.options.map((o, i) => ({
              ...o,
              label: withName(o.label, name),
              picture: book.answers?.[step.choice]?.[i],
            }))}
            picked={progress.picks[step.choice] ?? -1}
            onPick={(option) => pick(step.choice, option, at)}
            picture={book.pictures[moment.afterPage - 1]!}
            night={night}
          />
        );
      }
      case 'rest':
        return (
          <RestOrContinue
            say={say}
            name={name}
            onKeepGoing={() => keepGoing(at)}
            onBookmark={() => bookmarkForTomorrow(at)}
          />
        );
      case 'end':
        return night ? (
          <Ending
            say={say}
            icon="🌙"
            title={say.goodnight(name)}
            note={say.forGrownUps(story.lesson)}
            onAgain={() => setPlace({ at: 'cover' })}
          />
        ) : (
          <Ending
            say={say}
            icon="🎉"
            title={say.adventureComplete(name)}
            note={say.forGrownUps(story.lesson)}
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
          accessibilityLabel={say.backAPage}
          disabled={current === 0}
          onPress={() => goTo(current - 1)}
        >
          ←
        </Button>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel={say.closeTheBook}
          onPress={() => setPlace({ at: 'cover' })}
        >
          ✕
        </Button>
        <Button
          variant="soft"
          tone="accent"
          size="lg"
          accessibilityLabel={say.nextPage}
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
  onHeroChange,
  resumeAt,
  onOpen,
  onResume,
}: {
  readonly book: Book;
  readonly hero: ReaderSettingsValues;
  readonly onHeroChange: (hero: ReaderSettingsValues) => void;
  /** The step a bookmark saved, or 0 for none. */
  readonly resumeAt: number;
  /** With the hero's name, checked for blocked words. */
  readonly onOpen: (heroName: string) => void;
  readonly onResume: (heroName: string) => void;
}) {
  const { story } = book;
  const say = readerWords[book.language ?? 'en'];
  const ready = hero.name.trim().length > 0;
  const kindWords = useKindWords({
    text: hero.name,
    onText: (name) => onHeroChange({ ...hero, name }),
    place: 'name',
    listen: true,
  });

  /** Opens the book once the name is checked, if a kind name is left. */
  function whenNamed(open: (heroName: string) => void) {
    const checked = kindWords.finish();
    if (!checked.worried && checked.text.trim()) open(checked.text);
  }
  return (
    <Page>
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/library" replace asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel={say.backToShelf}>
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            {story.title}
          </Heading>
        </Inline>

        <MovingPicture
          picture={book.pictures[0]!}
          label={say.coverOf(story.title)}
          night={story.mood === 'bedtime'}
        />

        <Text role="body" tone="secondary">
          {withName(story.blurb, hero.name.trim() || say.yourChild)}
        </Text>

        <Stack gap="2">
          <Text role="label" nativeID="hero-name">
            {say.whoIsTheHero}
          </Text>
          <Input
            size="lg"
            value={hero.name}
            onChangeText={kindWords.change}
            placeholder={say.childsName}
            accessibilityLabelledBy="hero-name"
            autoComplete="off"
            maxLength={24}
          />
          {kindWords.worry === undefined ? null : (
            <Text role="body" testID="worry">
              💛 {say.tellAGrownUp}
            </Text>
          )}
          {kindWords.tuckedAway ? <TuckedAway text={say.tuckedAway} /> : null}
        </Stack>

        <Choices
          label={say.schoolGrade}
          options={schoolGrades.map((grade) => ({ value: grade, text: say.grades[grade] }))}
          value={hero.grade}
          onChange={(grade) =>
            onHeroChange({
              ...hero,
              grade,
              words: stretchAvailable(grade, hero.words) ? hero.words : 'right',
            })
          }
        />
        <Choices
          label={say.words}
          options={wordStretches.map((words) => ({
            value: words,
            text: say.stretches[words],
            disabled: !stretchAvailable(hero.grade, words),
          }))}
          value={hero.words}
          onChange={(words) => onHeroChange({ ...hero, words })}
        />

        <Inline gap="3" wrap="wrap">
          {resumeAt > 0 ? (
            <Button tone="accent" size="lg" disabled={!ready} onPress={() => whenNamed(onResume)}>
              {say.keepReading}
            </Button>
          ) : null}
          <Button
            tone="accent"
            variant={resumeAt > 0 ? 'soft' : 'solid'}
            size="lg"
            disabled={!ready}
            onPress={() => whenNamed(onOpen)}
          >
            {resumeAt > 0 ? say.startOver : say.openTheBook}
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

/** A row of buttons that picks one value, for a grown-up setting. */
function Choices<V extends string>({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly {
    readonly value: V;
    readonly text: string;
    readonly disabled?: boolean;
  }[];
  readonly value: V;
  readonly onChange: (value: V) => void;
}) {
  return (
    <Stack gap="2">
      <Text role="label">{label}</Text>
      <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Button
              key={option.value}
              tone="accent"
              variant={selected ? 'solid' : 'soft'}
              size="sm"
              accessibilityRole="radio"
              {...a11yState({ checked: selected })}
              disabled={option.disabled}
              onPress={() => onChange(option.value)}
            >
              {option.text}
            </Button>
          );
        })}
      </Inline>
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
}: {
  readonly picture: Picture;
  readonly night: boolean;
  readonly pageLabel: string;
  /** A line the child's last answer added, read before the page's own words. */
  readonly line: string | undefined;
  readonly text: string;
}) {
  return (
    <Stack gap="4">
      <MovingPicture picture={picture} label={pageLabel} night={night} />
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

/** Night mode's pause after eight pages: keep going, or bookmark and sleep. */
function RestOrContinue({
  say,
  name,
  onKeepGoing,
  onBookmark,
}: {
  readonly say: ReaderWords;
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
          {say.journey(name)}
        </Heading>
        <Stack gap="3" align="stretch" style={styles.answers}>
          <Button tone="accent" variant="soft" size="lg" onPress={onKeepGoing}>
            {say.keepGoing}
          </Button>
          <Button tone="accent" size="lg" onPress={onBookmark}>
            {say.saveMyPlace}
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
}

/** The last screen: goodnight in Night mode, a cheer in Day mode. */
function Ending({
  say,
  icon,
  title,
  note,
  onAgain,
}: {
  readonly say: ReaderWords;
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
              {say.readAgain}
            </Button>
          ) : null}
          <Link href="/library" replace asChild>
            <Button tone="accent" size="lg">
              {say.shelf}
            </Button>
          </Link>
        </Inline>
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  words: { fontSize: 22, lineHeight: 34 },
  line: { fontStyle: 'italic' },
  moment: { marginTop: 24 },
  answers: { width: '100%', maxWidth: 360 },
  bar: { paddingHorizontal: 16, paddingVertical: 8 },
});
