// Publishes the exported site to Cloudflare, sending only what changed.
// Usage: node scripts/publish-site.mjs <where> [folder]
//   <where> "site" is the live site; "previews/pr-<N>" is a pull request's
//   preview, https://preview.lullumi.app/pr-<N>/. Without a folder, a preview
//   is taken down.
// Runs in GitHub Actions only (scripts/publisher.mjs). The publisher takes the
// live site from a push to main alone, and a preview from its own pull request.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import { call, listAll, sendAll } from './publisher.mjs';

const [where, folder] = process.argv.slice(2);

if (!folder) {
  await call(where, { method: 'DELETE' });
  console.log(`${where}: taken down`);
} else {
  const files = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .map((entry) => {
      const file = join(entry.parentPath, entry.name);
      return { name: relative(folder, file), body: readFileSync(file) };
    });
  if (!files.some(({ name }) => name === 'index.html')) throw new Error(`No site in ${folder}`);

  // The stored MD5 is the bucket's ETag, which is one for files sent in one piece.
  const stored = new Map(await listAll(where));
  const changed = files.filter(
    ({ name, body }) => stored.get(name) !== createHash('md5').update(body).digest('hex'),
  );
  const send = ({ name, body }) =>
    call(`${where}/${name.split('/').map(encodeURIComponent).join('/')}`, { method: 'PUT', body });
  // Pages go last, so none is live before the scripts and pictures it names.
  const isPage = ({ name }) => name.endsWith('.html');
  await sendAll(
    changed.filter((file) => !isPage(file)),
    send,
  );
  await sendAll(changed.filter(isPage), send);

  const names = new Set(files.map(({ name }) => name));
  const old = [...stored.keys()].filter((name) => !names.has(name));
  for (let i = 0; i < old.length; i += 1000) {
    await call(where, { method: 'POST', body: JSON.stringify(old.slice(i, i + 1000)) });
  }
  console.log(`${where}: ${files.length} files, ${changed.length} sent, ${old.length} removed`);
}
