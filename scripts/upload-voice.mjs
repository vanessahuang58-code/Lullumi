// Sends the storyteller's recordings that aren't stored yet to the Cloudflare
// bucket behind https://pictures.lullumi.app/voice/, before the site that plays
// them is published. Runs in GitHub Actions only (scripts/publisher.mjs).
// The recordings come from the "narration-work" prerelease, where
// .github/workflows/narration.yml leaves them, and are named after their MD5.
// Stored ones are never changed or removed, so sites published earlier keep working.
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { listAll, sendFiles } from './publisher.mjs';
import { md5 } from './site-files.js';

const lists = join(import.meta.dirname, '../public/narration/lines');
const wanted = new Set(
  readdirSync(lists)
    .flatMap((file) => Object.values(JSON.parse(readFileSync(join(lists, file), 'utf8'))))
    .flat()
    .filter((piece) => /^[0-9a-f]{32}$/.test(piece)),
);

const missing = new Set(wanted);
if (wanted.size > 0) for (const name of await listAll('voice')) missing.delete(name.slice(0, 32));
const before = missing.size;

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
console.log(`${before} new recordings stored, ${wanted.size - before} already there`);
