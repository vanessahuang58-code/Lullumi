import type { HeroLayer } from '@/heroes/heroArt';
import type { Picture } from '@/reader/books';
import type { Scene } from '@/reader/starring';
import type { StickerLook } from '@/reader/stickerLayers';

import type { PrintedPage, PrintOptions, PrintSteps } from './printedBook';

/**
 * Printing runs in the browser for now. The iPhone app needs its own printer
 * window, so its Print button shows disabled until that is built.
 */
export const canPrint = false;

export function coloringPage(_picture: Picture): Promise<string> {
  return Promise.reject(new Error('Coloring pages are made in the browser for now'));
}

export function pictureWithChild(_scene: Scene, _look: StickerLook): Promise<string> {
  return Promise.reject(new Error('Pages to print are made in the browser for now'));
}

export function pictureOfLayers(_layers: readonly HeroLayer[]): Promise<string> {
  return Promise.reject(new Error('Pages to print are made in the browser for now'));
}

export function printBook(
  _pages: readonly PrintedPage[],
  _options: PrintOptions,
  _title: string,
  _steps: PrintSteps,
): Promise<void> {
  return Promise.reject(new Error('Printing works in the browser for now'));
}
