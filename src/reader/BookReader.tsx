import { useController, useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Pager,
  SilkProvider,
  Stack,
  Surface,
  Text,
} from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { NameBox } from '@/safety/NameBox';
import { canPrint } from '@/print/printBook';
import { PrintSetup } from '@/print/PrintSetup';
import { useKindWords } from '@/safety/useKindWords';
import {
  answerLabels,
  farewell,
  grownUpsNote,
  storyPages,
  storyVersion,
  stretchAvailable,
  withName,
} from '@/stories/starter/reading';
import { themes } from '@/theme/themes';
import { buttonGlow } from '@/ui/buttonGlow';
import { GlowHeading } from '@/ui/GlowHeading';
import { Choices } from '@/ui/Choices';
import { Page } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import {
  schoolGradeLabels,
  schoolGrades,
  wordStretches,
  wordStretchLabels,
  type SchoolGrade,
} from '@/words/grades';

import { BookHero } from './BookHero';
import type { Book, Picture } from './books';
import { keepUnscrolled } from './keepUnscrolled';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import {
  getBookmark,
  getReaderSettings,
  saveBookmark,
  saveReaderSettings,
  type ReaderSettingsValues,
  nameMaxLength,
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

/**
 * Which screen shows: the cover, a step of the book, goodnight after a
 * bookmark, or getting the book ready to print.
 */
type Place =
  | { readonly at: 'cover' }
  | { readonly at: 'step'; readonly step: number }
  | { readonly at: 'saved' }
  | { readonly at: 'print' };

function BookFlow({ book, night }: { readonly book: Book; readonly night: boolean }) {
  const glow = night ? buttonGlow.dim : buttonGlow.bright;
  const { story } = book;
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

  /** Keeps the hero's name (the name box's text with any blocked words out) for every book. */
  function keepHero(heroName: string) {
    void ctrl.fetch(saveReaderSettings, { ...hero, name: heroName.trim() });
  }

  function open(heroName: string, from: number, picks: readonly number[]) {
    keepHero(heroName);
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
        known={settings.name !== ''}
        resumeAt={resumeAt}
        onOpen={(heroName) => open(heroName, 0, [])}
        onResume={(heroName) => open(heroName, resumeAt, bookmark.picks)}
        onPrint={(heroName) => {
          keepHero(heroName);
          setPlace({ at: 'print' });
        }}
      />
    );
  }

  const name = hero.name.trim();
  const version = storyVersion(hero.grade, hero.words);

  if (place.at === 'print') {
    return (
      <PrintSetup
        book={book}
        hero={name}
        version={version}
        onBack={() => setPlace({ at: 'cover' })}
      />
    );
  }

  if (place.at === 'saved') {
    return (
      <Page>
        <Ending
          book={book}
          icon="🔖"
          title={`Sweet dreams, ${name}.`}
          note="Your place is saved. Tomorrow the story starts right where you stopped."
          onAgain={undefined}
        />
      </Page>
    );
  }

  const pages = storyPages(story, version, name);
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
            details={book.moving?.get(step.page + 1)}
            night={night}
            pageLabel={`Page ${step.page + 1} of ${pages.length}`}
            line={line === undefined ? undefined : withName(line, name)}
            text={pages[step.page]!}
          />
        );
      }
      case 'choice': {
        const moment = story.choices![step.choice]!;
        return (
          <Question
            book={book}
            ask={withName(moment.ask, name)}
            options={answerLabels(moment, name)}
            picked={progress.picks[step.choice] ?? -1}
            onPick={(option) => pick(step.choice, option, at)}
          />
        );
      }
      case 'rest':
        return (
          <RestOrContinue
            book={book}
            name={name}
            onKeepGoing={() => keepGoing(at)}
            onBookmark={() => bookmarkForTomorrow(at)}
          />
        );
      case 'end':
        return (
          <Ending
            book={book}
            icon={night ? '🌙' : '🎉'}
            title={farewell(story, name)}
            note={grownUpsNote(story)}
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
          style={glow}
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
          style={glow}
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
  known,
  resumeAt,
  onOpen,
  onResume,
  onPrint,
}: {
  readonly book: Book;
  readonly hero: ReaderSettingsValues;
  readonly onHeroChange: (hero: ReaderSettingsValues) => void;
  /** Setup or an earlier book already saved the child's name, so the cover doesn't ask again. */
  readonly known: boolean;
  /** The step a bookmark saved, or 0 for none. */
  readonly resumeAt: number;
  /** With the hero's name, checked for blocked words. */
  readonly onOpen: (heroName: string) => void;
  readonly onResume: (heroName: string) => void;
  /** Get the book ready to print as a paper book, with the hero's name in it. */
  readonly onPrint: (heroName: string) => void;
}) {
  const { story } = book;
  const night = story.mood === 'bedtime';
  const [changing, setChanging] = useState(!known);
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
        <PageTitle back="/library" backLabel="Back to the shelf" replace dim={night}>
          {story.title}
        </PageTitle>

        <MovingPicture
          picture={book.pictures[0]!}
          details={book.moving?.get(1)}
          label={`Cover of ${story.title}`}
          night={night}
        />

        <Text role="body" tone="secondary">
          {withName(story.blurb, hero.name.trim() || 'your child')}
        </Text>

        {changing ? (
          <>
            <NameBox
              label="Who is the hero?"
              name={hero.name}
              kindWords={kindWords}
              placeholder="Child's name"
              maxLength={nameMaxLength}
            />

            <Choices
              label="School grade"
              options={schoolGrades.map((grade) => ({
                value: grade,
                text: schoolGradeLabels[grade],
              }))}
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
              label="Words"
              options={wordStretches.map((words) => ({
                value: words,
                text: wordStretchLabels[words],
                disabled: !stretchAvailable(hero.grade, words),
              }))}
              value={hero.words}
              onChange={(words) => onHeroChange({ ...hero, words })}
            />
          </>
        ) : (
          <Inline gap="3" align="center" wrap="wrap">
            <BookHero hero={book.hero} show="face" size={72} />
            <Text role="body" style={styles.starring}>
              ⭐ Starring {hero.name.trim()} · {gradeName(hero.grade)}
            </Text>
            <Button variant="ghost" tone="neutral" size="sm" onPress={() => setChanging(true)}>
              Change
            </Button>
          </Inline>
        )}

        <Inline gap="3" wrap="wrap">
          {resumeAt > 0 ? (
            <Button tone="accent" size="lg" disabled={!ready} onPress={() => whenNamed(onResume)}>
              🔖 Keep reading
            </Button>
          ) : null}
          <Button
            tone="accent"
            variant={resumeAt > 0 ? 'soft' : 'solid'}
            size="lg"
            disabled={!ready}
            onPress={() => whenNamed(onOpen)}
          >
            {resumeAt > 0 ? '↺ Start over' : '📖 Open the book'}
          </Button>
          <Button
            tone="accent"
            variant="soft"
            size="lg"
            disabled={!ready || !canPrint}
            onPress={() => whenNamed(onPrint)}
          >
            🖨️ Print
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

/** "1st grade", or "Kindergarten" and "Preschool" as they are. */
function gradeName(grade: SchoolGrade): string {
  return /^\d/.test(grade) ? `${schoolGradeLabels[grade]} grade` : schoolGradeLabels[grade];
}

/** One page: its painting, then the words, big enough to read together. */
function BookPage({
  picture,
  details,
  night,
  pageLabel,
  line,
  text,
}: {
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  readonly night: boolean;
  readonly pageLabel: string;
  /** A line the child's last answer added, read before the page's own words. */
  readonly line: string | undefined;
  readonly text: string;
}) {
  return (
    <Stack gap="4">
      <MovingPicture picture={picture} details={details} label={pageLabel} night={night} />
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
  book,
  ask,
  options,
  picked,
  onPick,
}: {
  readonly book: Book;
  readonly ask: string;
  readonly options: readonly string[];
  readonly picked: number;
  readonly onPick: (option: number) => void;
}) {
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <BookHero
          hero={book.hero}
          show="face"
          size={96}
          otherwise={
            <Text role="headingXl" accessible={false}>
              ✨
            </Text>
          }
        />
        <Heading level="2" size="sm" style={styles.ask}>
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
  book,
  name,
  onKeepGoing,
  onBookmark,
}: {
  readonly book: Book;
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
        <BookHero hero={book.hero} show="face" size={96} />
        <Heading level="2" size="sm" style={styles.ask}>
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
  book,
  icon,
  title,
  note,
  onAgain,
}: {
  readonly book: Book;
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
        <BookHero hero={book.hero} show="whole" size={240} />
        <GlowHeading level="2" size="lg" style={styles.center}>
          {title}
        </GlowHeading>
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
  // Plain lettering, not the display face: a child just learning to read reads this.
  ask: { fontSize: 24, lineHeight: 32, textAlign: 'center' },
  shrink: { flexShrink: 1 },
  starring: { fontWeight: '700' },
  center: { textAlign: 'center' },
  words: { fontSize: 22, lineHeight: 34 },
  line: { fontStyle: 'italic' },
  moment: { marginTop: 24 },
  answers: { width: '100%', maxWidth: 360 },
  bar: { paddingHorizontal: 16, paddingVertical: 8 },
});
