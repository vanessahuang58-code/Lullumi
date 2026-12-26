import { Endpoint } from '@data-client/endpoint';

import { coverArt } from '@/stories/coverArt';
import { library } from '@/stories/library';
import type { StarterStory } from '@/stories/starter/types';

import { paintedPages } from './paintedPages';
import { starringPages, starringViews, type StarringViews } from './starring';

/** A picture to show: a drawing in the app's own files (a number), or a painted page's address. */
export type Picture = number | string;

/** A starter story with a picture for every page, ready to read in the app. */
export interface Book {
  readonly story: StarterStory;
  /** One picture per page, in page order; the first is the cover. */
  readonly pictures: readonly Picture[];
  /**
   * How the child's character shows around the pages: as painted in the builder
   * in a story the child made, or drawn the book's way in a book that stars
   * them. A book in any other style leaves the character out.
   */
  readonly hero?: 'painted' | StarringViews | undefined;
}

/** A round clock face painted in a (square) picture, as fractions of its side. */
export interface ClockFace {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
}

/** A page of The Night the Stars Fell Down, by page number. */
const starsPage = (page: number) => paintedPages.get('night-the-stars-fell-down')![page - 1]!;

/** Clock faces that gently tick, keyed by the picture they sit in. */
export const clockFaces: ReadonlyMap<Picture, ClockFace> = new Map([
  [starsPage(1), { x: 0.512, y: 0.45, radius: 0.17 }],
  [starsPage(4), { x: 0.41, y: 0.5, radius: 0.16 }],
  [starsPage(10), { x: 0.7, y: 0.39, radius: 0.085 }],
]);

/** A story's drawn cover (from `scripts/covers/`), for a book whose pages aren't painted. */
export function drawnCover(id: string): number {
  const cover = coverArt[id];
  if (cover === undefined) {
    throw new Error(
      `No drawn cover for ${id}: add it to scripts/covers/specs.mjs and run scripts/covers/render.mjs`,
    );
  }
  return cover;
}

const libraryById = new Map(library.map((entry) => [entry.id, entry]));

/** A book's words didn't download, most often because the connection dropped. */
export class BookLoadError extends Error {
  constructor(
    readonly book: string,
    options: ErrorOptions,
  ) {
    super(`Couldn't load the book ${book}`, options);
  }
}

/**
 * Loads a book's words when it is opened, so the shelf downloads none of them.
 * A story read before its pages are painted shows its drawn cover on every
 * page, which drifts and twinkles like a painting. `null` for an unknown id.
 */
export async function loadBook(id: string): Promise<Book | null> {
  const entry = libraryById.get(id);
  if (!entry) return null;
  const story = await entry.load().then(
    (file) => file.default,
    (cause: unknown) => {
      throw new BookLoadError(id, { cause });
    },
  );
  const starring = starringPages(id);
  if (starring) return { story, pictures: starring, hero: starringViews(id) };
  const painted = paintedPages.get(id);
  if (painted) return { story, pictures: painted };
  const cover = drawnCover(id);
  return { story, pictures: story.scenes.map(() => cover) };
}

/** One book, ready to read; a book's words never change while the app runs. */
export const getBook = new Endpoint(({ book }: { book: string }) => loadBook(book), {
  name: 'getBook',
  dataExpiryLength: Infinity,
});
