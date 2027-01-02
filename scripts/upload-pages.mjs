// Sends painted pages, and the pieces that draw a visitor's own child into them, that aren't stored yet to the Cloudflare bucket behind
// https://pictures.lullumi.app, before the site that shows them is published.
// Runs in GitHub Actions only (scripts/publisher.mjs).
// Stored pages are never changed or removed: a repainted page has a new
// fingerprint in its name, so sites published earlier keep working.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

import { listPieces } from './hero-pieces.mjs';
import { pageFile, readPainted, scanPainted, storedName } from './painted-pages.mjs';
import { call, listAll, sendAll } from './publisher.mjs';

const root = join(import.meta.dirname, '..');
const books = readPainted(root);
if (!isDeepStrictEqual(books, scanPainted(root))) {
  throw new Error('assets/books/ has changed: run node scripts/painted-pages.mjs');
}

const stored = new Set(await listAll('books'));
const pages = Object.entries(books).flatMap(([id, prints]) =>
  prints.map((print, i) => ({
    file: join(root, 'assets/books', id, pageFile(i + 1)),
    name: storedName(id, i + 1, print),
  })),
);
const missing = [...pages, ...listPieces(root)].filter(({ name }) => !stored.has(name));
await sendAll(missing, ({ file, name }) => call(name, { method: 'PUT', body: readFileSync(file) }));
console.log(`${missing.length} new pages stored, ${stored.size} already there`);
