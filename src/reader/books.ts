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
import type { StarterStory } from '@/stories/starter';
import collectedClouds from '@/stories/starter/collected-clouds';
import nightTheStarsFellDown from '@/stories/starter/night-the-stars-fell-down';

/** A starter story with a painted picture for every page, ready to read in the app. */
export interface Book {
  readonly story: StarterStory;
  /** One picture per page, in page order; the first is the cover. */
  readonly pictures: readonly number[];
}

/**
 * The books a child can open today. Pictures are painted in Google Flow in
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

/** A round clock face painted in a picture, as fractions of the picture's width. */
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

export function findBook(id: unknown): Book | undefined {
  return books.find((book) => book.story.id === id);
}
