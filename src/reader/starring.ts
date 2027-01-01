import back01 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-01.webp';
import back02 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-02.webp';
import back03 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-03.webp';
import back04 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-04.webp';
import back05 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-05.webp';
import back06 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-06.webp';
import back07 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-07.webp';
import back08 from '@/assets/starring/sock-monster-who-wanted-a-pair/back-08.webp';
import dark01 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-01.webp';
import dark02 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-02.webp';
import dark03 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-03.webp';
import dark04 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-04.webp';
import dark05 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-05.webp';
import dark06 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-06.webp';
import dark07 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-07.webp';
import dark08 from '@/assets/starring/sock-monster-who-wanted-a-pair/dark-08.webp';
import kid01 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-01.webp';
import kid02 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-02.webp';
import kid03 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-03.webp';
import kid04 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-04.webp';
import kid05 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-05.webp';
import kid06 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-06.webp';
import kid07 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-07.webp';
import kid08 from '@/assets/starring/sock-monster-who-wanted-a-pair/kid-08.webp';
import page01 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-01.webp';
import page02 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-02.webp';
import page03 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-03.webp';
import page04 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-04.webp';
import page05 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-05.webp';
import page06 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-06.webp';
import page07 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-07.webp';
import page08 from '@/assets/starring/sock-monster-who-wanted-a-pair/page-08.webp';

import type { Picture } from './books';
import scenesJson from './sticker-scenes.json';

/**
 * A picture whose hero is the child's own character, drawn in the book's own
 * style. scripts/starring/make.mjs draws the parts and measures the boxes, all
 * in the page's own units, `pageSide` to a side.
 */
export interface Scene {
  /** The finished page, with the child's hair, skin and pajamas still to come. */
  readonly page: number;
  /** The child's skin and pajamas, for tinting, with their lines and all that stands in front of the hair. */
  readonly kid: number;
  /** The kid sheet's two frames of lines, nearly black, for skin that its brown ones vanish on. */
  readonly dark: number;
  readonly box: readonly number[];
  /** Where the head sits: a matrix from the head all hair is drawn on. */
  readonly head: readonly number[];
}

/** One side of a page, in the units its boxes are in. */
export const pageSide = 1400;

/** The box around the head that every hairstyle and worn thing is drawn in. */
export const partBox: readonly number[] = scenesJson.partBox;

const sockMonster = [
  [back01, page01, kid01, dark01],
  [back02, page02, kid02, dark02],
  [back03, page03, kid03, dark03],
  [back04, page04, kid04, dark04],
  [back05, page05, kid05, dark05],
  [back06, page06, kid06, dark06],
  [back07, page07, kid07, dark07],
  [back08, page08, kid08, dark08],
] as const;

/**
 * Books that star the child, by story id: each page painted with nobody in it,
 * and the scene that brings the child in, drawn to match the saved character.
 */
const starring: Readonly<Record<string, readonly (readonly [number, Scene])[]>> = {
  'sock-monster-who-wanted-a-pair': sockMonster.map(([back, page, kid, dark], i) => [
    back,
    { page, kid, dark, ...scenesJson.scenes[i]! },
  ]),
};

/** The child's scene, keyed by the empty picture it goes over. */
export const scenes: ReadonlyMap<Picture, Scene> = new Map(Object.values(starring).flat());

/** A book's pages with a place for the child's character, if it has them. */
export function starringPages(id: string): readonly number[] | undefined {
  return starring[id]?.map(([picture]) => picture);
}

/** Close views of the child in a starring book, each as [picture, x, y, side]. */
export interface StarringViews {
  readonly face: readonly [number, number, number, number];
  /** The child from head to toe. */
  readonly whole: readonly [number, number, number, number];
}

/** A starring book's close views of the child, for its cover, questions and ending. */
export function starringViews(id: string): StarringViews | undefined {
  const pages = starringPages(id);
  return pages && { face: [pages[3]!, 128, 20, 620], whole: [pages[7]!, 212, 60, 900] };
}
