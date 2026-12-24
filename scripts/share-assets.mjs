// Makes pull-request previews use the live site's pictures and sounds instead
// of each carrying a copy: GitHub Pages allows about 1 GB for the whole site.
// Usage: node share-assets.mjs <site base path, e.g. /Lullumi> <preview folder>...
//   Run in a checkout of the gh-pages branch, before committing.
//
// Expo puts a hash of its contents in the name of every file in assets/ and
// writes its full address into the scripts, so a preview's file that the live
// site also has can be dropped and its address pointed at the live one. The
// storyteller's recordings in narration/ keep plain names, so that folder is
// dropped only when all of it matches; the app then plays the live site's
// (src/reading/recordedVoice.ts).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const [base, ...previews] = process.argv.slice(2);

/** Every file under `folder` whose name matches. */
function files(folder, name) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && name.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

/** Finds the addresses of files in `site`'s assets/; the first group is the path from assets/ on. */
const addresses = (site) => new RegExp(`${site}/(assets/[^"'\`\\\\?#)]+)`, 'g');

const same = (a, b) => existsSync(a) && existsSync(b) && readFileSync(a).equals(readFileSync(b));

/** Whether two folders hold the same files with the same contents. */
function sameFolder(a, b) {
  if (!existsSync(a) || !existsSync(b)) return false;
  const inside = (folder) => files(folder, /./).map((file) => relative(folder, file));
  const names = inside(a);
  return (
    names.length === inside(b).length && names.every((name) => same(join(a, name), join(b, name)))
  );
}

/** Live files the previews use that this publish took off the live site. */
const gone = new Set();

for (const preview of previews) {
  const dropped = new Set();
  for (const file of files(preview, /\.(js|html|css)$/)) {
    const before = readFileSync(file, 'utf8');
    for (const [, path] of before.matchAll(addresses(base))) {
      const asset = decodeURI(path);
      if (!existsSync(asset)) gone.add(asset);
    }
    const after = before.replace(addresses(`${base}/${preview}`), (address, path) => {
      const asset = decodeURI(path);
      if (!dropped.has(asset) && !same(join(preview, asset), asset)) return address;
      dropped.add(asset);
      return `${base}/${path}`;
    });
    if (after !== before) writeFileSync(file, after);
  }
  for (const asset of dropped) rmSync(join(preview, asset));
  if (sameFolder(join(preview, 'narration'), 'narration')) {
    rmSync(join(preview, 'narration'), { recursive: true });
    console.log(`${preview}: plays the live site's narration`);
  }
  console.log(`${preview}: shares ${dropped.size} files with the live site`);
}

// Kept until no preview uses them: the next publish of the live site drops them again.
if (gone.size > 0) {
  const committed = new Set(
    execFileSync('git', ['ls-tree', '-r', '-z', '--name-only', 'HEAD', 'assets/'], {
      encoding: 'utf8',
      maxBuffer: 2 ** 28,
    }).split('\0'),
  );
  const restored = [...gone].filter((asset) => committed.has(asset));
  if (restored.length > 0) {
    execFileSync('git', ['checkout', 'HEAD', '--pathspec-from-file=-', '--pathspec-file-nul'], {
      input: restored.map((asset) => `:(literal)${asset}`).join('\0'),
    });
    console.log(`Kept ${restored.length} older files that previews still use`);
  }
}
