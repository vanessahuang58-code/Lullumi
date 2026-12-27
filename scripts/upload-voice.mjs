// Sends the storyteller's recordings that aren't stored yet to the Cloudflare
// bucket behind https://pictures.lullumi.app/voice/, before the site that plays
// them is published. Runs in GitHub Actions only (scripts/publisher.mjs).
// The recordings come from the "narration-work" prerelease, where
// .github/workflows/narration.yml leaves them, and are named after their MD5.
// The older ones are in public/narration/heart; scripts/publish-site.mjs points the site at these copies.
// Stored ones are never changed or removed, so sites published earlier keep working.
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { listAll, sendFiles } from './publisher.mjs';
import { md5, splitVoice } from './site-files.js';

const lists = join(import.meta.dirname, '../public/narration/lines');
const wanted = new Set(
  readdirSync(lists)
    .flatMap((file) => Object.values(JSON.parse(readFileSync(join(lists, file), 'utf8'))))
    .flat()
    .filter((piece) => /^[0-9a-f]{32}$/.test(piece)),
);

const { voice: older } = splitVoice(
  ['lines', 'heart'].flatMap((folder) =>
    readdirSync(join(lists, '..', folder), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map(({ name }) => ({
        name: `narration/${folder}/${name}`,
        body: readFileSync(join(lists, '..', folder, name)),
      })),
  ),
);
for (const { name } of older) wanted.add(name.slice(0, 32));

// Listing the stored recordings takes a request for every thousand. So a run that
// has stored a set leaves a note, named after the set, and later runs look for that first.
const set = Buffer.from(`All stored: ${md5([...wanted].sort().join())}`);
const note = { name: `${md5(set)}.json`, body: set };
const noted = await fetch(`https://preview.lullumi.app/shared/${note.name}`, { method: 'HEAD' })
  .then((response) => response.ok)
  .catch(() => false);

const missing = new Set(noted ? [] : wanted);
if (missing.size > 0) for (const name of await listAll('voice')) missing.delete(name.slice(0, 32));
const before = missing.size;
await sendFiles(
  'voice',
  older.filter(({ name }) => missing.delete(name.slice(0, 32))),
);

async function github(url, accept) {
  const response = await fetch(url, {
    headers: { accept, authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
  });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
}

/** The recordings in a tar that are still missing. */
function missingIn(tar) {
  const folder = mkdtempSync(join(tmpdir(), 'voice-'));
  try {
    writeFileSync(join(folder, 'part.tar'), tar);
    execFileSync('tar', ['xf', 'part.tar'], { cwd: folder });
    // A part that recorded nothing has no such folder.
    if (!existsSync(join(folder, 'heart'))) return [];
    return readdirSync(join(folder, 'heart'))
      .filter((file) => file.endsWith('.mp3'))
      .map((file) => readFileSync(join(folder, 'heart', file)))
      .map((body) => ({ print: md5(body), body }))
      .filter(({ print }) => missing.delete(print))
      .map(({ print, body }) => ({ name: `${print}.mp3`, body }));
  } finally {
    rmSync(folder, { recursive: true });
  }
}

if (missing.size > 0) {
  const release = `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/releases/tags/narration-work`;
  const { assets } = await (await github(release, 'application/json')).json();
  // The newest first: they are the likeliest to have what is missing.
  assets.sort((a, b) => b.created_at.localeCompare(a.created_at));
  for (const { url } of assets) {
    if (missing.size === 0) break;
    const tar = await (await github(url, 'application/octet-stream')).arrayBuffer();
    await sendFiles('voice', missingIn(Buffer.from(tar)));
  }
}
if (missing.size > 0) {
  throw new Error(`No recording to send for ${missing.size}, such as ${[...missing][0]}`);
}
// The publisher takes shared files from pull requests only.
if (!noted && process.env.GITHUB_EVENT_NAME === 'pull_request') await sendFiles('shared', [note]);
console.log(`${before} new recordings stored, ${wanted.size - before} already there`);
