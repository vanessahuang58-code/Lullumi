import prints from './paintedPages.json';

// A local check can take the pictures from scripts/serve.mjs instead (AGENTS.md, "Checks").
const host = process.env.EXPO_PUBLIC_PICTURES_URL ?? 'https://pictures.lullumi.app';

/**
 * Where a painted page is stored. The website's own files don't include the
 * pictures; publishing sends them there under the same name (storedName in
 * scripts/painted-pages.mjs).
 */
function pageUrl(id: string, page: number, print: string): string {
  return `${host}/books/${id}/page-${String(page).padStart(2, '0')}.${print}.webp`;
}

/** Each painted book's pictures in page order, by story id; the first is its cover. */
export const paintedPages: ReadonlyMap<string, readonly string[]> = new Map(
  Object.entries(prints).map(([id, pages]) => [
    id,
    pages.split(' ').map((print, i) => pageUrl(id, i + 1, print)),
  ]),
);
