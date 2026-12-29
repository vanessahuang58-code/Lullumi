import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import { schoolGrades, type SchoolGrade } from '@/words/grades';

/** Spooky books open by themselves from this grade; younger children find them locked. */
const spookyFrom = '3' satisfies SchoolGrade;

/**
 * The library books that are truly scary, by id. A mystery that turns funny or
 * cozy is not one. A book can be listed before it is in the library.
 */
export const spookyBooks: ReadonlySet<string> = new Set([
  'thirteenth-stair',
  'bell-under-the-lake-1',
  'bell-under-the-lake-2',
  'hansel-gretel-and-the-forgetting-house',
]);

/** Whether a child in this grade finds the spooky books open. */
export function readyForSpooky(grade: SchoolGrade): boolean {
  return schoolGrades.indexOf(grade) >= schoolGrades.indexOf(spookyFrom);
}

/** The spooky books a grown-up opened early for a younger child. One child per device for now. */
export class SpookyBooks extends Entity {
  readonly id = 'spooky-books';
  /** Ids of the books. */
  readonly opened: readonly string[] = [];

  static override key = 'SpookyBooks';

  /** Drops saved values this version of the app can't read, which locks the books again. */
  static override process(input: Partial<SpookyBooks>): Partial<SpookyBooks> {
    const opened = Array.isArray(input.opened) ? input.opened : [];
    return { id: 'spooky-books', opened: opened.filter((id) => typeof id === 'string') };
  }
}

const spookyName = 'spooky-books';

function savedOpened(): readonly string[] {
  return SpookyBooks.process({ ...loadSaved<Pick<SpookyBooks, 'opened'>>(spookyName) }).opened!;
}

export const getSpookyBooks = new Endpoint(
  async () => ({ id: 'spooky-books', opened: savedOpened() }),
  { schema: SpookyBooks, name: 'getSpookyBooks' },
);

/** A grown-up opens one spooky book for good. */
export const openSpookyBook = new Endpoint(
  async ({ book }: { book: string }) => {
    const opened = [...new Set([...savedOpened(), book])];
    save(spookyName, { opened });
    return { id: 'spooky-books', opened };
  },
  { schema: SpookyBooks, name: 'openSpookyBook', sideEffect: true },
);

/** Whether a book is too spooky for this child, and no grown-up has opened it. */
export function isLocked(book: string, grade: SchoolGrade, opened: readonly string[]): boolean {
  return spookyBooks.has(book) && !readyForSpooky(grade) && !opened.includes(book);
}
