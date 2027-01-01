import { Endpoint, Entity } from '@data-client/endpoint';

import type { Feel } from '@/reading/vocab';
import { echoWaits, type EchoWait } from '@/reading/echo';
import { gradeForVersion, stretchAvailable } from '@/stories/starter/reading';
import {
  ageGroups,
  readingLevels,
  type AgeGroup,
  type ReadingLevel,
} from '@/stories/starter/types';
import { removeBlocked } from '@/safety/blockedWords';
import { loadSaved, save } from '@/storage/device';
import { bookLengths, type BookLength } from '@/storyMaker/types';
import type { Mood } from '@/stories/catalog';
import { schoolGrades, wordStretches, type SchoolGrade, type WordStretch } from '@/words/grades';

import { grow } from './autopilot';
import { pagesBeforeRest } from './steps';

const defaultGrade: SchoolGrade = 'K';

/** The longest name a child can type. */
export const nameMaxLength = 24;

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

/** How long a made book is: what the family picked, or short for the youngest until they do. */
export function bookLengthOf({
  bookLength,
  grade,
}: Pick<ReaderSettings, 'bookLength' | 'grade'>): BookLength {
  return bookLength ?? (schoolGrades.indexOf(grade) >= mediumFrom ? 'medium' : 'short');
}

const mediumFrom = schoolGrades.indexOf('1');

/** Books open to two pages from 3rd grade on. */
const openFrom = schoolGrades.indexOf('3');

/**
 * How long every page stays before the next one can open, by day and at bedtime,
 * so a child can't flip through a book.
 */
const pageWaitLength = 5000;

/** How long a page waits, in milliseconds, with the wait on or off. */
export const pageWaitMs = (on: boolean): number => (on ? pageWaitLength : 0);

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
  /** A page waits a few seconds before the next one opens, by day and at bedtime. */
  readonly pageWait: boolean = true;
  /** Learning with a book: how long the child has to say each bit back. */
  readonly echoWait: EchoWait = 'normal';
  /** Whether the child was told how repeating goes, which happens once. */
  readonly echoExplained: boolean = false;
  /** How long the books this family makes are, once they pick; until then it goes by the grade. */
  readonly bookLength: BookLength | null = null;

  static override key = 'ReaderSettings';

  /** Every save holds all the settings, so one a grown-up cleared goes away instead of coming back. */
  static override merge(_before: unknown, now: unknown) {
    return now;
  }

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
      ...(typeof input.pageWait === 'boolean' && { pageWait: input.pageWait }),
      ...(echoWaits.includes(input.echoWait!) && { echoWait: input.echoWait }),
      ...(typeof input.echoExplained === 'boolean' && { echoExplained: input.echoExplained }),
      ...(bookLengths.includes(input.bookLength!) && { bookLength: input.bookLength }),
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
  | 'pageWait'
  | 'echoWait'
  | 'echoExplained'
  | 'bookLength'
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
 * Where a child stopped in a book, and what was picked at each choice so far.
 * `page` counts from 0, and 0 means the book starts from the cover.
 */
export class Bookmark extends Entity {
  /** The book's id. */
  readonly id: string = '';
  readonly page: number = 0;
  /** The answer picked at each choice moment, by its index; -1 for not yet. */
  readonly picks: readonly number[] = [];

  static override key = 'Bookmark';

  /** Drops a saved place this version of the app can't read, so the book starts from its cover. */
  static override process(input: Partial<Bookmark> & LegacyBookmark): Partial<Bookmark> {
    // Older versions saved a step, and only ever at the rest moment.
    const page = input.page ?? (Number(input.step) > 0 ? pagesBeforeRest : 0);
    const picks = input.picks;
    const valid =
      Number.isInteger(page) &&
      page >= 0 &&
      Array.isArray(picks) &&
      picks.every((p) => p === null || Number.isInteger(p));
    return valid
      ? { id: input.id, page, picks: picks.map((p) => p ?? -1) }
      : { id: input.id, page: 0, picks: [] };
  }
}

interface LegacyBookmark {
  readonly step?: unknown;
}

export type BookmarkValues = Pick<Bookmark, 'id' | 'page' | 'picks'>;

export const bookmarkName = (book: string) => `bookmark:${book}`;

const savedBookmark = (book: string) => ({
  picks: [],
  ...loadSaved<BookmarkValues>(bookmarkName(book)),
  id: book,
});

export const getBookmark = new Endpoint(async ({ book }: { book: string }) => savedBookmark(book), {
  schema: Bookmark,
  name: 'getBookmark',
});

/** A book the child is partway through. */
export interface OpenBook {
  /** The book's id. */
  readonly book: string;
  /** The page to go on from, as in its bookmark. */
  readonly page: number;
  /** A book read before, or one a family without an account is trying: it never keeps other books shut. */
  readonly optional: boolean;
  /** The shelf it was read from, as some books are on both. */
  readonly mood?: Mood;
}

/** The books a child is partway through, the last one read first. */
export class OpenBooks extends Entity {
  readonly id = 'open';
  readonly books: readonly OpenBook[] = [];

  static override key = 'OpenBooks';

  static override process(input: Partial<OpenBooks>): Partial<OpenBooks> {
    const books = Array.isArray(input.books)
      ? (input.books as readonly (Partial<OpenBook> | null)[])
      : [];
    return {
      id: 'open',
      books: books.flatMap((saved) => {
        const { book, page, optional, mood } = saved ?? {};
        return typeof book === 'string' && Number.isInteger(page) && page! > 0
          ? [{ book, page: page!, optional: optional === true, mood }]
          : [];
      }),
    };
  }
}

const openBooksName = 'open-books';
const savedOpenBooks = () =>
  OpenBooks.process({ books: loadSaved<readonly OpenBook[]>(openBooksName) }).books!;

function saveOpenBooks(books: readonly OpenBook[]) {
  save(openBooksName, books);
  return { id: 'open', books };
}

export const getOpenBooks = new Endpoint(async () => ({ id: 'open', books: savedOpenBooks() }), {
  schema: OpenBooks,
  name: 'getOpenBooks',
});

/** Saves the place in a book, which makes it an open one; back at page 0 it is open no more. */
export const savePlace = new Endpoint(
  async ({ optional, mood, ...bookmark }: BookmarkValues & Pick<OpenBook, 'optional' | 'mood'>) => {
    save(bookmarkName(bookmark.id), bookmark);
    const others = savedOpenBooks().filter(({ book }) => book !== bookmark.id);
    const { id: book, page } = bookmark;
    return {
      bookmark,
      open: saveOpenBooks(page > 0 ? [{ book, page, optional, mood }, ...others] : others),
    };
  },
  { schema: { bookmark: Bookmark, open: OpenBooks }, name: 'savePlace', sideEffect: true },
);

/** A grown-up lets the child leave a book unfinished. The place in it is kept. */
export const letGoOfOpenBook = new Endpoint(
  async ({ book }: Pick<OpenBook, 'book'>) =>
    saveOpenBooks(savedOpenBooks().filter((open) => open.book !== book)),
  { schema: OpenBooks, name: 'letGoOfOpenBook', sideEffect: true },
);
