import { Endpoint, Entity } from '@data-client/endpoint';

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

const defaultGrade: SchoolGrade = 'K';

/** The longest name a child can type. */
export const nameMaxLength = 24;

/** Who the hero is and how the words read: set once, used by every book. */
export class ReaderSettings extends Entity {
  readonly id = 'reader';
  /** The child's name, which the story uses wherever it says `{name}`. */
  readonly name: string = '';
  /** The child's school grade, which picks how hard a book's words are. */
  readonly grade: SchoolGrade = defaultGrade;
  /** Easier or harder words than the child's grade, or just right. */
  readonly words: WordStretch = 'right';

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

export type ReaderSettingsValues = Pick<ReaderSettings, 'name' | 'grade' | 'words'>;

const settingsName = 'reader-settings';

export const getReaderSettings = new Endpoint(
  async () => ({ id: 'reader', ...loadSaved<ReaderSettingsValues>(settingsName) }),
  { schema: ReaderSettings, name: 'getReaderSettings' },
);

export const saveReaderSettings = new Endpoint(
  async (values: ReaderSettingsValues) => {
    save(settingsName, values);
    return { id: 'reader', ...values };
  },
  { schema: ReaderSettings, name: 'saveReaderSettings', sideEffect: true },
);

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
