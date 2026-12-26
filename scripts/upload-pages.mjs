// Sends painted pages that aren't stored yet to the Cloudflare bucket behind
// https://pictures.lullumi.app, before the site that shows them is published.
// Usage: CLOUDFLARE_API_TOKEN=… node scripts/upload-pages.mjs
// Stored pages are never changed or removed: a repainted page has a new
// fingerprint in its name, so sites published earlier keep working.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { isDeepStrictEqual } from 'node:util';

import { pageFile, readPainted, scanPainted, storedName } from './painted-pages.mjs';

const account = 'https://api.cloudflare.com/client/v4/accounts/88ed7eed1a2f2d7c1ef6a7f56b4635b1';
const objects = `${account}/r2/buckets/lullumi-pictures/objects`;
const token = process.env.CLOUDFLARE_API_TOKEN?.trim();
if (!token) throw new Error('CLOUDFLARE_API_TOKEN is not set');

/** Says why Cloudflare turned the key down, without showing any of it. */
async function keyProblem() {
  if (!/^[\w-]+$/.test(token))
    return 'the secret holds more than the key itself; paste only the key';
  const check = await fetch(`${account}/tokens/verify`, {
    headers: { authorization: `Bearer ${token}` },
  });
  return check.ok
    ? 'the key works but may not write to R2 storage'
    : 'the key is not a working one; roll it in Cloudflare and save the new one in GitHub';
}

/** Calls Cloudflare. It allows 1,200 calls per 5 minutes, so the waits add up to more than that. */
async function call(path, init = {}) {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(`${objects}${path}`, {
      ...init,
      headers: { ...init.headers, authorization: `Bearer ${token}` },
    }).catch((error) => new Response(String(error.cause ?? error), { status: 503 }));
    if (response.ok) return response.json();
    if (response.status === 401 || response.status === 403) {
      throw new Error(`Cloudflare turned down CLOUDFLARE_API_TOKEN: ${await keyProblem()}`);
    }
    const retry = response.status === 429 || response.status >= 500;
    if (!retry || attempt === 8) {
      throw new Error(`Cloudflare answered ${response.status}: ${await response.text()}`);
    }
    const wait = Number(response.headers.get('retry-after')) || 15 * attempt;
    console.log(`Cloudflare answered ${response.status}; trying again in ${wait}s`);
    await sleep(wait * 1000);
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
  const query = new URLSearchParams({ prefix: 'books/', per_page: '1000' });
  if (cursor) query.set('cursor', cursor);
  const page = await call(`?${query}`);
  for (const { key } of page.result) stored.add(key);
  cursor = page.result_info?.is_truncated ? page.result_info.cursor : undefined;
} while (cursor);

const missing = Object.entries(books).flatMap(([id, prints]) =>
  prints
    .map((print, i) => ({
      file: join(root, 'assets/books', id, pageFile(i + 1)),
      key: storedName(id, i + 1, print),
    }))
    .filter(({ key }) => !stored.has(key)),
);
const queue = [...missing];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      await call(`/${next.key}`, {
        method: 'PUT',
        headers: {
          'content-type': 'image/webp',
          'cache-control': 'public, max-age=31536000, immutable',
        },
        body: readFileSync(next.file),
      });
    }
  }),
);
console.log(`${missing.length} new pages stored, ${stored.size} already there`);
