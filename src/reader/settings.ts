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

/** Who the hero is, how the words read, and the grown-up's reading help: set once, used by every book. */
export class ReaderSettings extends Entity {
  readonly id = 'reader';
  /** The child's name, which the story uses wherever it says `{name}`. */
  readonly name: string = '';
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
export type ChildSettings = Pick<ReaderSettings, 'name' | 'grade' | 'words'>;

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
  static override process(input: Partial<Bookmark> & StepSavedBefore): Partial<Bookmark> {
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

interface StepSavedBefore {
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

/** The one book a child is partway through, which waits to be finished; `book` is '' for none. */
export class OpenBook extends Entity {
  readonly id = 'open';
  readonly book: string = '';
  /** A book read before, or one a family without an account is trying: it never keeps other books shut. */
  readonly optional: boolean = false;

  static override key = 'OpenBook';

  static override process(input: Partial<OpenBook>): Partial<OpenBook> {
    return {
      id: 'open',
      book: typeof input.book === 'string' ? input.book : '',
      optional: input.optional === true,
    };
  }
}

const openBookName = 'open-book';
type OpenBookValues = Pick<OpenBook, 'book' | 'optional'>;
const noBook: OpenBookValues = { book: '', optional: false };
const savedOpenBook = () => ({ ...noBook, ...loadSaved<OpenBookValues>(openBookName) });

export const getOpenBook = new Endpoint(async () => ({ id: 'open', ...savedOpenBook() }), {
  schema: OpenBook,
  name: 'getOpenBook',
});

/**
 * Saves the place in a book, which makes it the open one; back at page 0 it is
 * open no more. An optional book never takes the place of a book that waits.
 */
export const savePlace = new Endpoint(
  async ({ optional, ...bookmark }: BookmarkValues & Pick<OpenBook, 'optional'>) => {
    save(bookmarkName(bookmark.id), bookmark);
    const before = savedOpenBook();
    const waits = before.book !== '' && before.book !== bookmark.id;
    let open = before;
    if (bookmark.page > 0) {
      if (!(optional && waits)) open = { book: bookmark.id, optional };
    } else if (!waits) open = noBook;
    save(openBookName, open);
    return { bookmark, open: { id: 'open', ...open } };
  },
  { schema: { bookmark: Bookmark, open: OpenBook }, name: 'savePlace', sideEffect: true },
);

/** A grown-up lets the child open another book. The place in the one left is kept. */
export const letGoOfOpenBook = new Endpoint(
  async () => {
    save(openBookName, noBook);
    return { id: 'open', ...noBook };
  },
  { schema: OpenBook, name: 'letGoOfOpenBook', sideEffect: true },
);
