import { Endpoint } from '@data-client/endpoint';

import type { Language } from '@/language/language';
import { choiceArt } from '@/stories/choiceArt';
import { coverArt } from '@/stories/coverArt';
import { library } from '@/stories/library';
import type { StarterStory } from '@/stories/starter/types';
import { inLanguage, translationOf } from '@/stories/translations';

import { paintedPages } from './paintedPages';

/** A picture to show: a drawing in the app's own files (a number), or a painted page's address. */
export type Picture = number | string;

/** A starter story with a picture for every page, ready to read in the app. */
export interface Book {
  readonly story: StarterStory;
  /** One picture per page, in page order; the first is the cover. */
  readonly pictures: readonly Picture[];
  /** A picture of each answer at its choice moments, one list per moment; none for a made story. */
  readonly answers?: readonly (readonly Picture[])[] | undefined;
  /** The language the story's words are in, which the reader around them speaks too; English when left out. */
  readonly language?: Language;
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
    readonly language: Language,
    options: ErrorOptions,
  ) {
    super(`Couldn't load the book ${book}`, options);
  }
}

/**
 * Loads a book's words when it is opened, so the shelf downloads none of them, in `language` when
 * the book is translated into it and in English otherwise. A story read before its pages are
 * painted shows its drawn cover on every page, which drifts and twinkles like a painting. `null`
 * for an unknown id.
 */
export async function loadBook(id: string, language: Language = 'en'): Promise<Book | null> {
  const entry = libraryById.get(id);
  if (!entry) return null;
  const [english, words, answers] = await Promise.all([
    entry.load(),
    translationOf(id, language)?.(),
    // The answer pictures are extra: without them the cards show each answer's emoji.
    choiceArt[id]?.().catch(() => undefined),
  ]).then(
    ([file, translated, drawings]) =>
      [file.default, translated?.default, drawings?.default] as const,
    (cause: unknown) => {
      throw new BookLoadError(id, language, { cause });
    },
  );
  const story = words ? inLanguage(english, words) : english;
  const spoken: Language = words ? language : 'en';
  const painted = paintedPages.get(id);
  if (painted) return { story, pictures: painted, answers, language: spoken };
  const cover = drawnCover(id);
  return { story, pictures: story.scenes.map(() => cover), answers, language: spoken };
}

/** One book, ready to read in a language; a book's words never change while the app runs. */
export const getBook = new Endpoint(
  ({ book, language }: { book: string; language: Language }) => loadBook(book, language),
  { name: 'getBook', dataExpiryLength: Infinity },
);
