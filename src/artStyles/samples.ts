import { paintedPages } from '@/reader/paintedPages';

/**
 * A painted page that shows each style, by style number: a page of a library book painted in
 * it that follows the style's description closely (books that drifted from their style are left
 * out). Each style's own sample picture (book-styles/samples in the project files, one scene
 * painted from its full recipe) replaces these as it is painted and checked.
 */
const bookPages: Readonly<Record<number, readonly [story: string, page: number]>> = {
  14: ['elephant-who-sneezed-glitter', 2],
  42: ['moonmoths-lost-lullaby', 2],
  93: ['house-that-whispered', 2],
  176: ['cloud-that-followed-lumi', 1],
  180: ['day-gravity-took-a-nap', 1],
  187: ['lantern-that-wouldnt-let-go', 1],
};

/** The address of a picture that shows a style, or undefined until one is painted. */
export function stylePicture(number: number): string | undefined {
  const [story, page] = bookPages[number] ?? [];
  return story && page ? paintedPages.get(story)?.[page - 1] : undefined;
}
