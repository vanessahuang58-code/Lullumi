// Talks to https://publish.lullumi.app (cloudflare/publish.js), which stores what
// this repository publishes. Runs in GitHub Actions only, in a job with
// `id-token: write`: GitHub gives the run a short-lived pass, which the
// publisher checks, so there is no key to keep.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

import { bundles } from './site-files.js';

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
  const response = await fetchAgain(`${url}&audience=${encodeURIComponent(publisher)}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  return (await response.json()).value;
}

/** Fetches, and tries again when the other side is busy or the connection drops. */
async function fetchAgain(url, init) {
  const name = new URL(url).pathname;
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(url, init).catch(
      (error) => new Response(String(error.cause ?? error), { status: 503 }),
    );
    if (response.ok) return response;
    const retry = response.status === 429 || response.status >= 500;
    if (!retry || attempt === 6) {
      throw new Error(`${name}: ${response.status} ${await response.text()}`);
    }
    console.log(`${name}: ${response.status}, trying again`);
    await sleep(5000 * attempt);
  }
}

/** Calls the publisher and returns its answer. */
export async function call(path, init = {}) {
  const authorization = `Bearer ${await getPass()}`;
  const response = await fetchAgain(`${publisher}/${path}`, {
    ...init,
    headers: { authorization },
  });
  return response.json();
}

/** Every entry of a list the publisher sends in parts: a stored name, or a name and its MD5. */
export async function listAll(path) {
  const all = [];
  let cursor;
  do {
    const part = await call(`${path}${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    all.push(...part.keys);
    cursor = part.cursor;
  } while (cursor);
  return all;
}

/** The files under a folder, as `{ name, body }`, named from there. */
export function filesIn(folder) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .map((entry) => {
      const file = join(entry.parentPath, entry.name);
      return { name: relative(folder, file), body: readFileSync(file) };
    });
}

/** Sends files (`{ name, body }`) many at a time, because each request counts toward a daily limit. */
export async function sendFiles(path, files, maxFiles) {
  await sendAll(bundles(files, maxFiles), (body) => call(path, { method: 'PUT', body }));
}

/** Runs `send` for every item, a few at a time. */
export async function sendAll(items, send) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: 12 }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) await send(next);
    }),
  );
}
