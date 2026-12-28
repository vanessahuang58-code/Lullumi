import { Endpoint, Entity } from '@data-client/endpoint';

import type { Feel } from '@/reading/vocab';
import { echoSizes, echoWaits, type EchoSize, type EchoWait } from '@/reading/echo';
import { passLevels, type PassLevel } from '@/reading/match';
import { gradeForVersion, stretchAvailable } from '@/stories/starter/reading';
import {
  ageGroups,
  readingLevels,
  type AgeGroup,
  type ReadingLevel,
} from '@/stories/starter/types';
import { removeBlocked } from '@/safety/blockedWords';
import { loadSaved, save } from '@/storage/device';
import { schoolGrades, wordStretches, type SchoolGrade, type WordStretch } from '@/words/grades';

import { grow } from './autopilot';

const defaultGrade: SchoolGrade = 'K';

/** The longest name a child can type. */
export const nameMaxLength = 24;

/** How often a page waits for the child to read it aloud before the next one opens. */
export const readAloudOften = ['off', 'some', 'every'] as const;
export type ReadAloudOften = (typeof readAloudOften)[number];

/**
 * Whether a page turn (counted from 0) waits for reading aloud: "Sometimes" is
 * every third one, whether it shows one page or two.
 */
export function pageWaits(often: ReadAloudOften, turn: number): boolean {
  return often === 'every' || (often === 'some' && turn % 3 === 1);
}

/**
 * How a grown-up wants books to look: one page at a time, two side by side with
 * both pictures, or the words of two pages with one picture.
 */
export const bookLooks = ['picture', 'open', 'chapter'] as const;
export type BookLook = (typeof bookLooks)[number];

/** The look a grown-up picked, or the one that fits the child's grade until they do. */
export function bookLookOf({
  bookLook,
  grade,
}: Pick<ReaderSettings, 'bookLook' | 'grade'>): BookLook {
  return bookLook ?? (schoolGrades.indexOf(grade) >= openFrom ? 'open' : 'picture');
}

/** Books open to two pages from 3rd grade on. */
const openFrom = schoolGrades.indexOf('3');

/**
 * How long a bedtime page rests once the narrator has read it, before the next
 * one opens: a short page rests a little, a long one a little more, so a child
 * can't flip through but isn't kept waiting either.
 */
export const pageRests = ['short', 'normal', 'off'] as const;
export type PageRest = (typeof pageRests)[number];

/** Per word, and the shortest and longest rest, for each choice. */
const restMs: Readonly<Record<PageRest, readonly [perWord: number, least: number, most: number]>> =
  {
    short: [20, 500, 1500],
    normal: [40, 1000, 3000],
    off: [0, 0, 0],
  };

/** How long a page with this many words rests after the narrator, in milliseconds. */
export function pageRestMs(rest: PageRest, words: number): number {
  const [perWord, least, most] = restMs[rest];
  return Math.min(most, Math.max(least, words * perWord));
}

/** What the child reads aloud at a read-aloud turn: the page's trickiest word, or the whole page. */
export const readAloudWhat = ['word', 'page'] as const;
export type ReadAloudWhat = (typeof readAloudWhat)[number];

/** How a grown-up wants a name said: like the recorded name `sound`. It counts only for that name. */
export interface NameSound {
  readonly name: string;
  readonly sound: string;
}

const isNameSound = (value: unknown): value is NameSound =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as NameSound).name === 'string' &&
  typeof (value as NameSound).sound === 'string' &&
  /^[a-z]+$/.test((value as NameSound).sound);

/** The recorded name to say for the child's, if a grown-up picked one for the name as it is now. */
export function nameSoundOf({
  name,
  nameSound,
}: Pick<ReaderSettings, 'name' | 'nameSound'>): string | undefined {
  return nameSound?.name === name.trim() ? nameSound.sound : undefined;
}

/** Who the hero is, how the words read, and the grown-up's reading help: set once, used by every book. */
export class ReaderSettings extends Entity {
  readonly id = 'reader';
  /** The child's name, which the story uses wherever it says `{name}`. */
  readonly name: string = '';
  /** The recorded name that sounds like the child's, where a grown-up picked how to say it. */
  readonly nameSound: NameSound | null = null;
  /** The child's school grade, which picks how hard a book's words are. */
  readonly grade: SchoolGrade = defaultGrade;
  /** Easier or harder words than the child's grade, or just right. */
  readonly words: WordStretch = 'right';
  /** The grade whose words books use, once a grown-up or Autopilot picks one; until then `grade` and `words` say. */
  readonly wordLevel: SchoolGrade | null = null;
  /** Autopilot: how books felt to the child slowly moves `wordLevel`. */
  readonly autopilot: boolean = true;
  /** Books in a row that felt easy (above 0) or tricky (below 0) at this word level. */
  readonly feltInARow: number = 0;
  /** How books look, once a grown-up picks; until then it goes by the grade. */
  readonly bookLook: BookLook | null = null;
  readonly readAloud: ReadAloudOften = 'off';
  readonly readAloudWhat: ReadAloudWhat = 'page';
  readonly passLevel: PassLevel = 'try';
  /** Read-aloud turns in bedtime books too; off keeps Night mode calm. */
  readonly readAloudAtBedtime: boolean = false;
  /** How long a bedtime page rests after the narrator before the next one opens. */
  readonly pageRest: PageRest = 'normal';
  /** "Repeat after me": how much is read at a time, and how long the child has to say it. */
  readonly echoSize: EchoSize = 'few';
  readonly echoWait: EchoWait = 'normal';
  /** Whether those two were asked already: they are asked once, then kept for every book. */
  readonly echoAsked: boolean = false;

  static override key = 'ReaderSettings';

  /**
   * Drops saved values this version of the app doesn't know, and an easier or
   * harder setting the grade has no version for.
   */
  static override process(input: Partial<ReaderSettings> & SavedBefore): Partial<ReaderSettings> {
    const grade = schoolGrades.includes(input.grade as SchoolGrade)
      ? input.grade
      : gradeSavedBefore(input);
    const words = input.words as WordStretch;
    const keepWords =
      wordStretches.includes(words) && stretchAvailable(grade ?? defaultGrade, words);
    return {
      id: 'reader',
      // A name saved before the name box kept blocked words out.
      name:
        typeof input.name === 'string' ? removeBlocked(input.name, { name: true }).text.trim() : '',
      ...(isNameSound(input.nameSound) && { nameSound: input.nameSound }),
      ...(grade && { grade }),
      ...(keepWords && { words }),
      ...(schoolGrades.includes(input.wordLevel!) && { wordLevel: input.wordLevel }),
      ...(typeof input.autopilot === 'boolean' && { autopilot: input.autopilot }),
      ...(Number.isInteger(input.feltInARow) && { feltInARow: input.feltInARow }),
      ...(bookLooks.includes(input.bookLook!) && { bookLook: input.bookLook }),
      ...(readAloudOften.includes(input.readAloud!) && { readAloud: input.readAloud }),
      ...(readAloudWhat.includes(input.readAloudWhat!) && { readAloudWhat: input.readAloudWhat }),
      ...(passLevels.includes(input.passLevel!) && { passLevel: input.passLevel }),
      ...(typeof input.readAloudAtBedtime === 'boolean' && {
        readAloudAtBedtime: input.readAloudAtBedtime,
      }),
      ...(pageRests.includes(input.pageRest!) && { pageRest: input.pageRest }),
      ...(echoSizes.includes(input.echoSize!) && { echoSize: input.echoSize }),
      ...(echoWaits.includes(input.echoWait!) && { echoWait: input.echoWait }),
      ...(typeof input.echoAsked === 'boolean' && { echoAsked: input.echoAsked }),
    };
  }
}

/** What an older version of the app saved instead of a grade: an age group and reading level. */
interface SavedBefore {
  readonly age?: unknown;
  readonly level?: unknown;
}

/** The grade that reads what an older version of the app saved, if it saved one we know. */
function gradeSavedBefore({ age, level }: SavedBefore): SchoolGrade | undefined {
  if (!ageGroups.includes(age as AgeGroup)) return undefined;
  const known = readingLevels.includes(level as ReadingLevel);
  return gradeForVersion({
    age: age as AgeGroup,
    level: known ? (level as ReadingLevel) : 'simple',
  });
}

export type ReaderSettingsValues = Pick<
  ReaderSettings,
  | 'name'
  | 'nameSound'
  | 'grade'
  | 'words'
  | 'wordLevel'
  | 'autopilot'
  | 'feltInARow'
  | 'bookLook'
  | 'readAloud'
  | 'readAloudWhat'
  | 'passLevel'
  | 'readAloudAtBedtime'
  | 'pageRest'
  | 'echoSize'
  | 'echoWait'
  | 'echoAsked'
>;

/** The choices in the reading help box. */
export type ReadingHelpValues = Omit<
  ReaderSettingsValues,
  keyof ChildSettings | 'bookLook' | 'wordLevel' | 'autopilot' | 'feltInARow'
>;

/** The child's part of the settings, which setup asks for. */
export type ChildSettings = Pick<ReaderSettings, 'name' | 'nameSound' | 'grade' | 'words'>;

const settingsName = 'reader-settings';

export const getReaderSettings = new Endpoint(
  async () => ({ id: 'reader' as const, ...loadSaved<ReaderSettingsValues>(settingsName) }),
  { schema: ReaderSettings, name: 'getReaderSettings' },
);

/**
 * Saves the settings given and keeps the rest, so setup and each page change
 * only their own. A new grade, or easier or harder words, starts the word
 * level over from there.
 */
export const saveReaderSettings = new Endpoint(
  async (changes: Partial<ReaderSettingsValues>) => {
    const before = loadSaved<Partial<ReaderSettingsValues>>(settingsName);
    const moved =
      (changes.grade !== undefined && changes.grade !== before?.grade) ||
      (changes.words !== undefined && changes.words !== (before?.words ?? 'right'));
    return saveValues({
      ...before,
      ...(moved && { wordLevel: null, feltInARow: 0 }),
      ...changes,
    });
  },
  { schema: ReaderSettings, name: 'saveReaderSettings', sideEffect: true },
);

/** Autopilot: the child said how a book felt, which slowly moves how hard the words are. */
export const growReader = new Endpoint(
  async (how: Feel) => {
    const saved = loadSaved<Partial<ReaderSettingsValues>>(settingsName);
    const reader = { ...new ReaderSettings(), ...ReaderSettings.process({ ...saved }) };
    return saveValues({ ...saved, ...(reader.autopilot && grow(reader, how)) });
  },
  { schema: ReaderSettings, name: 'growReader', sideEffect: true },
);

function saveValues(values: Partial<ReaderSettingsValues>) {
  save(settingsName, values);
  return { id: 'reader' as const, ...values };
}

/**
 * Where a child stopped in a book at a rest-or-continue moment, and what was
 * picked at each choice so far. `step` 0 means the book starts from the cover.
 */
export class Bookmark extends Entity {
  /** The book's id. */
  readonly id: string = '';
  readonly step: number = 0;
  /** The answer picked at each choice moment, by its index; -1 for not yet. */
  readonly picks: readonly number[] = [];

  static override key = 'Bookmark';

  /** Drops a saved place this version of the app can't read, so the book starts from its cover. */
  static override process(input: Partial<Bookmark>): Partial<Bookmark> {
    const step = input.step;
    const picks = input.picks;
    const valid =
      Number.isInteger(step) &&
      step! >= 0 &&
      Array.isArray(picks) &&
      picks.every((p) => p === null || Number.isInteger(p));
    return valid
      ? { id: input.id, step, picks: picks.map((p) => p ?? -1) }
      : { id: input.id, step: 0, picks: [] };
  }
}

export type BookmarkValues = Pick<Bookmark, 'id' | 'step' | 'picks'>;

export const bookmarkName = (book: string) => `bookmark:${book}`;

export const getBookmark = new Endpoint(
  async ({ book }: { book: string }) => ({
    step: 0,
    picks: [],
    ...loadSaved<BookmarkValues>(bookmarkName(book)),
    id: book,
  }),
  { schema: Bookmark, name: 'getBookmark' },
);

export const saveBookmark = new Endpoint(
  async (bookmark: BookmarkValues) => {
    save(bookmarkName(bookmark.id), bookmark);
    return bookmark;
  },
  { schema: Bookmark, name: 'saveBookmark', sideEffect: true },
);
