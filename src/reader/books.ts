import { Endpoint } from '@data-client/endpoint';

import cloud01 from '@/assets/books/collected-clouds/page-01.webp';
import cloud02 from '@/assets/books/collected-clouds/page-02.webp';
import cloud03 from '@/assets/books/collected-clouds/page-03.webp';
import cloud04 from '@/assets/books/collected-clouds/page-04.webp';
import cloud05 from '@/assets/books/collected-clouds/page-05.webp';
import cloud06 from '@/assets/books/collected-clouds/page-06.webp';
import cloud07 from '@/assets/books/collected-clouds/page-07.webp';
import cloud08 from '@/assets/books/collected-clouds/page-08.webp';
import stars01 from '@/assets/books/night-the-stars-fell-down/page-01.webp';
import stars02 from '@/assets/books/night-the-stars-fell-down/page-02.webp';
import stars03 from '@/assets/books/night-the-stars-fell-down/page-03.webp';
import stars04 from '@/assets/books/night-the-stars-fell-down/page-04.webp';
import stars05 from '@/assets/books/night-the-stars-fell-down/page-05.webp';
import stars06 from '@/assets/books/night-the-stars-fell-down/page-06.webp';
import stars07 from '@/assets/books/night-the-stars-fell-down/page-07.webp';
import stars08 from '@/assets/books/night-the-stars-fell-down/page-08.webp';
import stars09 from '@/assets/books/night-the-stars-fell-down/page-09.webp';
import stars10 from '@/assets/books/night-the-stars-fell-down/page-10.webp';
import { coverArt } from '@/stories/coverArt';
import { library } from '@/stories/library';
import collectedClouds from '@/stories/starter/collected-clouds';
import nightTheStarsFellDown from '@/stories/starter/night-the-stars-fell-down';
import type { StarterStory } from '@/stories/starter/types';

import { starringPages, starringViews, type StarringViews } from './starring';

/** A starter story with a picture for every page, ready to read in the app. */
export interface Book {
  readonly story: StarterStory;
  /** One picture per page, in page order; the first is the cover. */
  readonly pictures: readonly number[];
  /**
   * How the child's character shows around the pages: as painted in the builder
   * in a story the child made, or drawn the book's way in a book that stars
   * them. A book in any other style leaves the character out.
   */
  readonly hero?: 'painted' | StarringViews | undefined;
}

/**
 * The books with their own painted pages. Pictures are painted in Google Flow in
 * each book's own style, then shrunk to web size into `assets/books/<id>/`.
 */
export const books: readonly Book[] = [
  {
    story: nightTheStarsFellDown,
    pictures: [
      stars01,
      stars02,
      stars03,
      stars04,
      stars05,
      stars06,
      stars07,
      stars08,
      stars09,
      stars10,
    ],
  },
  {
    story: collectedClouds,
    pictures: [cloud01, cloud02, cloud03, cloud04, cloud05, cloud06, cloud07, cloud08],
  },
];

/** The painted books, by story id. */
export const paintedById: ReadonlyMap<string, Book> = new Map(
  books.map((book) => [book.story.id, book]),
);

/** A round clock face painted in a (square) picture, as fractions of its side. */
export interface ClockFace {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
}

/** Clock faces that gently tick, keyed by the picture they sit in. */
export const clockFaces: ReadonlyMap<number, ClockFace> = new Map([
  [stars01, { x: 0.512, y: 0.45, radius: 0.17 }],
  [stars04, { x: 0.41, y: 0.5, radius: 0.16 }],
  [stars10, { x: 0.7, y: 0.39, radius: 0.085 }],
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
  const painted = paintedById.get(id);
  if (painted) return painted;
  const entry = libraryById.get(id);
  if (!entry) return null;
  const story = await entry.load().then(
    (file) => file.default,
    (cause: unknown) => {
      throw new BookLoadError(id, { cause });
    },
  );
  const cover = drawnCover(id);
  return {
    story,
    pictures: starringPages(id) ?? story.scenes.map(() => cover),
    hero: starringViews(id),
  };
}

/** One book, ready to read; a book's words never change while the app runs. */
export const getBook = new Endpoint(({ book }: { book: string }) => loadBook(book), {
  name: 'getBook',
  dataExpiryLength: Infinity,
});
