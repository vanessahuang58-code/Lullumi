// Lists every painted book's pages in src/reader/paintedPages.json. Never edit
// that file by hand. To give a book painted pages: save one square 1200px WebP
// per page as assets/books/<story id>/page-01.webp onward, then run
//   node scripts/painted-pages.mjs
// Then mark its fire, water, vapor and shiny things: scripts/moving/README.md.
// And match its frame and cover colors to its pages: python3 scripts/book-tones.py
// The first page becomes the book's cover, so this also removes its drawn one.
// The app loads the pictures from https://pictures.lullumi.app, not from the
// website's own files: publishing sends new ones there (upload-pages.mjs).
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCovers } from './covers/list.mjs';

const listFile = (root) => join(root, 'src/reader/paintedPages.json');

/** The painted books as listed now: story id to each page's fingerprint, in page order. */
export function readPainted(root) {
  return Object.fromEntries(
    Object.entries(JSON.parse(readFileSync(listFile(root), 'utf8'))).map(([id, prints]) => [
      id,
      prints.split(' '),
    ]),
  );
}

/** A page's file name in `assets/books/<id>/`; the first page is 1. */
export const pageFile = (page) => `page-${String(page).padStart(2, '0')}.webp`;

/** A page's name in the bucket, which `paintedPages` in src/reader/ gives the app as an address. */
export const storedName = (id, page, print) =>
  `books/${id}/${pageFile(page).replace('.webp', `.${print}.webp`)}`;

/** Fingerprints a page, so a repainted page gets a new address. */
const fingerprint = (file) =>
  createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);

/**
 * The painted books as the list should be: `assets/books/` over what is listed.
 * A listed book whose folder is gone stays, because its pictures are stored.
 */
export function scanPainted(root) {
  const folder = join(root, 'assets/books');
  // Skip stray files, such as the .DS_Store that macOS adds to folders.
  const ids = existsSync(folder) ? readdirSync(folder).filter((name) => !name.includes('.')) : [];
  const books = readPainted(root);
  for (const id of ids) {
    const files = readdirSync(join(folder, id))
      .filter((name) => name.endsWith('.webp'))
      .sort();
    if (files.length === 0) throw new Error(`assets/books/${id} has no pages; remove the folder`);
    files.forEach((file, i) => {
      if (file !== pageFile(i + 1)) {
        throw new Error(`assets/books/${id}: expected ${pageFile(i + 1)}, found ${file}`);
      }
    });
    books[id] = files.map((file) => fingerprint(join(folder, id, file)));
  }
  return Object.fromEntries(Object.entries(books).sort(([a], [b]) => (a < b ? -1 : 1)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(import.meta.dirname, '..');
  const books = scanPainted(root);
  const list = Object.fromEntries(
    Object.entries(books).map(([id, prints]) => [id, prints.join(' ')]),
  );
  writeFileSync(listFile(root), `${JSON.stringify(list, null, 2)}\n`);
  for (const id of Object.keys(books)) {
    rmSync(join(root, 'assets/covers', `${id}.webp`), { force: true });
  }
  listCovers(root);
  console.log(`${Object.keys(books).length} painted books listed`);
}
