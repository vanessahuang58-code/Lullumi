import { Endpoint } from '@data-client/endpoint';

import type { Language } from '@/language/language';
import { heroBooks } from '@/heroes/books';
import { HeroArt } from '@/heroes/heroArt';
import { choiceArt } from '@/stories/choiceArt';
import { coverArt } from '@/stories/coverArt';
import { library } from '@/stories/library';
import { poems } from '@/stories/poems';
import type { PageTexts, StarterStory } from '@/stories/starter/types';
import { inLanguage, translationOf } from '@/stories/translations';
import { madePictures } from '@/storyMaker/madePictures';

import { movingBooks } from './moving';
import type { MovingPages } from './moving/types';
import { paintedPages } from './paintedPages';
import { starringPages, starringViews, type StarringViews } from './starring';

/** A picture to show: a drawing in the app's own files (a number), or a painted page's address. */
export type Picture = number | string;

/** A starter story with a picture for every page, ready to read in the app. */
export interface Book {
  readonly story: StarterStory;
  /** One picture per page, in page order; the first is the cover. */
  readonly pictures: readonly Picture[];
  /** The same pages told in rhyme, for a book that has a poem version. */
  readonly poem?: PageTexts | undefined;
  /** What moves by itself in its painted pages, if anything does. */
  readonly moving?: MovingPages;
  /**
   * How the child's character shows around the pages: as painted in the builder
   * in a story the child made, or drawn the book's way in a book that stars
   * them, as saved or as `cast` draws them. A book in any other style leaves
   * the character out.
   */
  readonly hero?: 'painted' | 'cast' | StarringViews | undefined;
  /** Draws a visitor's own child into every page, in the books that star them. */
  readonly cast?: HeroArt | undefined;
  /** A picture of each answer at its choice moments, one list per moment; none for a made story. */
  readonly answers?: readonly (readonly Picture[])[] | undefined;
  /** The language its words are in; English when the book isn't translated. */
  readonly language?: Language | undefined;
}

/** A round clock face painted in a (square) picture, as fractions of its side. */
export interface ClockFace {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
}

/** A painted book's page, by page number. */
const paintedPage = (id: string, page: number) => paintedPages.get(id)![page - 1]!;

/** A page of The Night the Stars Fell Down, by page number. */
const starsPage = (page: number) => paintedPage('night-the-stars-fell-down', page);

/** Pictures whose child stands low, so a wide slice of one is taken lower down. */
export const lowPictures: ReadonlySet<Picture> = new Set([
  starsPage(2),
  paintedPage('moon-who-lost-her-slippers', 2),
  paintedPage('library-of-lost-yawns', 6),
  paintedPage('hush-goes-the-wheat', 6),
  paintedPage('secret-tunnel-under-the-garden', 5),
  paintedPage('thank-you-echo', 3),
  paintedPage('thank-you-echo', 6),
  paintedPage('cloud-that-followed-lumi', 4),
  ...Object.values(madePictures),
]);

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

/** A book didn't download, most often because the connection dropped. */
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
 * Loads a book's words, and what moves in its pictures, when it is opened, so the
 * shelf downloads neither: in `language` when the book is translated into it and in
 * English otherwise. A story read before its pages are painted shows its drawn cover
 * on every page, which drifts and twinkles like a painting. `null` for an unknown id.
 */
export async function loadBook(id: string, language: Language = 'en'): Promise<Book | null> {
  const entry = libraryById.get(id);
  if (!entry) return null;
  const translation = translationOf(id, language);
  const [story, moving, answers, drawings, poem] = await Promise.all([
    Promise.all([entry.load(), translation?.()]).then(
      ([english, words]) => (words ? inLanguage(english.default, words.default) : english.default),
      (cause: unknown) => {
        throw new BookLoadError(id, language, { cause });
      },
    ),
    // Movement is a treat: a book whose words arrived still opens, with still pictures.
    movingBooks
      .get(id)?.()
      .then(
        (file) => file.default,
        () => undefined,
      ),
    // The answer pictures are extra: without them the cards show each answer's emoji.
    choiceArt[id]?.().then(
      (file) => file.default,
      () => undefined,
    ),
    heroBooks
      .get(id)?.()
      .then(
        (file) => file.default,
        // Without them the book still opens, as it was painted.
        () => undefined,
      ),
    // Poems are written in English. Without its poem a book is still told as a story.
    translation
      ? undefined
      : poems[id]?.().then(
          (file) => file.default,
          () => undefined,
        ),
  ]);
  const read = { story, answers, poem, language: translation ? language : 'en' } as const;
  // A book that stars the child keeps the pages made for them over any painted since.
  // The painted answers hold another child, so its cards show each answer's emoji instead.
  const starring = starringPages(id);
  if (starring) {
    return { ...read, answers: undefined, pictures: starring, hero: starringViews(id) };
  }
  const painted = paintedPages.get(id);
  if (painted && drawings) {
    const cast = new HeroArt(id, drawings);
    return { ...read, answers: undefined, pictures: painted, moving, cast, hero: 'cast' };
  }
  if (painted) return { ...read, pictures: painted, moving };
  const cover = drawnCover(id);
  return { ...read, pictures: story.scenes.map(() => cover) };
}

/** One book, ready to read in a language; a book's words never change while the app runs. */
export const getBook = new Endpoint(
  ({ book, language }: { book: string; language: Language }) => loadBook(book, language),
  { name: 'getBook', dataExpiryLength: Infinity },
);
