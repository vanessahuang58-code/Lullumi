// Sends painted pages that aren't stored yet to the Cloudflare bucket behind
// https://pictures.lullumi.app, before the site that shows them is published.
// Runs in GitHub Actions only, in a job with `id-token: write`: GitHub gives the
// run a short-lived pass, which https://publish.lullumi.app checks
// (cloudflare/publish.js), so there is no key to keep.
// Stored pages are never changed or removed: a repainted page has a new
// fingerprint in its name, so sites published earlier keep working.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { isDeepStrictEqual } from 'node:util';

import { pageFile, readPainted, scanPainted, storedName } from './painted-pages.mjs';

const publisher = 'https://publish.lullumi.app';

let pass;
/** This run's pass from GitHub, which lasts about five minutes: a new one after three. */
function getPass() {
  if (!pass || Date.now() - pass.at > 180_000) pass = { at: Date.now(), token: askForPass() };
  return pass.token;
}
async function askForPass() {
  const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
  const token = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
  if (!url || !token) throw new Error('No pass from GitHub: the job needs id-token: write');
  const response = await fetch(`${url}&audience=${encodeURIComponent(publisher)}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`GitHub gave no pass: ${response.status}`);
  return (await response.json()).value;
}

/** Calls the publisher, and tries again when it is busy or the connection drops. */
async function call(path, init = {}) {
  for (let attempt = 1; ; attempt += 1) {
    const authorization = `Bearer ${await getPass()}`;
    const response = await fetch(`${publisher}/${path}`, {
      ...init,
      headers: { authorization },
    }).catch((error) => new Response(String(error.cause ?? error), { status: 503 }));
    if (response.ok) return response.json();
    const retry = response.status === 429 || response.status >= 500;
    if (!retry || attempt === 6) {
      throw new Error(`${path}: ${response.status} ${await response.text()}`);
    }
    console.log(`${path}: ${response.status}, trying again`);
    await sleep(5000 * attempt);
  }
}

const root = join(import.meta.dirname, '..');
const books = readPainted(root);
if (!isDeepStrictEqual(books, scanPainted(root))) {
  throw new Error('assets/books/ has changed: run node scripts/painted-pages.mjs');
}

const stored = new Set();
let cursor;
do {
  const page = await call(`books${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
  for (const key of page.keys) stored.add(key);
  cursor = page.cursor;
} while (cursor);

const missing = Object.entries(books).flatMap(([id, prints]) =>
  prints
    .map((print, i) => ({
      file: join(root, 'assets/books', id, pageFile(i + 1)),
      name: storedName(id, i + 1, print),
    }))
    .filter(({ name }) => !stored.has(name)),
);
const queue = [...missing];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      await call(next.name, { method: 'PUT', body: readFileSync(next.file) });
    }
  }),
);
console.log(`${missing.length} new pages stored, ${stored.size} already there`);
