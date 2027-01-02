import { GrownUpGate } from '@/grownUpPin/GrownUpGate';
import { HeartButton } from '@/stories/HeartButton';
import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Surface, Text } from '@reactive/silk-native';
import { Link, useIsFocused } from 'expo-router';
import { Suspense, useEffect, useEffectEvent, useState, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { isTrying } from '@/account/accounts';
import { useSignedIn } from '@/account/useSignedIn';
import { getAvatarLook } from '@/avatar/look';
import { HeroCast } from '@/heroes/HeroCast';
import { HeroMaker } from '@/heroes/HeroMaker';
import { KeepHeroDialog } from '@/heroes/KeepHeroDialog';
import { lookOfCharacter } from '@/heroes/fromCharacter';
import { getHeroLook, saveHeroLook, type HeroLookValues } from '@/heroes/look';
import { TwoSides } from '@/heroes/TwoSides';
import { SkyPicture } from '@/dashboard/Sky';
import type { Language } from '@/language/language';
import { ClawMachine } from '@/modes/ClawMachine';
import { LightsOff } from '@/modes/LightsOff';
import { useCalmMusic } from '@/modes/music';
import { BedtimeDim } from '@/modes/BedtimeDim';
import {
  finishNightStory,
  getModeSettings,
  getTonight,
  nightOf,
  sleepTonight,
  type ModeSettings,
} from '@/modes/settings';
import { SleepyAsk } from '@/modes/SleepyAsk';
import { timeOfDay } from '@/modes/time';
import { useClock, useTimeOfDay } from '@/modes/useMode';
import { asksIfSleepy, endsInTheDark, nightDepth, voiceAt } from '@/modes/windDown';
import { NameSoundBox } from '@/nameSound/NameSoundBox';
import { canPrint } from '@/print/printBook';
import { PrintSetup } from '@/print/PrintSetup';
import { MysteryPrize } from '@/prizes/MysteryPrize';
import { finishReading, getGoals } from '@/goals/goals';
import { StarLit } from '@/streak/StarLit';
import { useLightStar } from '@/streak/useLightStar';
import { StickerPage } from '@/stickers/StickerPage';
import { playful } from '@/theme/palette';
import { chooseFriend, earnedBy, getStickers, type Earned } from '@/stickers/stickers';
import { stickerWords } from '@/stickers/words';
import type { Narration } from '@/reading/recordedVoice';
import { hush, isSpeaking, narrateAs, say } from '@/reading/speech';
import { useRecordings, useStoryteller } from '@/reading/useStoryteller';
import { countBookRead, countWordsMet } from '@/reading/vocab';
import { markStoryRead } from '@/crew/storyGalaxy';
import { canSave, getWordBank, meetSavedWords, toggleSavedWord } from '@/reading/wordBank';
import { spokenWord } from '@/reading/words';
import { NameBox } from '@/safety/NameBox';
import { useKindWords } from '@/safety/useKindWords';
import {
  blurbFor,
  storyPages,
  storyVersion,
  stretchAvailable,
  stretchFor,
  withName,
} from '@/stories/starter/reading';
import { readyForSpooky } from '@/stories/spooky';
import { buttonGlow } from '@/ui/buttonGlow';
import { SparkButton, SparkLink } from '@/ui/SparkLink';
import { tapSounds } from '@/ui/tapSounds';
import { Choices } from '@/ui/Choices';
import { GlowHeading } from '@/ui/GlowHeading';
import { Page } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { SpeakerInLine } from '@/ui/SpeakerInLine';
import { tapSize } from '@/ui/tapSize';
import { schoolGrades, stretchedGrade, wordStretches, type SchoolGrade } from '@/words/grades';

import { BookHero } from './BookHero';
import { BookCover } from './BookCover';
import { BookPages, fitsInPairs, type PageShown, type WordsOnPage } from './BookPages';
import type { Book } from './books';
import { toneOf } from './bookTones';
import { wordGradeOf } from './autopilot';
import { HowItFelt } from './HowItFelt';
import { readerWords } from './readerWords';
import { useFromMap, useWayBack } from './useWayBack';
import { MovingPicture } from './MovingPicture';
import { PageTurner, type Turn } from './PageTurner';
import { Question } from './Question';
import {
  bookLookOf,
  getBookmark,
  getReaderSettings,
  pageWaitMs,
  saveBookmark,
  saveReaderSettings,
  type ReaderSettingsValues,
  nameMaxLength,
  nameSoundOf,
  type NameSound,
} from './settings';
import {
  bookSteps,
  pagesBefore,
  pagesBeforeRest,
  pickedLine,
  reachableSteps,
  withStoryPicks,
  type Progress,
  type Step,
} from './steps';
import { WordCard } from './WordHelp';

/**
 * A book from cover to ending, read the way the time of day asks. Night mode
 * is calm: the narrator reads every page, the grown-up sets how many questions
 * there are, the book can rest after eight pages, the last page can be heard
 * with the lights off, and a few stories a night is enough. Day mode is
 * playful: pictures wiggle, Lumi cheers good reading, and a finished story
 * earns a sticker and a turn at the galaxy claw machine.
 */
export function BookReader({ book }: { readonly book: Book }) {
  const modes = useSuspense(getModeSettings);
  // A made story opens in the time of day it was made in. Any other book keeps the
  // one it opened in, even if Auto turns to Night halfway.
  const { mode } = useTimeOfDay();
  const [night] = useState((book.time ?? mode) === 'night');
  // The nightly limit goes by the grown-up's choice alone: no tap on the home page lifts it.
  const [limited] = useState(() => timeOfDay(modes.choice, new Date(), modes) === 'night');
  /** The visitor's own child, in a book that stars them. */
  const kept = useSuspense(getHeroLook);
  const character = useSuspense(getAvatarLook);
  const [look, setLook] = useState<HeroLookValues>(
    character.made && !kept.picked ? lookOfCharacter(character) : kept,
  );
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
        // A child whose name and look are saved, as a hero or a character, goes straight to the cover.
        startAt={book.cast && !((kept.kept || character.made) && name !== '') ? 'hero' : 'cover'}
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

/** The Next button's moon fills over a page's rest, so a child sees it coming. */
const moonPhases = ['🌑', '🌒', '🌓', '🌔', '🌕'] as const;

/**
 * The moon for a rest that begins as it shows and lasts `ms`: a new phase
 * each fifth of the way, full at the end. On its own, so only it redraws.
 */
function RestMoon({ ms, onDone }: { readonly ms: number; readonly onDone?: () => void }) {
  const [since] = useState(() => Date.now());
  const [now, setNow] = useState(since);
  const done = useEffectEvent(() => onDone?.());
  useEffect(() => {
    const tick = setInterval(
      () => {
        const time = Date.now();
        setNow(time);
        if (time < since + ms) return;
        clearInterval(tick);
        done();
      },
      Math.max(100, ms / moonPhases.length),
    );
    return () => clearInterval(tick);
  }, [since, ms]);
  const phase = Math.floor(((now - since) / ms) * moonPhases.length);
  return moonPhases[Math.min(moonPhases.length - 1, Math.max(0, phase))];
}

/**
 * When a tapped word cuts the narrator off, it starts the page over once the
 * voice is quiet: it checks this often, at most this many times.
 */
const quietCheckMs = 1000;
const quietChecks = 30;

/** The quiet after the narrator's last word, even when the page has waited long enough. */
const breathMs = 1000;

/** How long the ending stands on its own before the grown-up is asked anything. */
const inviteAfterMs = 2500;

/** A grade or words picked on a book's cover take the place of the level Autopilot moved to. */
const levelStartsOver = { wordLevel: null, feltInARow: 0 } as const;

/** What was true as a reading reached its end, kept while the ending shows. */
interface Ended {
  readonly earned: Earned;
  /** The word level it was read in, so Autopilot moves the next book and not this one. */
  readonly wordLevel: SchoolGrade;
  /** Stories finished tonight before this one. */
  readonly storiesBefore: number;
  /** The child answered "Are you tired yet?" with "Not yet". */
  readonly stillAwake?: boolean;
}

/**
 * Which screen shows: making the hero (in a book that stars the child), the
 * cover, a step of the book, goodnight after a bookmark, the sticker page, or
 * getting the book ready to print.
 */
type Place =
  /** `fromCover` when it is being changed, so back leads to the cover. */
  | { readonly at: 'hero'; readonly fromCover?: boolean }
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
}: {
  readonly book: Book;
  readonly night: boolean;
  /** Whether the grown-up's stories per night hold, and this book counts toward them. */
  readonly limited: boolean;
  readonly modes: ModeSettings;
  readonly look: HeroLookValues;
  readonly onLook: (look: HeroLookValues) => void;
  readonly startAt: 'hero' | 'cover';
}) {
  const glow = night ? buttonGlow.dim : buttonGlow.bright;
  const { story } = book;
  const language = book.language ?? 'en';
  const copy = readerWords[language];
  const wayBack = useWayBack(copy);
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const bank = useSuspense(getWordBank);
  const savedWords = new Set(bank.words.map((saved) => saved.word));
  const bookmark = useSuspense(getBookmark, { book: story.id });
  const nightKey = useClock((now) => nightOf(now, modes.dayFrom), `${modes.dayFrom}`);
  const tonight = useSuspense(getTonight, { night: nightKey });
  const { reads } = useSuspense(getStickers);
  const goals = useSuspense(getGoals);
  /**
   * What the cover changed and has not saved yet. Only this is saved, so a book
   * left open under the grown-ups page doesn't undo what was changed there.
   */
  const [changes, setChanges] = useState<Partial<ReaderSettingsValues>>({});
  const hero = { ...settings, ...changes };
  // Saving the hero turns `startAt` to the cover while the book is open.
  const [heroFirst] = useState(startAt === 'hero');
  /** The step the closed book opens on, until it is turned. */
  const [opensAt, setOpensAt] = useState<number>();
  /** The word whose card is open: its plain form, and as printed for the voice. */
  const [help, setHelp] = useState({ word: '', spoken: '' });
  /** A grown-up turned the lights back on after lights-off listening. */
  const [lightsOn, setLightsOn] = useState(false);
  /** How this reading ended, once it reached the end and was counted. */
  const [ended, setEnded] = useState<Ended>();
  const earned = ended?.earned;
  /** Stories finished tonight before this one. */
  const storiesBefore = ended?.storiesBefore ?? tonight.finished;
  const asksIfTired =
    night &&
    limited &&
    modes.sleepyNudges &&
    asksIfSleepy(storiesBefore + 1, modes.storiesPerNight);
  /** Whether the grown-up sees what a free account adds, a moment after a book that stars their child. */
  const [invited, setInvited] = useState(false);
  // Not known yet counts as signed in: better no offer than one to a family that has an account.
  const trying = isTrying(useSignedIn() ?? true);
  // At bedtime the child answers "Are you tired yet?" first, and a child off to sleep is left be.
  const invite =
    !!earned && trying && book.cast !== undefined && (!asksIfTired || !!ended?.stillAwake);
  useEffect(() => {
    if (!invite) return;
    const timer = setTimeout(() => setInvited(true), inviteAfterMs);
    return () => clearTimeout(timer);
  }, [invite]);
  const star = useLightStar();
  /** Steps whose page already counted toward the child's word stars this reading. */
  const [metSteps, setMetSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** Night: steps whose page the narrator has finished reading, pause included. */
  const [heardSteps, setHeardSteps] = useState<ReadonlySet<number>>(() => new Set());
  /** By day: steps that rested their moment since the book opened, so they turn freely now. */
  const [rested, setRested] = useState<ReadonlySet<number>>(() => new Set());
  /** Night: the page whose narrator finished, resting before the next one opens. */
  const [resting, setResting] = useState<{ at: number; ms: number }>();
  /** Night: times the child asked to hear the page again. */
  const [replay, setReplay] = useState(0);

  // Settings can open over a page: its voice stops too, and starts the page over after.
  const showing = useIsFocused();
  /** By day: 🔊 was tapped, so this page and each one after it is read until it's tapped off. */
  const [readingAlong, setReadingAlong] = useState(false);

  const questions = night ? nightQuestions[modes.nightInteraction] : Infinity;
  const version = storyVersion(ended?.wordLevel ?? wordGradeOf(hero), 'right');
  const bookLook = fitsInPairs(story, version) ? bookLookOf(hero) : 'picture';
  const steps = bookSteps(story, { rest: night, questions, inPairs: bookLook !== 'picture' });
  const asleep = limited && (tonight.finished >= modes.storiesPerNight || tonight.sleepy);
  // A bookmark is only ever saved at the rest moment, and Day and Night lay a
  // book out in different steps, so it reopens on the first page after the rest
  // (the saved step only says that there is a bookmark).
  const afterRest = steps.findIndex(
    (step) => step.kind === 'page' && step.pages.includes(pagesBeforeRest),
  );
  const resumeAt = bookmark.step > 0 && afterRest > 0 ? afterRest : 0;
  const restAt = steps.findIndex((step) => step.kind === 'rest');
  const fromMap = useFromMap();
  // Its planet on the map was its cover, so the cover's questions would only ask again
  // what the family saved (Vanessa, 1-1). A bookmark still offers to go on from there.
  const [place, setPlace] = useState<Place>(
    fromMap && startAt === 'cover' && settings.name !== '' && resumeAt === 0 && !asleep
      ? { at: 'step', step: 0 }
      : { at: startAt },
  );
  const [progress, setProgress] = useState<Progress>({
    picks: withStoryPicks(story, questions, []),
    keptGoing: false,
  });

  /** Saves what the cover changed, with the name box's text once any blocked words are out. */
  function keepHero(heroName: string) {
    const named = { ...changes, name: heroName.trim() };
    setChanges(named);
    void ctrl.fetch(saveReaderSettings, named).then(() => setChanges({}));
  }

  function open(heroName: string, from: number, picks: readonly number[]) {
    keepHero(heroName);
    setProgress({
      picks: withStoryPicks(story, questions, picks),
      keptGoing: restAt >= 0 && from > restAt,
    });
    setLightsOn(false);
    setEnded(undefined);
    setMetSteps(new Set());
    setHeardSteps(new Set());
    setReadingAlong(false);
    setOpensAt(from);
    setPlace({ at: 'step', step: from });
    setResting(undefined);
    setRested(new Set());
  }

  /** Shows a step; reaching the end finishes the book. */
  function goTo(step: number) {
    setOpensAt(undefined);
    setPlace({ at: 'step', step });
    setResting(undefined);
    if (steps[step]?.kind === 'end') finishBook();
  }

  /**
   * The book reached its end: it opens from the cover next time, and counts
   * once per reading, toward tonight's stories, stickers, mystery prizes and goals.
   */
  function finishBook() {
    if (bookmark.step !== 0) {
      void ctrl.fetch(saveBookmark, { id: story.id, step: 0, picks: [] });
    }
    if (earned) return;
    const reading = {
      story: story.id,
      pages: steps.filter((step) => step.kind === 'page').length,
      // Reading out loud happens in learning mode, never here.
      aloudPages: 0,
      canHear: language === 'en',
    };
    setEnded({
      earned: earnedBy(reading, reads),
      wordLevel: wordGradeOf(hero),
      storiesBefore: tonight.finished,
    });
    void ctrl.fetch(countBookRead);
    void ctrl.fetch(finishReading, reading);
    void star.light();
    // A companion story lights its star in the story galaxy on the companions page.
    void ctrl.fetch(markStoryRead, { story: story.id });
    if (limited) void ctrl.fetch(finishNightStory, { night: nightKey });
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
  const nameSound = nameSoundOf(hero);
  useStoryteller(night ? 'night' : 'day', name, nameSound);

  // How far into tonight's stories the child is: the pages dim, the music
  // calms and the storyteller grows quieter as it goes.
  const pageCount = steps.filter((step) => step.kind === 'page').length;
  const pagesRead =
    place.at === 'step'
      ? steps.slice(0, place.step).filter((step) => step.kind === 'page').length
      : 0;
  const depth = night
    ? nightDepth({
        before: storiesBefore,
        perNight: modes.storiesPerNight,
        page: pagesRead,
        pages: pageCount,
      })
    : 0;
  useCalmMusic(depth);

  if ((place.at === 'cover' || place.at === 'hero') && asleep) {
    return <StoriesAsleep name={name} count={tonight.finished} />;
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
        changing={place.fromCover === true}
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
        resumeAt={resumeAt}
        night={night}
        onBack={heroFirst ? () => setPlace({ at: 'hero' }) : undefined}
        onChangeHero={book.cast && (() => setPlace({ at: 'hero', fromCover: true }))}
        onOpen={(heroName) => open(heroName, 0, [])}
        onResume={(heroName) => open(heroName, resumeAt, bookmark.picks)}
        onPrint={(heroName) => {
          keepHero(heroName);
          setPlace({ at: 'print' });
        }}
      />
    );
  }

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
            <SparkLink href={wayBack.href} dismissTo>
              {wayBack.button}
            </SparkLink>
          </Inline>
        }
      />
    );
  }

  const pages = storyPages(story, version, name);

  /** What a page says: the line an answer before it added, if any, and its own words. */
  function wordsOn(page: number): WordsOnPage {
    const line = pickedLine(story, page, progress.picks);
    return { line: line === undefined ? undefined : withName(line, name), text: pages[page]! };
  }

  /** The words of the pages shown together, as read aloud. */
  function pageWords(shownPages: readonly number[]): string {
    return shownPages
      .flatMap((page) => {
        const { line, text } = wordsOn(page);
        return line === undefined ? [text] : [line, text];
      })
      .join(' ');
  }

  // Word cards, word games and listening to the child read know English words only.
  const english = language === 'en';
  const shown = steps.slice(0, reachableSteps(steps, progress));
  const current = Math.min(place.step, shown.length - 1);
  const next = current + 1 < shown.length ? current + 1 : undefined;
  // Just-listen nights never stop for reading aloud: the pages turn by themselves.
  const listening = night && modes.nightInteraction === 'listen';

  /**
   * Turns to a step, unless the page showing waits: at night for the narrator
   * to finish it, by day for its short rest.
   */
  function turnTo(target: number) {
    if (target > current && (hearing || dayResting)) return;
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
    const text = pageWords(step.pages);
    if (bank.words.length > 0) void ctrl.fetch(meetSavedWords, text);
    void ctrl.fetch(countWordsMet, text);
  }

  /** A tapped word: say it as printed ("brand-new"), then open its card if it is English. */
  function openWord(word: string, printed: string) {
    const spoken = spokenWord(printed);
    say(spoken, { language });
    if (english) setHelp({ word, spoken });
  }

  // What bedtime saves for the day, in one calm line.
  const inTheMorning =
    earned === 'tryAloud'
      ? stickerWords[language].earned.tryAloud
      : stickerWords[language].inTheMorning;

  const currentStep = shown[current];
  const currentText = currentStep?.kind === 'page' ? pageWords(currentStep.pages) : undefined;

  // Night's last page, heard in the dark: the screen fades and the voice reads on.
  const lastPageAt = steps.findLastIndex((step) => step.kind === 'page');
  const lastPage = steps[lastPageAt];
  const lightsOffHere = night && modes.lightsOff && !lightsOn;
  const inTheDark =
    lightsOffHere &&
    (!limited || endsInTheDark(storiesBefore, modes.storiesPerNight, modes.sleepyNudges)) &&
    (current === lastPageAt || (current > lastPageAt && !!earned));
  // At night the narrator reads every page aloud, except the one heard in the dark. By day it
  // starts with 🔊.
  const along = readingAlong && !night;
  const narration = (night ? !inTheDark : along) ? currentText : undefined;
  // At night the next page waits until it has.
  const hearing =
    night && narration !== undefined && next !== undefined && !heardSteps.has(current);
  // A page waits from when it shows, once each reading; at night the narrator has to finish too.
  const waitMs = pageWaitMs(hero.pageWait);
  const dayResting =
    !night && currentText !== undefined && next !== undefined && waitMs > 0 && !rested.has(current);
  const restingHere = hearing && resting?.at === current;

  // What is showing and what comes after it, with `{name}` still in place.
  const soon = shown
    .slice(current, current + 2)
    .map((step) => {
      if (step.kind === 'end') return copy.forGrownUps(story.lesson);
      if (step.kind === 'choice') {
        const { ask, options } = story.choices![step.choice]!;
        return [ask, ...options.map(({ label }, at) => copy.answerAsked(label, at))].join('\n');
      }
      if (step.kind !== 'page') return '';
      const written = story.text[version.age][version.level];
      return step.pages
        .map((page) => `${pickedLine(story, page, progress.picks) ?? ''} ${written[page]!}`)
        .join('\n');
    })
    .join('\n');

  // In front of the first sentence on screen, where websites put it (Vanessa, 1-1). It reads
  // both pages of an open book.
  const hear = (
    <SpeakerInLine
      on={along}
      label={along ? copy.stopReading : copy.readThisPage}
      dim={night}
      onPress={() => {
        // At night the narrator starts over, so the page still waits for it.
        if (night) {
          setReplay(replay + 1);
          setResting(undefined);
        } else {
          setReadingAlong(!readingAlong);
        }
      }}
    />
  );

  const pagesOf = (step: Step | undefined): readonly PageShown[] =>
    step?.kind === 'page'
      ? step.pages.map((page) => ({
          picture: book.pictures[page]!,
          details: book.moving?.get(page + 1),
          label: copy.pageOf(page + 1, pages.length),
          ...wordsOn(page),
        }))
      : [];

  const tone = toneOf(story.id);
  function renderStep(step: Step, at: number, turn: Turn | undefined) {
    switch (step.kind) {
      case 'page': {
        return (
          <BookPages
            tone={tone}
            pages={pagesOf(step)}
            turning={turn && { other: pagesOf(shown[turn.other]), to: turn.to }}
            look={bookLook}
            night={night}
            onWord={openWord}
            markNewWords={english}
            saved={savedWords}
            read={step.pages[0]! / pages.length}
            cover={
              at === opensAt ? (
                <BookCover picture={book.pictures[0]!} title={story.title} tone={tone} />
              ) : undefined
            }
            hear={hear}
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
            first={
              night && limited && ended ? (
                storiesBefore + 1 >= modes.storiesPerNight ? (
                  <Text role="body" style={styles.center}>
                    {`${copy.lastStory} ${copy.storiesTomorrow}`}
                  </Text>
                ) : asksIfTired ? (
                  <SleepyAsk
                    name={name}
                    language={language}
                    onSleepy={() => void ctrl.fetch(sleepTonight, { night: nightKey })}
                    onNotYet={() => setEnded({ ...ended, stillAwake: true })}
                  />
                ) : null
              ) : null
            }
          >
            {/* Its saved answers load on their own, so the page before never blinks out. */}
            <StarLit stars={star.lit} language={language} />
            <Suspense fallback={null}>
              {english ? (
                <HowItFelt
                  bookText={steps
                    .flatMap((each) => (each.kind === 'page' ? [pageWords(each.pages)] : []))
                    .join(' ')}
                  name={name}
                />
              ) : null}
            </Suspense>
            {night ? (
              // Bedtime ends calmly: only a prize just won opens now, and stickers wait for the day.
              <Suspense fallback={null}>
                <MysteryPrize
                  words={copy.prize}
                  language={language}
                  otherwise={
                    <Inline gap="3" align="center" justify="center" wrap="nowrap">
                      <ReadToMe
                        size="small"
                        language={language}
                        text={inTheMorning}
                        label={copy.readItToMe}
                      />
                      <Text role="body" style={[styles.center, styles.shrink]}>
                        {inTheMorning}
                      </Text>
                    </Inline>
                  }
                />
              </Suspense>
            ) : (
              <>
                {earned ? (
                  <>
                    <Inline gap="3" align="center" justify="center" wrap="nowrap">
                      <ReadToMe
                        size="small"
                        language={language}
                        text={stickerWords[language].earned[earned]}
                        label={copy.readItToMe}
                      />
                      <Text style={[styles.center, styles.shrink, styles.won]}>
                        {stickerWords[language].earned[earned]}
                      </Text>
                    </Inline>
                    <Inline justify="center">
                      {earned === 'tryAloud' ? (
                        <SparkLink href={{ pathname: '/learn', params: { book: story.id } }}>
                          {copy.learnIt}
                        </SparkLink>
                      ) : (
                        <SparkButton onPress={() => setPlace({ at: 'stickers' })}>
                          {stickerWords[language].open}
                        </SparkButton>
                      )}
                    </Inline>
                  </>
                ) : null}
                {goals.news.some(({ gave }) => gave === 'star') ? (
                  <Text role="label" style={styles.center}>
                    {copy.goalStar}
                  </Text>
                ) : null}
                {/* One game at a time: a mystery prize takes the claw machine's turn. */}
                <Suspense fallback={null}>
                  <MysteryPrize
                    words={copy.prize}
                    language={language}
                    otherwise={
                      earned && earned !== 'tryAloud' ? (
                        <ClawMachine
                          words={copy.claw}
                          onWon={(friend) => void ctrl.fetch(chooseFriend, friend)}
                        />
                      ) : null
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
      <SkyPicture at={night ? 'night' : 'day'} />
      <PageTurner
        current={current}
        count={shown.length}
        hasPage={(at) => shown[at]?.kind === 'page'}
        onTurn={turnTo}
      >
        {(at, turn) => {
          const step = shown[at]!;
          const content = renderStep(step, at, turn);
          return step.kind === 'page' ? content : <Page>{content}</Page>;
        }}
      </PageTurner>
      <Inline justify="between" align="center" style={styles.bar} {...tapSounds.quiet}>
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
        {/* While a book reads itself, the words and their speaker can be below the screen. */}
        {along && currentText !== undefined ? (
          <Button
            variant="ghost"
            tone="neutral"
            size="lg"
            accessibilityLabel={copy.stopReading}
            onPress={() => setReadingAlong(false)}
          >
            ⏹️
          </Button>
        ) : null}
        <Button
          variant={hearing || dayResting ? 'outline' : 'soft'}
          tone="accent"
          size="lg"
          accessibilityLabel={
            hearing ? copy.listenFirst : dayResting ? copy.nextSoon : copy.nextPage
          }
          disabled={next === undefined || hearing || dayResting}
          onPress={() => next !== undefined && turnTo(next)}
          style={glow}
        >
          {dayResting ? (
            <RestMoon
              key={current}
              ms={waitMs}
              onDone={() => setRested((done) => new Set(done).add(current))}
            />
          ) : restingHere ? (
            <RestMoon key={current} ms={resting.ms} />
          ) : hearing ? (
            '🎧'
          ) : (
            '→'
          )}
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
      {lightsOffHere && !inTheDark ? <BedtimeDim depth={depth} /> : null}
      <Narrator
        time={night ? 'night' : 'day'}
        name={name}
        nameSound={nameSound}
        page={pagesBefore(steps, current)}
        pages={pages.length}
        loudness={night ? voiceAt(depth) : 1}
        text={showing ? narration : undefined}
        soon={showing && english ? soon : ''}
        language={language}
        at={current}
        replay={replay}
        resumes={night}
        wait={waitMs}
        onResting={(ms) => setResting({ at: current, ms })}
        onRead={() => heard(current)}
      />
      {inTheDark && lastPage?.kind === 'page' ? (
        <LightsOff
          text={pageWords(lastPage.pages)}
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
  loudness,
  text,
  soon,
  language,
  at,
  replay,
  resumes,
  wait,
  onResting,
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
  /** How long the page stays from when it shows, before `onRead`; a long page is read past it. */
  readonly wait: number;
  /** The reading finished and the rest began; it lasts this long. */
  readonly onResting: (ms: number) => void;
  readonly onRead: () => void;
}) {
  const read = useEffectEvent(onRead);
  const startRest = useEffectEvent((shownAt: number) => {
    if (wait === 0) return 0;
    const rest = Math.max(breathMs, shownAt + wait - Date.now());
    onResting(rest);
    return rest;
  });
  // Before the reading below, so its words come as they should at this time of day.
  useEffect(
    () => narrateAs({ time, name, nameSound, page, pages, loudness }),
    [time, name, nameSound, page, pages, loudness],
  );
  useRecordings(soon, true);
  useEffect(() => {
    if (text === undefined) return;
    const shownAt = Date.now();
    let live = true;
    let pause: ReturnType<typeof setTimeout> | undefined;
    const narrate = () =>
      say(text, {
        language,
        onDone: (how) => {
          if (!live) return;
          if (how === 'cut' && resumes) resumeWhenQuiet(1);
          else if (how === 'said') pause = setTimeout(() => live && read(), startRest(shownAt));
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
                ⚙️ Parent controls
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
  resumeAt,
  night,
  onBack,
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
  /** The step a bookmark saved, or 0 for none. */
  readonly resumeAt: number;
  readonly night: boolean;
  /** Goes back to making the hero, when that came first, as step 1 of 2. */
  readonly onBack: (() => void) | undefined;
  /** Changes the hero, in a book that stars the child. */
  readonly onChangeHero?: (() => void) | undefined;
  /** With the hero's name, checked for blocked words. */
  readonly onOpen: (heroName: string) => void;
  readonly onResume: (heroName: string) => void;
  /** Get the book ready to print as a paper book, with the hero's name in it. */
  readonly onPrint: (heroName: string) => void;
}) {
  const { story } = book;
  const copy = readerWords[book.language ?? 'en'];
  const wayBack = useWayBack(copy);
  const [changing, setChanging] = useState(!known);
  /** The grade picked that waits for a grown-up. */
  const [asked, setAsked] = useState<SchoolGrade>();
  const ready = hero.name.trim().length > 0;
  const kindWords = useKindWords({
    text: hero.name,
    onText: (name) => onHeroChange({ name }),
    place: 'name',
    listen: true,
  });

  // Autopilot or a grown-up may have moved the words past easier and harder: then none is picked.
  const wordsNow = wordStretches.find(
    (words) =>
      stretchAvailable(hero.grade, words) &&
      stretchedGrade(hero.grade, words) === wordGradeOf(hero),
  );

  const blurb = blurbFor(story.blurb, hero.name.trim(), copy.yourChild);
  // A friend in the book can have the child's name.
  useRecordings((book.language ?? 'en') === 'en' ? `${story.title}. ${story.blurb}` : '', true);

  function setGrade(grade: SchoolGrade) {
    setAsked(undefined);
    onHeroChange({ grade, words: stretchFor(grade, hero.words), ...levelStartsOver });
  }

  /** A child can't move up to the spooky books alone. */
  function pickGrade(grade: SchoolGrade) {
    if (readyForSpooky(grade) && !readyForSpooky(hero.grade)) setAsked(grade);
    else setGrade(grade);
  }

  /** Opens the book once the name is checked, if a kind name is left. */
  function whenNamed(open: (heroName: string) => void) {
    const checked = kindWords.finish();
    if (!checked.worried && checked.text.trim()) open(checked.text);
  }
  const title = (
    <PageTitle back={wayBack.href} onBack={onBack} backLabel={copy.back} dim={night}>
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
      <ReadToMe
        size="small"
        text={`${story.title}. ${blurb}`}
        language={book.language}
        label={copy.readItToMe}
      />
      <Text role="body" tone="secondary" style={styles.blurb}>
        {blurb}
      </Text>
      <HeartButton story={story.id} label={copy.keepInMyLibrary} night={night} />
    </Inline>
  );
  const reading = (
    <>
      <Choices
        label={copy.schoolGrade}
        options={schoolGrades.map((grade) => ({ value: grade, text: copy.grades[grade] }))}
        value={hero.grade}
        onChange={pickGrade}
      />
      {asked ? (
        <GrownUpGate
          onPass={() => setGrade(asked)}
          about={copy.spookyGrade}
          language={book.language ?? 'en'}
        />
      ) : null}
      <Choices
        label={copy.words}
        options={wordStretches.map((words) => ({
          value: words,
          text: copy.stretches[words],
          disabled: !stretchAvailable(hero.grade, words),
        }))}
        value={wordsNow}
        onChange={(words) => onHeroChange({ words, ...levelStartsOver })}
      />
    </>
  );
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
          {onBack ? (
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
            {about}
            {buttons}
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
        {about}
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
            {reading}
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
      </Stack>
    </Page>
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
        <Inline gap="3" align="center" justify="center" wrap="nowrap">
          <ReadToMe
            size="small"
            text={`${copy.journey(name)} ${copy.keepGoing}. ${copy.saveMyPlace}.`}
            language={book.language}
            label={copy.readItToMe}
          />
          <Heading level="2" size="sm" style={[styles.ask, styles.shrink]}>
            {copy.journey(name)}
          </Heading>
        </Inline>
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
  first,
  children,
}: {
  readonly book: Book;
  readonly icon: string;
  readonly title: string;
  readonly note: string;
  /** Read the book again from its cover; leave out where that makes no sense. */
  readonly onAgain: (() => void) | undefined;
  /** What a tired child should see without scrolling, right under the title. */
  readonly first?: ReactNode;
  /** What the ending gives or asks, such as Day mode's sticker, above the buttons. */
  readonly children?: ReactNode;
}) {
  const copy = readerWords[book.language ?? 'en'];
  const wayBack = useWayBack(copy);
  return (
    <Card padding="5" radius="lg" style={styles.moment}>
      <Stack gap="5" align="center">
        <Text role="headingXl" accessible={false}>
          {icon}
        </Text>
        <BookHero hero={book.hero} show="whole" size={240} />
        <Inline gap="3" align="center" justify="center" wrap="nowrap">
          <ReadToMe
            size="small"
            text={`${title} ${note}`}
            language={book.language}
            label={copy.readItToMe}
          />
          <GlowHeading level="2" size="lg" style={[styles.center, styles.shrink]}>
            {title}
          </GlowHeading>
        </Inline>
        {first}
        <Text role="bodySm" tone="secondary" style={styles.center}>
          {note}
        </Text>
        {children}
        <Inline gap="3" wrap="wrap" justify="center">
          {onAgain ? (
            <Button tone="accent" variant="soft" size="lg" onPress={onAgain}>
              {copy.readAgain}
            </Button>
          ) : null}
          <Link href={wayBack.href} dismissTo asChild>
            <Button tone="accent" size="lg">
              {wayBack.button}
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
