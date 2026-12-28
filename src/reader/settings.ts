import { Endpoint, Entity } from '@data-client/endpoint';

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

import { pagesBeforeRest } from './steps';

const defaultGrade: SchoolGrade = 'K';

/** The longest name a child can type. */
export const nameMaxLength = 24;

/** How often a page waits for the child to read it aloud before the next one opens. */
export const readAloudOften = ['off', 'some', 'every'] as const;
export type ReadAloudOften = (typeof readAloudOften)[number];

/** Whether a page (counted from 0) waits to be read aloud: "Sometimes" is every third page. */
export function pageWaits(often: ReadAloudOften, page: number): boolean {
  return often === 'every' || (often === 'some' && page % 3 === 1);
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
  /** A tap on a word says it, sounds it out and tells what it means. */
  readonly wordHelp: boolean = true;
  /** A soft dotted line under words that may be new. */
  readonly markNewWords: boolean = true;
  readonly readAloud: ReadAloudOften = 'off';
  readonly readAloudWhat: ReadAloudWhat = 'page';
  readonly passLevel: PassLevel = 'try';
  /** Read-aloud turns in bedtime books too; off keeps Night mode calm. */
  readonly readAloudAtBedtime: boolean = false;
  /** How many books were started since the reading help last changed; it stays once covers stop asking. */
  readonly sameHelp: number = 0;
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
      ...(typeof input.wordHelp === 'boolean' && { wordHelp: input.wordHelp }),
      ...(typeof input.markNewWords === 'boolean' && { markNewWords: input.markNewWords }),
      ...(readAloudOften.includes(input.readAloud!) && { readAloud: input.readAloud }),
      ...(readAloudWhat.includes(input.readAloudWhat!) && { readAloudWhat: input.readAloudWhat }),
      ...(passLevels.includes(input.passLevel!) && { passLevel: input.passLevel }),
      ...(typeof input.readAloudAtBedtime === 'boolean' && {
        readAloudAtBedtime: input.readAloudAtBedtime,
      }),
      ...(Number.isInteger(input.sameHelp) && { sameHelp: input.sameHelp }),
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
  | 'wordHelp'
  | 'markNewWords'
  | 'readAloud'
  | 'readAloudWhat'
  | 'passLevel'
  | 'readAloudAtBedtime'
  | 'echoSize'
  | 'echoWait'
  | 'echoAsked'
>;

/** After this many books in a row with the same reading help, covers stop asking about it. */
const sameHelpToSettle = 2;

/** Whether covers still show the reading help box; once settled, it changes only in Settings. */
export function asksReadingHelp({ sameHelp }: Pick<ReaderSettings, 'sameHelp'>): boolean {
  return sameHelp < sameHelpToSettle;
}

/** The choices in the reading help box. */
export type ReadingHelpValues = Omit<ReaderSettingsValues, keyof ChildSettings>;

/** With the count that only `saveReadingHelp` and `countBookStarted` write. */
type SavedSettings = ReaderSettingsValues & Pick<ReaderSettings, 'sameHelp'>;

/** The child's part of the settings, which setup asks for. */
export type ChildSettings = Pick<ReaderSettings, 'name' | 'nameSound' | 'grade' | 'words'>;

const settingsName = 'reader-settings';

export const getReaderSettings = new Endpoint(
  async () => ({ id: 'reader' as const, ...loadSaved<SavedSettings>(settingsName) }),
  { schema: ReaderSettings, name: 'getReaderSettings' },
);

/** Saves the changes to what is saved now, and keeps the rest. */
function changeSaved(change: (sameHelp: number) => Partial<SavedSettings>) {
  const saved = loadSaved<Partial<SavedSettings>>(settingsName);
  const values = { ...saved, ...change(saved?.sameHelp ?? 0) };
  save(settingsName, values);
  return { id: 'reader', ...values };
}

/** Saves the settings given and keeps the rest, so setup and each page change only their own. */
export const saveReaderSettings = new Endpoint(
  async (changes: Partial<ReaderSettingsValues>) => changeSaved(() => changes),
  { schema: ReaderSettings, name: 'saveReaderSettings', sideEffect: true },
);

/** Saves changes to the reading help. Until it has settled, the count of books starts over. */
export const saveReadingHelp = new Endpoint(
  async (changes: Partial<ReadingHelpValues>) =>
    changeSaved((sameHelp) =>
      asksReadingHelp({ sameHelp }) ? { ...changes, sameHelp: 0 } : changes,
    ),
  { schema: ReaderSettings, name: 'saveReadingHelp', sideEffect: true },
);

/** Counts a book started from a cover that showed the reading help box. */
export const countBookStarted = new Endpoint(
  async () => changeSaved((sameHelp) => ({ sameHelp: sameHelp + 1 })),
  { schema: ReaderSettings, name: 'countBookStarted', sideEffect: true },
);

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
}

/** The books a child is partway through, the last one read first. */
export class OpenBooks extends Entity {
  readonly id = 'open';
  readonly books: readonly OpenBook[] = [];

  static override key = 'OpenBooks';

  static override process(input: Partial<OpenBooks>): Partial<OpenBooks> {
    const books = Array.isArray(input.books) ? (input.books as readonly Partial<OpenBook>[]) : [];
    return {
      id: 'open',
      books: books.flatMap(({ book, page, optional }) =>
        typeof book === 'string' && Number.isInteger(page) && page! > 0
          ? [{ book, page: page!, optional: optional === true }]
          : [],
      ),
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
  async ({ optional, ...bookmark }: BookmarkValues & Pick<OpenBook, 'optional'>) => {
    save(bookmarkName(bookmark.id), bookmark);
    const others = savedOpenBooks().filter(({ book }) => book !== bookmark.id);
    const { id: book, page } = bookmark;
    return {
      bookmark,
      open: saveOpenBooks(page > 0 ? [{ book, page, optional }, ...others] : others),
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
