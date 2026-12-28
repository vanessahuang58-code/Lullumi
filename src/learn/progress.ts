import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import type { LevelId } from './levels';

/** How a level of a book is named in what is saved. */
const levelKey = (book: string, level: LevelId) => `${book}:${level}`;

/** How far the child got learning with books: levels finished, and pages stopped at. */
export class Learning extends Entity {
  readonly id = 'learning';
  readonly done: readonly string[] = [];
  /** The page to go on from, counted from 0, in each level left halfway. */
  readonly places: Readonly<Record<string, number>> = {};
  /** Books whose quiz prize was won: each book gives one. */
  readonly prizes: readonly string[] = [];

  static override key = 'Learning';

  /** Keeps only values this version of the app understands. */
  static override process(input: Partial<Learning>): Partial<Learning> {
    const texts = (list: readonly string[] | undefined) =>
      Array.isArray(list) ? list.filter((item) => typeof item === 'string') : [];
    return {
      id: 'learning',
      done: texts(input.done),
      prizes: texts(input.prizes),
      places: Object.fromEntries(
        Object.entries(input.places ?? {}).filter(([, page]) => Number.isInteger(page) && page > 0),
      ),
    };
  }

  isDone(book: string, level: LevelId): boolean {
    return this.done.includes(levelKey(book, level));
  }

  /** The page a level goes on from; 0 starts it. */
  placeIn(book: string, level: LevelId): number {
    return this.places[levelKey(book, level)] ?? 0;
  }
}

type LearningValues = Pick<Learning, 'done' | 'places' | 'prizes'>;

const savedName = 'learning';

function saved(): LearningValues {
  const { done, places, prizes } = Learning.process({
    ...loadSaved<Partial<LearningValues>>(savedName),
  });
  return { done: done!, places: places!, prizes: prizes! };
}

function keep(values: LearningValues) {
  save(savedName, values);
  return { id: 'learning' as const, ...values };
}

const add = <T>(list: readonly T[], item: T) => (list.includes(item) ? list : [...list, item]);

export const getLearning = new Endpoint(async () => ({ id: 'learning' as const, ...saved() }), {
  schema: Learning,
  name: 'getLearning',
});

/** Remembers the page a level is on, so the child can go on from it another day. */
export const savePlace = new Endpoint(
  async ({ book, level, page }: { book: string; level: LevelId; page: number }) => {
    const now = saved();
    return keep({ ...now, places: { ...now.places, [levelKey(book, level)]: page } });
  },
  { schema: Learning, name: 'savePlace', sideEffect: true },
);

/** A level is finished: it starts from the first page next time. */
export const finishLevel = new Endpoint(
  async ({ book, level }: { book: string; level: LevelId }) => {
    const now = saved();
    return keep({
      ...now,
      done: add(now.done, levelKey(book, level)),
      places: { ...now.places, [levelKey(book, level)]: 0 },
    });
  },
  { schema: Learning, name: 'finishLevel', sideEffect: true },
);

/** The child took this book's quiz prize. */
export const winPrize = new Endpoint(
  async ({ book }: { book: string }) => {
    const now = saved();
    return keep({ ...now, prizes: add(now.prizes, book) });
  },
  { schema: Learning, name: 'winPrize', sideEffect: true },
);
