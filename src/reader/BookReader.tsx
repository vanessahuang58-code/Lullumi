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

import { tellAGrownUp, TuckedAway } from '@/safety/KindNotes';
import { useKindWords } from '@/safety/useKindWords';
import { storyPages, storyVersion, stretchAvailable, withName } from '@/stories/starter/reading';
import { themes } from '@/theme/themes';
import { say } from '@/reading/speech';
import { spokenWord } from '@/reading/words';
import { canSave, getWordBank, meetSavedWords, toggleSavedWord } from '@/reading/wordBank';
import { Page } from '@/ui/Page';
import { schoolGradeLabels, schoolGrades, wordStretches, wordStretchLabels } from '@/words/grades';

import type { Book } from './books';
import { Choices } from './Choices';
import { keepUnscrolled } from './keepUnscrolled';
import { MovingPicture } from './MovingPicture';
import { ReadAloudTurn } from './ReadAloudTurn';
import { ReadingHelpSettings } from './ReadingHelpSettings';
import {
  getBookmark,
  getReaderSettings,
  pageWaits,
  saveBookmark,
  saveReaderSettings,
  type ReaderSettingsValues,
} from './settings';
import { bookSteps, pickedLine, reachableSteps, type Progress, type Step } from './steps';
import { PageWords, WordCard } from './WordHelp';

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
  const bank = useSuspense(getWordBank);
  const savedWords = new Set(bank.words.map((saved) => saved.word));
  const bookmark = useSuspense(getBookmark, { book: story.id });
  const [hero, setHero] = useState<ReaderSettingsValues>(() => {
    // Only the settings themselves are saved, not the entity's id.
    const { id: _id, ...values } = settings;
    return values;
  });
  const [place, setPlace] = useState<Place>({ at: 'cover' });
  const [progress, setProgress] = useState<Progress>({ picks: [], keptGoing: false });
  /** Steps whose page the child has read aloud (or skipped), so they turn freely now. */
  const [readSteps, setReadSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** Whether the child's read-aloud turn for the page showing is open. */
  const [turning, setTurning] = useState(false);
  /** The word whose card is open: its plain form, and as printed for the voice. */
  const [help, setHelp] = useState({ word: '', spoken: '' });
  /** Steps whose page already counted toward the child's word stars this reading. */
  const [metSteps, setMetSteps] = useState<ReadonlySet<number>>(() => new Set());

  const steps = bookSteps(story);
  // A place saved before the book changed shape may no longer exist: start over then.
  const resumeAt = bookmark.step < steps.length - 1 ? bookmark.step : 0;
  const restAt = steps.findIndex((step) => step.kind === 'rest');

  /** Opens the book as `heroName`, the name box's text with any blocked words out. */
  function open(heroName: string, from: number, picks: readonly number[]) {
    void ctrl.fetch(saveReaderSettings, { ...hero, name: heroName.trim() });
    setProgress({ picks, keptGoing: restAt >= 0 && from > restAt });
    setReadSteps(new Set());
    setMetSteps(new Set());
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
          icon="🔖"
          title={`Sweet dreams, ${name}.`}
          note="Your place is saved. Tomorrow the story starts right where you stopped."
          onAgain={undefined}
        />
      </Page>
    );
  }

  const pages = storyPages(story, storyVersion(hero.grade, hero.words), name);
  const shown = steps.slice(0, reachableSteps(steps, progress));
  const current = Math.min(place.step, shown.length - 1);
  const next = current + 1 < shown.length ? current + 1 : undefined;
  const readAloudHere = hero.readAloud !== 'off' && (!night || hero.readAloudAtBedtime);

  /** Whether the page at this step waits for the child to read it before the next one opens. */
  function waitsForReading(at: number): boolean {
    const step = shown[at];
    if (step?.kind !== 'page' || !readAloudHere || readSteps.has(at)) return false;
    return pageWaits(hero.readAloud, step.page);
  }

  /** Turns to a step, unless the page showing waits to be read first: then it's the child's turn. */
  function turnTo(target: number) {
    if (target > current && waitsForReading(current)) {
      setTurning(true);
      return;
    }
    if (target > current) meetWordStars(current);
    goTo(target);
  }

  /** Counts the child's word stars on a page they read, once per page each reading. */
  function meetWordStars(at: number) {
    const step = shown[at];
    if (step?.kind !== 'page' || metSteps.has(at)) return;
    setMetSteps(new Set(metSteps).add(at));
    if (bank.words.length > 0) void ctrl.fetch(meetSavedWords, pageWords(step.page));
  }

  /** A tapped word: say it as printed ("brand-new"), then open its card. */
  function openWord(word: string, printed: string) {
    const spoken = spokenWord(printed);
    say(spoken);
    setHelp({ word, spoken });
  }

  function readIt() {
    meetWordStars(current);
    setReadSteps(new Set(readSteps).add(current));
    setTurning(false);
    if (next !== undefined) goTo(next);
  }

  const locked = next !== undefined && waitsForReading(current);
  const currentStep = shown[current];
  const currentText = currentStep?.kind === 'page' ? pageWords(currentStep.page) : undefined;

  /** The words of a page as read aloud: an answer's line, then the page's own words. */
  function pageWords(page: number): string {
    const line = pickedLine(story, page, progress.picks);
    const text = pages[page]!;
    return line === undefined ? text : `${withName(line, name)} ${text}`;
  }

  function renderStep(step: Step, at: number) {
    switch (step.kind) {
      case 'page': {
        const line = pickedLine(story, step.page, progress.picks);
        return (
          <BookPage
            picture={book.pictures[step.page]!}
            night={night}
            pageLabel={`Page ${step.page + 1} of ${pages.length}`}
            line={line === undefined ? undefined : withName(line, name)}
            text={pages[step.page]!}
            onWord={hero.wordHelp ? openWord : undefined}
            markNewWords={hero.markNewWords}
            saved={savedWords}
          />
        );
      }
      case 'choice': {
        const moment = story.choices![step.choice]!;
        return (
          <Question
            ask={withName(moment.ask, name)}
            options={moment.options.map((o) => `${o.icon} ${withName(o.label, name)}`)}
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
        onValueChange={(value) => turnTo(Number(value))}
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
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel="Read this page to me"
          disabled={currentText === undefined}
          onPress={() => currentText !== undefined && say(currentText)}
        >
          🔊
        </Button>
        <Button
          variant={locked ? 'outline' : 'soft'}
          tone="accent"
          size="lg"
          accessibilityLabel={locked ? 'Read this page aloud to open the next one' : 'Next page'}
          disabled={next === undefined}
          onPress={() => next !== undefined && turnTo(next)}
        >
          {locked ? '🔒' : '→'}
        </Button>
      </Inline>
      <WordCard
        word={help.word}
        spoken={help.spoken}
        saved={savedWords.has(help.word)}
        canSave={canSave(help.word, name)}
        onToggleSave={() => void ctrl.fetch(toggleSavedWord, help.word)}
        onClose={() => setHelp({ word: '', spoken: '' })}
      />
      {turning && currentText !== undefined ? (
        <ReadAloudTurn
          key={current}
          name={name}
          text={currentText}
          what={hero.readAloudWhat}
          passLevel={hero.passLevel}
          onDone={readIt}
          onClose={() => setTurning(false)}
        />
      ) : null}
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
          {withName(story.blurb, hero.name.trim() || 'your child')}
        </Text>

        <Stack gap="2">
          <Text role="label" nativeID="hero-name">
            Who is the hero?
          </Text>
          <Input
            size="lg"
            value={hero.name}
            onChangeText={kindWords.change}
            placeholder="Child's name"
            accessibilityLabelledBy="hero-name"
            autoComplete="off"
            maxLength={24}
          />
          {kindWords.worry === undefined ? null : (
            <Text role="body" testID="worry">
              💛 {tellAGrownUp}
            </Text>
          )}
          {kindWords.tuckedAway ? <TuckedAway /> : null}
        </Stack>

        <Choices
          label="School grade"
          options={schoolGrades.map((grade) => ({ value: grade, text: schoolGradeLabels[grade] }))}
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

        <ReadingHelpSettings settings={hero} onChange={onHeroChange} />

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
        </Inline>
      </Stack>
    </Page>
  );
}

/** One page: its painting, then the words, big enough to read together. */
function BookPage({
  picture,
  night,
  pageLabel,
  line,
  text,
  onWord,
  markNewWords,
  saved,
}: {
  readonly picture: number;
  readonly night: boolean;
  readonly pageLabel: string;
  /** A line the child's last answer added, read before the page's own words. */
  readonly line: string | undefined;
  readonly text: string;
  /** Opens a tapped word's card; leave out when word help is off. */
  readonly onWord: ((word: string, printed: string) => void) | undefined;
  readonly markNewWords: boolean;
  readonly saved: ReadonlySet<string>;
}) {
  return (
    <Stack gap="4">
      <MovingPicture picture={picture} label={pageLabel} night={night} />
      {line === undefined ? null : (
        <PageWords
          text={line}
          onWord={onWord}
          markNewWords={markNewWords}
          saved={saved}
          secondary
        />
      )}
      <PageWords text={text} onWord={onWord} markNewWords={markNewWords} saved={saved} />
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
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  moment: { marginTop: 24 },
  answers: { width: '100%', maxWidth: 360 },
  bar: { paddingHorizontal: 16, paddingVertical: 8 },
});
