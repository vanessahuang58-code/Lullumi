import prints from './paintedPages.json';
import { picturesHost } from './picturesHost';

/**
 * Where a painted page is stored: publishing sends it there under the same name (storedName in
 * scripts/painted-pages.mjs).
 */
function pageUrl(id: string, page: number, print: string): string {
  return `${picturesHost}/books/${id}/page-${String(page).padStart(2, '0')}.${print}.webp`;
}

/** Each painted book's pictures in page order, by story id; the first is its cover. */
export const paintedPages: ReadonlyMap<string, readonly string[]> = new Map(
  Object.entries(prints).map(([id, pages]) => [
    id,
    pages.split(' ').map((print, i) => pageUrl(id, i + 1, print)),
  ]),
);
