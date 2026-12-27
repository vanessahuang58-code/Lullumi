// Sends the storyteller's recordings that aren't stored yet to the Cloudflare
// bucket behind https://pictures.lullumi.app/voice/, before the site that plays
// them is published. Runs in GitHub Actions only (scripts/publisher.mjs).
// The recordings come from the "narration-work" prerelease, where
// .github/workflows/narration.yml leaves them, and are named after their MD5.
// The older ones are in public/narration/heart, which publishing leaves out of
// the site (scripts/publish-site.mjs).
// Stored ones are never changed or removed, so sites published earlier keep working.
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { filesIn, listAll, sendFiles } from './publisher.mjs';
import { md5, splitVoice } from './site-files.js';

const narration = filesIn(join(import.meta.dirname, '../public')).filter(({ name }) =>
  name.startsWith('narration/'),
);
const { own, voice: older } = splitVoice(narration);
// The lists in `own` name every recording by its MD5.
const wanted = new Set(
  own
    .filter(({ name }) => name.startsWith('narration/lines/'))
    .flatMap(({ body }) => Object.values(JSON.parse(body.toString())))
    .flat()
    .filter((piece) => /^[0-9a-f]{32}$/.test(piece)),
);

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
// Half as many in a request as usual: with tens of thousands to send, the publisher
// ran out of its time for a request with 50 (Cloudflare's error 1102), again and again.
const sendVoice = (files) => sendFiles('voice', files, 25);
await sendVoice(older.filter(({ name }) => missing.delete(name.slice(0, 32))));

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
    await sendVoice(missingIn(Buffer.from(tar)));
  }
}
if (missing.size > 0) {
  throw new Error(`No recording to send for ${missing.size}, such as ${[...missing][0]}`);
}
// The publisher takes shared files from pull requests only. The site can go on without the note.
if (!noted && process.env.GITHUB_EVENT_NAME === 'pull_request') {
  await sendFiles('shared', [note]).catch((error) => console.log(`No note left: ${error.message}`));
}
console.log(`${before} new recordings stored, ${wanted.size - before} already there`);
