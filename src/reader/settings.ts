import { Endpoint, Entity } from '@data-client/endpoint';

import { ageGroups, readingLevels } from '@/stories/starter/reading';
import type { AgeGroup, ReadingLevel } from '@/stories/starter/types';
import { loadSaved, save } from '@/storage/device';

/** The longest name a child can type. */
export const nameMaxLength = 24;

/** Who the hero is and how the words read: set once, used by every book. */
export class ReaderSettings extends Entity {
  readonly id = 'reader';
  /** The child's name, which the story uses wherever it says `{name}`. */
  readonly name: string = '';
  readonly age: AgeGroup = '4-5';
  readonly level: ReadingLevel = 'simple';
  /** Whether the child's own companion comes along in books that have a spot for it. */
  readonly pet: boolean = true;

  static override key = 'ReaderSettings';

  /** Drops saved values this version of the app doesn't know. */
  static override process(input: Partial<ReaderSettings>): Partial<ReaderSettings> {
    return {
      id: 'reader',
      name: typeof input.name === 'string' ? input.name : '',
      ...(ageGroups.includes(input.age as AgeGroup) && { age: input.age }),
      ...(Object.hasOwn(readingLevels, input.level ?? '') && { level: input.level }),
      ...(typeof input.pet === 'boolean' && { pet: input.pet }),
    };
  }
}

export type ReaderSettingsValues = Pick<ReaderSettings, 'name' | 'age' | 'level' | 'pet'>;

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

const bookmarkName = (book: string) => `bookmark:${book}`;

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
