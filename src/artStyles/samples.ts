import type { ImageSourcePropType } from 'react-native';

import { paintedPages } from '@/reader/paintedPages';

import { artStyles } from './catalog';
import { sampleImages } from './sampleImages';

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

/**
 * A picture that shows a style: its own sample, else a library page painted in it, else
 * undefined until one is painted.
 */
export function stylePicture(number: number): ImageSourcePropType | undefined {
  const own = sampleImages[number];
  if (own !== undefined) return own;
  const [story, page] = bookPages[number] ?? [];
  const uri = story && page ? paintedPages.get(story)?.[page - 1] : undefined;
  return uri ? { uri } : undefined;
}

/** The styles to pick from: a family picks by the picture, so a style without one waits for its own. */
export const picturedStyles = artStyles.filter((s) => stylePicture(s.number) !== undefined);
