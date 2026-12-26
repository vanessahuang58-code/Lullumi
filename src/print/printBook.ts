import type { PrintedPage, PrintOptions } from './printedBook';

/**
 * Printing runs in the browser for now. The iPhone app needs its own printer
 * window, so its Print button shows disabled until that is built.
 */
export const canPrint = false;

export function coloringPage(_picture: number): Promise<string> {
  return Promise.reject(new Error('Coloring pages are made in the browser for now'));
}

export function printBook(
  _pages: readonly PrintedPage[],
  _options: PrintOptions,
  _title: string,
  _outlines: (picture: number) => Promise<string>,
): Promise<void> {
  return Promise.reject(new Error('Printing works in the browser for now'));
}
