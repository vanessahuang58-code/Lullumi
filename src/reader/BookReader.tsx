import { HeartButton } from '@/stories/HeartButton';
import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Pager, Stack, Surface, Text } from '@reactive/silk-native';
import { Link, useIsFocused } from 'expo-router';
import { Suspense, useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { isTrying } from '@/account/accounts';
import { useSignedIn } from '@/account/useSignedIn';
import { HeroCast } from '@/heroes/HeroCast';
import { HeroMaker } from '@/heroes/HeroMaker';
import { KeepHeroDialog } from '@/heroes/KeepHeroDialog';
import { getHeroLook, saveHeroLook, type HeroLookValues } from '@/heroes/look';
import { TwoSides } from '@/heroes/TwoSides';
import type { Language } from '@/language/language';
import { ClawMachine } from '@/modes/ClawMachine';
import { LightsOff } from '@/modes/LightsOff';
import {
  finishNightStory,
  getModeSettings,
  getTonight,
  nightOf,
  type ModeSettings,
} from '@/modes/settings';
import { timeOfDay } from '@/modes/time';
import { useClock, useTimeOfDay } from '@/modes/useMode';
import { NameSoundBox } from '@/nameSound/NameSoundBox';
import { canPrint } from '@/print/printBook';
import { PrintSetup } from '@/print/PrintSetup';
import { getAvatarLook } from '@/avatar/look';
import { MysteryPrize } from '@/prizes/MysteryPrize';
import { finishReading, getGoals } from '@/goals/goals';
import { getPrizes, nextToOpen } from '@/prizes/prizes';
import { StickerPage } from '@/stickers/StickerPage';
import { playful } from '@/theme/palette';
import { earnedBy, getStickers, type Earned } from '@/stickers/stickers';
import { stickerWords } from '@/stickers/words';
import type { Narration } from '@/reading/recordedVoice';
import { hush, isSpeaking, narrateAs, say } from '@/reading/speech';
import { useRecordings, useStoryteller } from '@/reading/useStoryteller';
import { countBookRead, countWordsMet } from '@/reading/vocab';
import { markStoryRead } from '@/crew/storyGalaxy';
import { canSave, getWordBank, meetSavedWords, toggleSavedWord } from '@/reading/wordBank';
import { spokenWord, tokens } from '@/reading/words';
import { NameBox } from '@/safety/NameBox';
import { useKindWords } from '@/safety/useKindWords';
import {
  storyPages,
  storyVersion,
  stretchAvailable,
  stretchFor,
  withName,
} from '@/stories/starter/reading';
import { buttonGlow } from '@/ui/buttonGlow';
import { SparkButton, SparkLink } from '@/ui/SparkLink';
import { Choices } from '@/ui/Choices';
import { GlowHeading } from '@/ui/GlowHeading';
import { Page } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { tapSize } from '@/ui/tapSize';
import { schoolGrades, wordStretches } from '@/words/grades';

import { BookHero } from './BookHero';
import type { Book, Picture } from './books';
import { FinishFirst } from './FinishFirst';
import { HowItFelt } from './HowItFelt';
import { readerWords } from './readerWords';
import { keepUnscrolled } from './keepUnscrolled';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import { useOpenBooks } from './openBooks';
import { ReadAloudTurn } from './ReadAloudTurn';
import { ReadingHelpSettings } from './ReadingHelpSettings';
import { echoGlow, RepeatAfterMe, type EchoGlow, type EchoPhase } from './RepeatAfterMe';
import { Question } from './Question';
import {
  asksReadingHelp,
  countBookStarted,
  getBookmark,
  getReaderSettings,
  pageWaits,
  savePlace,
  saveReaderSettings,
  saveReadingHelp,
  type ReaderSettingsValues,
  type ReadingHelpValues,
  nameMaxLength,
  nameSoundOf,
  type NameSound,
} from './settings';
import {
  bookSteps,
  pickedLine,
  reachableSteps,
  withStoryPicks,
  type Progress,
  type Step,
} from './steps';
import { PageWords, WordCard } from './WordHelp';

/**
 * A book from cover to ending, read the way the time of day asks. Night mode
 * is calm: the narrator reads every page, the grown-up sets how many questions
 * there are, the book can rest after eight pages, the last page can be heard
 * with the lights off, and a few stories a night is enough. Day mode is
 * playful: pictures wiggle, Lumi cheers good reading, and a finished story
 * earns a sticker and a turn at the galaxy claw machine.
 */
export function BookReader({
  book,
  resume = false,
}: {
  readonly book: Book;
  /** Opens at the saved place, past the cover, when there is one. */
  readonly resume?: boolean;
}) {
  const modes = useSuspense(getModeSettings);
  // A book keeps the time of day it opened in, even if Auto turns to Night halfway.
  const { mode } = useTimeOfDay();
  const [night] = useState(mode === 'night');
  // The nightly limit goes by the grown-up's choice alone: no tap on the home page lifts it.
  const [limited] = useState(() => timeOfDay(modes.choice, new Date(), modes) === 'night');
  /** The visitor's own child, in a book that stars them. */
  const kept = useSuspense(getHeroLook);
  const [look, setLook] = useState<HeroLookValues>(kept);
  const { name } = useSuspense(getReaderSettings);
  return (
    <HeroCast book={book} look={look}>
      <BookFlow
        book={book}
        night={night}
        limited={limited}
        modes={modes}
        look={look}
        onLook={setLook}
        // A family that keeps its hero, name and all, goes straight to the cover.
        startAt={book.cast && !(kept.kept && name !== '') ? 'hero' : 'cover'}
        resume={resume && name !== ''}
      />
    </HeroCast>
  );
}

/** Questions a child answers at night, by how much the grown-up wants them to do. */
const nightQuestions: Readonly<Record<ModeSettings['nightInteraction'], number>> = {
  listen: 0,
  little: 1,
  full: Infinity,
};

/**
 * At night a page stays until the narrator has read it and this long after,
 * so the words can settle; then the next page opens (or, in Just-listen
 * nights, turns by itself).
 */
const heardPauseMs = 5000;

/**
 * When a tapped word cuts the narrator off, it starts the page over once the
 * voice is quiet: it checks this often, at most this many times.
 */
const quietCheckMs = 1000;
const quietChecks = 30;

/** How long the ending stands on its own before the grown-up is asked anything. */
const inviteAfterMs = 2500;

/**
 * Which screen shows: making the hero (in a book that stars the child), the
 * cover, a step of the book, goodnight after a bookmark, the sticker page, or
 * getting the book ready to print.
 */
type Place =
  | { readonly at: 'hero' }
  | { readonly at: 'cover' }
  | { readonly at: 'step'; readonly step: number }
  | { readonly at: 'saved' }
  | { readonly at: 'stickers' }
  | { readonly at: 'print' };

function BookFlow({
  book,
  night,
  limited,
  modes,
  look,
  onLook,
  startAt,
  resume,
}: {
  readonly book: Book;
  readonly night: boolean;
  /** Whether the grown-up's stories per night hold, and this book counts toward them. */
  readonly limited: boolean;
  readonly modes: ModeSettings;
  readonly look: HeroLookValues;
  readonly onLook: (look: HeroLookValues) => void;
  readonly startAt: 'hero' | 'cover';
  readonly resume: boolean;
}) {
  const glow = night ? buttonGlow.dim : buttonGlow.bright;
  const { story } = book;
  const language = book.language ?? 'en';
  const copy = readerWords[language];
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const bank = useSuspense(getWordBank);
  const savedWords = new Set(bank.words.map((saved) => saved.word));
  const bookmark = useSuspense(getBookmark, { book: story.id });
  const nightKey = useClock((now) => nightOf(now, modes.dayFrom), `${modes.dayFrom}`);
  const tonight = useSuspense(getTonight, { night: nightKey });
  const { reads } = useSuspense(getStickers);
  const goals = useSuspense(getGoals);
  const prizes = useSuspense(getPrizes);
  const avatar = useSuspense(getAvatarLook);
  const prizeWaits = nextToOpen(prizes, avatar) !== undefined;
  /**
   * What the cover changed and has not saved yet. Only this is saved, so a book
   * left open under the grown-ups page doesn't undo what was changed there.
   */
  const [changes, setChanges] = useState<Partial<ReaderSettingsValues>>({});
  const hero = { ...settings, ...changes };
  // Reading help knows English words only.
  const askHelp = language === 'en' && asksReadingHelp(settings);

  const questions = night ? nightQuestions[modes.nightInteraction] : Infinity;
  const steps = bookSteps(story, { rest: night, questions });
  const restAt = steps.findIndex((step) => step.kind === 'rest');
  const asleep = limited && tonight.finished >= modes.storiesPerNight;
  // Day and Night lay a book out in different steps, so a place is a page.
  const savedAt = steps.findIndex((step) => step.kind === 'page' && step.page === bookmark.page);
  const resumeAt = bookmark.page > 0 && savedAt > 0 ? savedAt : 0;
  const progressAt = (step: number, picks: readonly number[]): Progress => ({
    picks: withStoryPicks(story, questions, picks),
    keptGoing: restAt >= 0 && step > restAt,
  });
  const [place, setPlace] = useState<Place>(() =>
    resume && resumeAt > 0 && !asleep ? { at: 'step', step: resumeAt } : { at: startAt },
  );
  const [progress, setProgress] = useState<Progress>(() => progressAt(resumeAt, bookmark.picks));
  /** Steps whose page the child has read aloud (or skipped), so they turn freely now. */
  const [readSteps, setReadSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** Whether the child's read-aloud turn for the page showing is open. */
  const [turning, setTurning] = useState(false);
  /** The step being repeated after the storyteller, and how far it is. */
  const [echo, setEcho] = useState<{ readonly step: number; readonly phase: EchoPhase }>();
  /** The word whose card is open: its plain form, and as printed for the voice. */
  const [help, setHelp] = useState({ word: '', spoken: '' });
  /** A grown-up turned the lights back on after lights-off listening. */
  const [lightsOn, setLightsOn] = useState(false);
  /** Steps whose page the child read out loud this reading. */
  const aloudSteps = useRef(new Set<number>());
  /** What this reading earned, once it reached the end and was counted. */
  const [earned, setEarned] = useState<Earned>();
  /** Whether the grown-up sees what a free account adds, a moment after a book that stars their child. */
  const [invited, setInvited] = useState(false);
  // Not known yet counts as signed in: better no offer than one to a family that has an account.
  const trying = isTrying(useSignedIn() ?? true);
  const invite = !!earned && trying && book.cast !== undefined;
  useEffect(() => {
    if (!invite) return;
    const timer = setTimeout(() => setInvited(true), inviteAfterMs);
    return () => clearTimeout(timer);
  }, [invite]);
  /** Steps whose page already counted toward the child's word stars this reading. */
  const [metSteps, setMetSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** Night: steps whose page the narrator has finished reading, pause included. */
  const [heardSteps, setHeardSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** Night: times the child asked to hear the page again. */
  const [replay, setReplay] = useState(0);

  // Settings can open over a page: its voice stops too, and starts the page over after.
  const showing = useIsFocused();
  /** By day: this page and each one after it is read, until 🔊 is tapped off (or on again). */
  const [readingAlong, setReadingAlong] = useState(modes.readByDay);

  // At the grown-up's limit of books left partway, a new one waits until one is finished. Only
  // books for the same time of day count, so an adventure never keeps a bedtime book shut.
  // One finished before, or being tried, always opens.
  const openBooks = useOpenBooks();
  const optional = !!reads[story.id] || (trying && book.cast !== undefined);
  const unfinished = openBooks.filter((left) => !left.optional && left.mood === story.mood);
  const waits =
    !optional &&
    modes.unfinishedBooks !== null &&
    unfinished.length >= modes.unfinishedBooks &&
    !unfinished.some(({ id }) => id === story.id);

  /** Shows a step, and keeps it as the place to come back to until the book is finished. */
  function moveTo(step: number, picks = progress.picks) {
    setPlace({ at: 'step', step });
    if (!earned && steps[step]?.kind !== 'end') keepPlace(step, picks);
  }

  /** Saves the page at a step, or the one just before a question or rest. */
  function keepPlace(step: number, picks: readonly number[]) {
    const last = steps.slice(0, step + 1).findLast((each) => each.kind === 'page');
    // The first page is no place to go back to, and turning back to it keeps the last one.
    if (!last?.page) return;
    void ctrl.fetch(savePlace, { id: story.id, page: last.page, picks, optional });
  }

  /** Saves what the cover changed, with the name box's text once any blocked words are out. */
  function keepHero(heroName: string) {
    const named = { ...changes, name: heroName.trim() };
    setChanges(named);
    void ctrl.fetch(saveReaderSettings, named).then(() => setChanges({}));
  }

  function open(heroName: string, from: number, picks: readonly number[]) {
    keepHero(heroName);
    if (askHelp && from === 0) void ctrl.fetch(countBookStarted);
    const start = progressAt(from, picks);
    setProgress(start);
    setReadSteps(new Set());
    setLightsOn(false);
    aloudSteps.current = new Set();
    setEarned(undefined);
    setMetSteps(new Set());
    setHeardSteps(new Set());
    setReadingAlong(modes.readByDay);
    setPlace({ at: 'step', step: from });
    // Starting over lets go of the old place.
    if (from === 0 && bookmark.page > 0)
      void ctrl.fetch(savePlace, { id: story.id, page: 0, picks: [], optional });
    keepPlace(from, start.picks);
  }

  /** Shows a step; reaching the end finishes the book. */
  function goTo(step: number) {
    moveTo(step);
    if (steps[step]?.kind === 'end') finishBook();
  }

  /**
   * The book reached its end: it opens from the cover next time, and counts
   * once per reading, toward tonight's stories, stickers, mystery prizes and goals.
   */
  function finishBook() {
    if (earned) return;
    void ctrl.fetch(savePlace, { id: story.id, page: 0, picks: [], optional });
    const reading = {
      story: story.id,
      pages: steps.filter((step) => step.kind === 'page').length,
      aloudPages: aloudSteps.current.size,
      canHear: language === 'en',
    };
    setEarned(earnedBy(reading, reads));
    void ctrl.fetch(countBookRead);
    void ctrl.fetch(finishReading, reading);
    // A companion story lights its star in the story galaxy on the companions page.
    void ctrl.fetch(markStoryRead, { story: story.id });
    if (limited) void ctrl.fetch(finishNightStory, { night: nightKey });
  }

  function pick(choice: number, option: number, at: number) {
    const picks = [...progress.picks];
    picks[choice] = option;
    setProgress({ ...progress, picks });
    moveTo(at + 1, picks);
    // A book being repeated goes on that way past the question.
    setEcho((now) => (now?.step === at ? { ...now, step: at + 1 } : now));
  }

  function keepGoing(at: number) {
    setProgress({ ...progress, keptGoing: true });
    moveTo(at + 1);
  }

  function bookmarkForTomorrow(at: number) {
    keepPlace(at + 1, progress.picks);
    setPlace({ at: 'saved' });
  }

  const name = hero.name.trim();
  const nameSound = nameSoundOf(hero);
  useStoryteller(night ? 'night' : 'day', name, nameSound);

  if ((place.at === 'cover' || place.at === 'hero') && asleep) {
    return <StoriesAsleep name={name} count={tonight.finished} />;
  }

  if ((place.at === 'cover' || place.at === 'hero') && waits) {
    return <FinishFirst books={unfinished} language={language} />;
  }

  if (place.at === 'hero') {
    return (
      <HeroMaker
        book={book}
        name={hero.name}
        look={look}
        night={night}
        onName={(heroName) => setChanges((earlier) => ({ ...earlier, name: heroName }))}
        onLook={onLook}
        onDone={(heroName) => {
          keepHero(heroName);
          void ctrl.fetch(saveHeroLook, look);
          setPlace({ at: 'cover' });
        }}
      />
    );
  }

  if (place.at === 'cover') {
    return (
      <Cover
        book={book}
        hero={hero}
        onHeroChange={(more) => setChanges((earlier) => ({ ...earlier, ...more }))}
        onNameSound={(nameSound) => {
          setChanges((earlier) => ({ ...earlier, nameSound }));
          // Kept at once, as the box says so, even if no book is opened after.
          void ctrl.fetch(saveReaderSettings, { nameSound });
        }}
        known={settings.name !== ''}
        askHelp={askHelp}
        // Saved at once, so Settings opened from here shows the same.
        onHelpChange={(help) => void ctrl.fetch(saveReadingHelp, help)}
        resumeAt={resumeAt}
        night={night}
        afterHero={startAt === 'hero'}
        onChangeHero={book.cast && (() => setPlace({ at: 'hero' }))}
        onOpen={(heroName) => open(heroName, 0, [])}
        onResume={(heroName) => open(heroName, resumeAt, bookmark.picks)}
        onPrint={(heroName) => {
          keepHero(heroName);
          setPlace({ at: 'print' });
        }}
      />
    );
  }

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
          title={copy.sweetDreams(name)}
          note={copy.placeSaved}
          onAgain={undefined}
        />
      </Page>
    );
  }

  if (place.at === 'stickers') {
    return (
      <StickerPage
        earned={earned}
        language={language}
        footer={
          <Inline gap="3" justify="center" wrap="wrap">
            <SparkButton soft onPress={() => setPlace({ at: 'cover' })}>
              {copy.readAgain}
            </SparkButton>
            <SparkLink href="/library">{copy.shelf}</SparkLink>
          </Inline>
        }
      />
    );
  }

  const pages = storyPages(story, version, name);
  // Word cards, word games and listening to the child read know English words only.
  const english = language === 'en';
  const shown = steps.slice(0, reachableSteps(steps, progress));
  const current = Math.min(place.step, shown.length - 1);
  const next = current + 1 < shown.length ? current + 1 : undefined;
  // Just-listen nights never stop for reading aloud: the pages turn by themselves.
  const listening = night && modes.nightInteraction === 'listen';
  const readAloudHere =
    hero.readAloud !== 'off' && (!night || hero.readAloudAtBedtime) && !listening && english;

  /** Whether the page at this step waits for the child to read it before the next one opens. */
  function waitsForReading(at: number): boolean {
    const step = shown[at];
    if (step?.kind !== 'page' || !readAloudHere || readSteps.has(at)) return false;
    return pageWaits(hero.readAloud, step.page);
  }

  /**
   * Turns to a step, unless the page showing waits: at night for the narrator
   * to finish it, or for the child to read it first, which makes it their turn.
   */
  function turnTo(target: number) {
    if (target > current && hearing) return;
    if (target > current && waitsForReading(current)) {
      setEcho(undefined);
      setTurning(true);
      return;
    }
    if (target > current) meetWordStars(current);
    goTo(target);
  }

  /** The narrator finished a page: the next one opens, and in Just-listen nights turns by itself. */
  function heard(at: number) {
    if (!night) return;
    setHeardSteps(new Set(heardSteps).add(at));
    if (!listening || at + 1 >= shown.length) return;
    meetWordStars(at);
    goTo(at + 1);
  }

  /**
   * Counts the words on a page the child read, once per page each reading: as
   * word stars met, and as words the games can quiz.
   */
  function meetWordStars(at: number) {
    const step = shown[at];
    if (!english || step?.kind !== 'page' || metSteps.has(at)) return;
    setMetSteps(new Set(metSteps).add(at));
    const text = pageWords(step.page);
    if (bank.words.length > 0) void ctrl.fetch(meetSavedWords, text);
    void ctrl.fetch(countWordsMet, text);
  }

  /** A tapped word: say it as printed ("brand-new"), then open its card if it is English. */
  function openWord(word: string, printed: string) {
    const spoken = spokenWord(printed);
    say(spoken, { language });
    if (english) setHelp({ word, spoken });
  }

  /** The child read the page aloud (`read`) or skipped it: the next page opens. */
  function readIt(read: boolean) {
    meetWordStars(current);
    if (read) aloudSteps.current.add(current);
    setReadSteps(new Set(readSteps).add(current));
    setTurning(false);
    if (next !== undefined) goTo(next);
  }

  // What bedtime saves for the day, in one calm line.
  const inTheMorning = prizeWaits
    ? copy.prizeInTheMorning
    : earned === 'tryAloud'
      ? stickerWords[language].earned.tryAloud
      : stickerWords[language].inTheMorning;

  const locked = next !== undefined && waitsForReading(current);
  const currentStep = shown[current];
  const currentText = currentStep?.kind === 'page' ? pageWords(currentStep.page) : undefined;
  // Repeat after me is playful, so it is by day only; turning the page ends it.
  const echoPhase = !night && echo?.step === current ? echo.phase : undefined;
  const echoing = echoPhase !== undefined && echoPhase.at !== 'ask';

  // Night's last page, heard in the dark: the screen fades and the voice reads on.
  const lastPageAt = steps.findLastIndex((step) => step.kind === 'page');
  const lastPage = steps[lastPageAt];
  const lightsOffHere = night && modes.lightsOff && !lightsOn;
  const inTheDark = lightsOffHere && (current === lastPageAt || (current > lastPageAt && !!earned));
  // At night the narrator reads every page aloud, except the one heard in the dark. By day it
  // does until 🔊 is tapped off, and lets the child take a turn at reading.
  const along = readingAlong && !night;
  const narration = (night ? !inTheDark : along && !turning) ? currentText : undefined;
  // At night the next page waits until it has.
  const hearing =
    night && narration !== undefined && next !== undefined && !heardSteps.has(current);

  // The page showing and the one after it, with `{name}` still in place.
  const soon = shown
    .slice(current, current + 2)
    .map((step) => {
      if (step.kind !== 'page') return '';
      const line = pickedLine(story, step.page, progress.picks) ?? '';
      return `${line} ${story.text[version.age][version.level][step.page]!}`;
    })
    .join('\n');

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
            details={book.moving?.get(step.page + 1)}
            night={night}
            pageLabel={copy.pageOf(step.page + 1, pages.length)}
            line={line === undefined ? undefined : withName(line, name)}
            text={pages[step.page]!}
            onWord={hero.wordHelp && !(at === current && echoing) ? openWord : undefined}
            glow={
              at === current ? echoGlow(echoPhase, pageWords(step.page), hero.echoSize) : undefined
            }
            markNewWords={hero.markNewWords && english}
            saved={savedWords}
          />
        );
      }
      case 'choice': {
        const moment = story.choices![step.choice]!;
        return (
          <Question
            hero={book.hero}
            details={book.moving?.get(moment.afterPage)}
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
            language={language}
            readAlong={along && showing}
            onStop={() => setReadingAlong(false)}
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
            title={night ? copy.goodnight(name) : copy.adventureComplete(name)}
            note={copy.forGrownUps(story.lesson)}
            // Bedtime ends with goodnight, not another story.
            onAgain={night ? undefined : () => setPlace({ at: 'cover' })}
          >
            {/* Its saved answers load on their own, so the page before never blinks out. */}
            <Suspense fallback={null}>{english ? <HowItFelt /> : null}</Suspense>
            {night ? (
              // Bedtime ends calmly: the boxes wait on the home page for the day.
              <Inline gap="3" align="center" justify="center" wrap="nowrap">
                <Text role="body" style={[styles.center, styles.shrink]}>
                  {inTheMorning}
                </Text>
                <ReadToMe
                  size="small"
                  language={language}
                  text={inTheMorning}
                  label={copy.readItToMe}
                />
              </Inline>
            ) : (
              <>
                {earned ? (
                  <>
                    <Inline gap="3" align="center" justify="center" wrap="nowrap">
                      <Text style={[styles.center, styles.shrink, styles.won]}>
                        {stickerWords[language].earned[earned]}
                      </Text>
                      <ReadToMe
                        size="small"
                        language={language}
                        text={stickerWords[language].earned[earned]}
                        label={copy.readItToMe}
                      />
                    </Inline>
                    {earned === 'tryAloud' ? null : (
                      <Inline justify="center">
                        <SparkButton onPress={() => setPlace({ at: 'stickers' })}>
                          {stickerWords[language].open}
                        </SparkButton>
                      </Inline>
                    )}
                  </>
                ) : null}
                {goals.news.some(({ goal, gave }) => goal !== 'books' && gave === 'star') ? (
                  <Text role="label" style={styles.center}>
                    {copy.goalStar}
                  </Text>
                ) : null}
                {goals.news.some(({ goal }) => goal === 'books') ? (
                  <Text role="label" style={styles.center}>
                    {copy.bookStar}
                  </Text>
                ) : null}
                {/* One game at a time: a mystery prize takes the claw machine's turn. */}
                <Suspense fallback={null}>
                  <MysteryPrize
                    words={copy.prize}
                    language={language}
                    otherwise={
                      earned && earned !== 'tryAloud' ? <ClawMachine words={copy.claw} /> : null
                    }
                  />
                </Suspense>
              </>
            )}
            <KeepHeroDialog
              book={book}
              name={name}
              look={look}
              open={invited}
              onClose={() => setInvited(false)}
            />
          </Ending>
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
            <Page pictureFirst={step.kind === 'page'}>{renderStep(step, at)}</Page>
          </Pager.Page>
        ))}
      </Pager.Root>
      {!night && english && currentText !== undefined ? (
        <RepeatAfterMe
          // Not the read-aloud turn's key: twins with one key leave a stray button behind.
          key={`repeat-${current}`}
          text={currentText}
          settings={hero}
          phase={echoPhase}
          onPhase={(phase) => {
            // Its voice takes over from the one reading along.
            if (phase) setReadingAlong(false);
            // The page left behind stops only its own repeating, not the next page's.
            setEcho((now) =>
              phase ? { step: current, phase } : now?.step === current ? undefined : now,
            );
          }}
          onSettings={(picked) => void ctrl.fetch(saveReaderSettings, picked)}
          onSaid={() => {
            readIt(true);
            // On to the next page the same way, with no tap needed.
            setEcho(
              next === undefined ? undefined : { step: next, phase: { at: 'listen', bit: 0 } },
            );
          }}
        />
      ) : null}
      <Inline justify="between" align="center" style={styles.bar}>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel={copy.backAPage}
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
          accessibilityLabel={copy.closeTheBook}
          onPress={() => setPlace({ at: 'cover' })}
        >
          ✕
        </Button>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel={
            currentText !== undefined && along ? copy.stopReading : copy.readThisPage
          }
          disabled={currentText === undefined}
          onPress={() => {
            // At night the narrator starts over, so the page still waits for it.
            if (night) setReplay(replay + 1);
            else {
              setEcho(undefined);
              setReadingAlong(!readingAlong);
            }
          }}
        >
          {currentText !== undefined && along ? '⏹️' : '🔊'}
        </Button>
        {night ? null : (
          <Button
            variant="ghost"
            tone="neutral"
            size="lg"
            accessibilityLabel={copy.readAloud}
            disabled={!english || currentStep?.kind !== 'page' || readSteps.has(current)}
            onPress={() => setTurning(true)}
          >
            🎤
          </Button>
        )}
        <Button
          variant={locked || hearing ? 'outline' : 'soft'}
          tone="accent"
          size="lg"
          accessibilityLabel={
            hearing ? copy.listenFirst : locked ? copy.readAloudFirst : copy.nextPage
          }
          disabled={next === undefined || hearing}
          onPress={() => next !== undefined && turnTo(next)}
          style={glow}
        >
          {hearing ? '🎧' : locked ? '🔒' : '→'}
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
          onPass={readIt}
          onClose={() => setTurning(false)}
          cheer={!night}
        />
      ) : null}
      <Narrator
        time={night ? 'night' : 'day'}
        name={name}
        nameSound={nameSound}
        page={steps.slice(0, current).filter((step) => step.kind === 'page').length}
        pages={pages.length}
        text={showing ? narration : undefined}
        soon={showing && english ? soon : ''}
        language={language}
        at={current}
        replay={replay}
        resumes={night}
        onRead={() => heard(current)}
      />
      {inTheDark && lastPage?.kind === 'page' ? (
        <LightsOff
          text={pageWords(lastPage.page)}
          language={language}
          name={name}
          onHeard={() => {
            meetWordStars(lastPageAt);
            goTo(lastPageAt + 1);
          }}
          onLightsOn={() => setLightsOn(true)}
        />
      ) : null}
    </Surface>
  );
}

/**
 * Reads the page aloud whenever the page changes, settling as the time of day
 * and how far into the book it is call for.
 * Once it has finished, and after the settling pause, `onRead` runs.
 */
function Narrator({
  time,
  name,
  nameSound,
  page,
  pages,
  text,
  soon,
  language,
  at,
  replay,
  resumes,
  onRead,
}: Narration & {
  /** The words to read; nothing is read while this is left out. */
  readonly text: string | undefined;
  /** The words it may be asked for soon, as written, so its voice can start at once. */
  readonly soon: string;
  readonly language: Language;
  /** Which step is showing, so the same words on a new page are read again. */
  readonly at: number;
  /** Counts the times the page was asked for again (🔊): each one reads it from the start. */
  readonly replay: number;
  /** Whether a page that a tapped word cut off is read again, or left there. */
  readonly resumes: boolean;
  readonly onRead: () => void;
}) {
  const read = useEffectEvent(onRead);
  // Before the reading below, so its words come as they should at this time of day.
  useEffect(
    () => narrateAs({ time, name, nameSound, page, pages }),
    [time, name, nameSound, page, pages],
  );
  useRecordings(soon, true);
  useEffect(() => {
    if (text === undefined) return;
    let live = true;
    let pause: ReturnType<typeof setTimeout> | undefined;
    const narrate = () =>
      say(text, {
        language,
        onDone: (how) => {
          if (!live) return;
          if (how === 'cut' && resumes) resumeWhenQuiet(1);
          else if (how === 'said') pause = setTimeout(() => live && read(), heardPauseMs);
        },
      });
    // A tapped word cut in: read the page again once the voice is quiet, or
    // after a while in case the device never says it is.
    // `check` counts from 1 up to quietChecks.
    const resumeWhenQuiet = (check: number) => {
      pause = setTimeout(() => {
        void isSpeaking().then((speaking) => {
          if (!live) return;
          if (speaking && check < quietChecks) resumeWhenQuiet(check + 1);
          else narrate();
        });
      }, quietCheckMs);
    };
    narrate();
    return () => {
      live = false;
      clearTimeout(pause);
      hush();
    };
  }, [text, language, at, replay, resumes]);
  return null;
}

/** Night mode's limit is reached: the stories sleep until tomorrow night. */
function StoriesAsleep({ name, count }: { readonly name: string; readonly count: number }) {
  return (
    <Page>
      <Card padding="5" radius="lg" style={styles.moment}>
        <Stack gap="5" align="center">
          <Text role="headingXl" accessible={false}>
            💤
          </Text>
          <Heading level="1" size="lg" style={styles.center}>
            The stories are asleep now.
          </Heading>
          <Text role="body" tone="secondary" style={styles.center}>
            {`${count === 1 ? 'One story' : `${count} stories`} tonight${name ? `, ${name}` : ''}. They will be here tomorrow, right where you left them. Goodnight.`}
          </Text>
          <Inline gap="3" wrap="wrap" justify="center">
            <Link href="/grown-ups" asChild>
              <Button tone="neutral" variant="ghost" size="md">
                ⚙️ Settings
              </Button>
            </Link>
            <Link href="/" asChild>
              <Button tone="accent" size="lg">
                🏠 Home
              </Button>
            </Link>
          </Inline>
        </Stack>
      </Card>
    </Page>
  );
}

/** The closed book: moving cover art, who the hero is, how the words read, and Open. */
function Cover({
  book,
  hero,
  onHeroChange,
  onNameSound,
  known,
  askHelp,
  onHelpChange,
  resumeAt,
  night,
  afterHero,
  onChangeHero,
  onOpen,
  onResume,
  onPrint,
}: {
  readonly book: Book;
  readonly hero: ReaderSettingsValues;
  readonly onHeroChange: (changes: Partial<ReaderSettingsValues>) => void;
  readonly onNameSound: (nameSound: NameSound | null) => void;
  /** Setup or an earlier book already saved the child's name, so the cover doesn't ask again. */
  readonly known: boolean;
  /** Whether the reading help box shows. */
  readonly askHelp: boolean;
  readonly onHelpChange: (changes: Partial<ReadingHelpValues>) => void;
  /** The step a bookmark saved, or 0 for none. */
  readonly resumeAt: number;
  readonly night: boolean;
  /** Whether making the hero came first, as step 1 of 2. */
  readonly afterHero: boolean;
  /** Goes back to making the hero, the step before this one in a book that stars the child. */
  readonly onChangeHero?: (() => void) | undefined;
  /** With the hero's name, checked for blocked words. */
  readonly onOpen: (heroName: string) => void;
  readonly onResume: (heroName: string) => void;
  /** Get the book ready to print as a paper book, with the hero's name in it. */
  readonly onPrint: (heroName: string) => void;
}) {
  const { story } = book;
  const copy = readerWords[book.language ?? 'en'];
  const [changing, setChanging] = useState(!known);
  /** Whether the reading help is open, in a book that keeps it folded away. */
  const [helping, setHelping] = useState(false);
  const ready = hero.name.trim().length > 0;
  const kindWords = useKindWords({
    text: hero.name,
    onText: (name) => onHeroChange({ name }),
    place: 'name',
    listen: true,
  });

  const blurb = withName(story.blurb, hero.name.trim() || copy.yourChild);

  /** Opens the book once the name is checked, if a kind name is left. */
  function whenNamed(open: (heroName: string) => void) {
    const checked = kindWords.finish();
    if (!checked.worried && checked.text.trim()) open(checked.text);
  }
  const title = (
    <PageTitle back="/library" backLabel={copy.backToShelf} replace dim={night}>
      {story.title}
    </PageTitle>
  );
  const painting = (
    <MovingPicture
      picture={book.pictures[0]!}
      details={book.moving?.get(1)}
      label={copy.coverOf(story.title)}
      night={night}
      playful={!night}
    />
  );
  const about = (
    <Inline gap="3" align="center" wrap="nowrap">
      <Text role="body" tone="secondary" style={styles.blurb}>
        {blurb}
      </Text>
      <ReadToMe
        size="small"
        text={`${story.title}. ${blurb}`}
        language={book.language}
        label={copy.readItToMe}
      />
      <HeartButton story={story.id} label={copy.keepInMyLibrary} />
    </Inline>
  );
  const reading = (
    <>
      <Choices
        label={copy.schoolGrade}
        options={schoolGrades.map((grade) => ({ value: grade, text: copy.grades[grade] }))}
        value={hero.grade}
        onChange={(grade) => onHeroChange({ grade, words: stretchFor(grade, hero.words) })}
      />
      <Choices
        label={copy.words}
        options={wordStretches.map((words) => ({
          value: words,
          text: copy.stretches[words],
          disabled: !stretchAvailable(hero.grade, words),
        }))}
        value={hero.words}
        onChange={(words) => onHeroChange({ words })}
      />
    </>
  );
  const help = askHelp ? (
    <ReadingHelpSettings onCover settings={hero} onChange={onHelpChange} />
  ) : null;
  const buttons = (
    <Inline gap="3" wrap="wrap">
      {resumeAt > 0 ? (
        <Button tone="accent" size="lg" disabled={!ready} onPress={() => whenNamed(onResume)}>
          {copy.keepReading}
        </Button>
      ) : null}
      <Button
        tone="accent"
        variant={resumeAt > 0 ? 'soft' : 'solid'}
        size="lg"
        disabled={!ready}
        onPress={() => whenNamed(onOpen)}
      >
        {resumeAt > 0 ? copy.startOver : copy.openTheBook}
      </Button>
      <Button
        tone="accent"
        variant="soft"
        size="lg"
        disabled={!ready || !canPrint}
        onPress={() => whenNamed(onPrint)}
      >
        {copy.print}
      </Button>
    </Inline>
  );

  // The hero is made by now, so this page holds only how the book reads.
  if (onChangeHero) {
    return (
      <Page wide>
        <Stack gap="5">
          {afterHero ? (
            <Text role="label" tone="secondary">
              Step 2 of 2
            </Text>
          ) : null}
          {title}
          <TwoSides picture={painting}>
            <Inline gap="3" align="center" wrap="wrap">
              <Text role="body" style={styles.starring}>
                {copy.starring(hero.name.trim(), hero.grade)}
              </Text>
              <Button variant="outline" tone="neutral" size="md" onPress={onChangeHero}>
                Change my hero
              </Button>
            </Inline>
            {buttons}
            {about}
            {reading}
            {helping ? (
              help
            ) : help ? (
              <Button
                variant="outline"
                tone="neutral"
                size="lg"
                style={styles.start}
                onPress={() => setHelping(true)}
              >
                👆 Reading help
              </Button>
            ) : null}
          </TwoSides>
        </Stack>
      </Page>
    );
  }

  return (
    <Page>
      <Stack gap="5">
        {title}
        {painting}
        {changing ? (
          <>
            <NameBox
              label={copy.whoIsTheHero}
              name={hero.name}
              kindWords={kindWords}
              placeholder={copy.childsName}
              maxLength={nameMaxLength}
              worryText={copy.tellAGrownUp}
              tuckedAwayText={copy.tuckedAway}
            />
            {(book.language ?? 'en') === 'en' ? (
              <NameSoundBox name={hero.name} value={hero.nameSound} onChange={onNameSound} />
            ) : null}
          </>
        ) : (
          <Inline gap="3" align="center" wrap="wrap">
            <BookHero hero={book.hero} show="face" size={72} />
            <Text role="body" style={styles.starring}>
              {copy.starring(hero.name.trim(), hero.grade)}
            </Text>
            <Button
              variant="ghost"
              tone="neutral"
              size="sm"
              style={tapSize.least}
              onPress={() => setChanging(true)}
            >
              {copy.change}
            </Button>
          </Inline>
        )}
        {buttons}
        {about}
        {changing ? reading : null}
        {help}
      </Stack>
    </Page>
  );
}

/** One page: its painting, then the words, big enough to read together. */
function BookPage({
  picture,
  details,
  night,
  pageLabel,
  line,
  text,
  onWord,
  glow,
  markNewWords,
  saved,
}: {
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  readonly night: boolean;
  readonly pageLabel: string;
  /** A line the child's last answer added, read before the page's own words. */
  readonly line: string | undefined;
  readonly text: string;
  /** Opens a tapped word's card; leave out when word help is off. */
  readonly onWord: ((word: string, printed: string) => void) | undefined;
  /** The words being repeated, counted over the line and the page's own words. */
  readonly glow: EchoGlow | undefined;
  readonly markNewWords: boolean;
  readonly saved: ReadonlySet<string>;
}) {
  const inLine = line === undefined ? 0 : tokens(line).length;
  /** Which words glow, for a part that starts at a word of the whole. */
  const glowing = (part: string, start: number) =>
    glow && tokens(part).map((_, at) => at + start >= glow.from && at + start < glow.to);
  return (
    <Stack gap="4">
      <MovingPicture
        picture={picture}
        details={details}
        label={pageLabel}
        night={night}
        // A tap makes it wiggle: Day mode's playful touch.
        playful={!night}
      />
      {line === undefined ? null : (
        <PageWords
          text={line}
          onWord={onWord}
          markNewWords={markNewWords}
          saved={saved}
          glowing={glowing(line, 0)}
          turn={glow?.turn}
          follow
          secondary
        />
      )}
      <PageWords
        text={text}
        onWord={onWord}
        markNewWords={markNewWords}
        saved={saved}
        glowing={glowing(text, inLine)}
        turn={glow?.turn}
        follow
      />
    </Stack>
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
  const copy = readerWords[book.language ?? 'en'];
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <Text role="headingXl" accessible={false}>
          🌙
        </Text>
        <BookHero hero={book.hero} show="face" size={96} />
        <Heading level="2" size="sm" style={styles.ask}>
          {copy.journey(name)}
        </Heading>
        <ReadToMe
          size="small"
          text={`${copy.journey(name)} ${copy.keepGoing}. ${copy.saveMyPlace}.`}
          language={book.language}
          label={copy.readItToMe}
        />
        <Stack gap="3" align="stretch" style={styles.answers}>
          <Button tone="accent" variant="soft" size="lg" onPress={onKeepGoing}>
            {copy.keepGoing}
          </Button>
          <Button tone="accent" size="lg" onPress={onBookmark}>
            {copy.saveMyPlace}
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
  children,
}: {
  readonly book: Book;
  readonly icon: string;
  readonly title: string;
  readonly note: string;
  /** Read the book again from its cover; leave out where that makes no sense. */
  readonly onAgain: (() => void) | undefined;
  /** What the ending gives or asks, such as Day mode's sticker, above the buttons. */
  readonly children?: ReactNode;
}) {
  const copy = readerWords[book.language ?? 'en'];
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
        <ReadToMe
          size="small"
          text={`${title} ${note}`}
          language={book.language}
          label={copy.readItToMe}
        />
        {children}
        <Inline gap="3" wrap="wrap" justify="center">
          {onAgain ? (
            <Button tone="accent" variant="soft" size="lg" onPress={onAgain}>
              {copy.readAgain}
            </Button>
          ) : null}
          <Link href="/library" replace asChild>
            <Button tone="accent" size="lg">
              {copy.shelf}
            </Button>
          </Link>
        </Inline>
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  blurb: { flex: 1 },
  start: { alignSelf: 'flex-start' },
  // Plain lettering, not the display face: a child just learning to read reads this.
  ask: { fontSize: 24, lineHeight: 32, textAlign: 'center' },
  won: { fontFamily: playful, fontSize: 20, lineHeight: 26 },
  shrink: { flexShrink: 1 },
  starring: { fontWeight: '700' },
  center: { textAlign: 'center' },
  moment: { marginTop: 24 },
  answers: { width: '100%', maxWidth: 360 },
  bar: { paddingHorizontal: 16, paddingVertical: 8 },
});
