// Makes pull-request previews use the live site's pictures, sounds and story
// scripts instead of each carrying a copy: GitHub Pages allows about 1 GB for the whole site.
// Usage: node share-assets.mjs <site base path, e.g. /Lullumi> <preview folder>...
//   Run in a checkout of the gh-pages branch, before committing.
//
// Expo puts a hash of its contents in the name of every file in these folders
// and writes its full address into the scripts, so a preview's file that the live
// site also has can be dropped and its address pointed at the live one. A story's
// script is the same in both because metro.config.js numbers modules by path. The
// storyteller's recordings in narration/ keep plain names, so that folder is
// dropped only when all of it matches; the app then plays the live site's
// (src/reading/recordedVoice.ts).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const [base, ...previews] = process.argv.slice(2);

/** The folders a preview shares with the live site. */
const shared = ['assets/', '_expo/static/js/'];

/** Every file under `folder` whose name matches. */
function files(folder, name) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && name.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

/** Finds the addresses of `site`'s files in the shared folders; the first group is the path from the site's root. */
const addresses = (site) => new RegExp(`${site}/((?:${shared.join('|')})[^"'\`\\\\?#)]+)`, 'g');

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

/** The files that `file` names on the live site but that aren't there. */
function missing(file) {
  return [...readFileSync(file, 'utf8').matchAll(addresses(base))]
    .map(([, path]) => decodeURI(path))
    .filter((asset) => !existsSync(asset));
}

const code = /\.(js|html|css)$/;

for (const preview of previews) {
  const dropped = new Set();
  // Pointing a script at live files can make it the same as its live copy, so
  // go round until nothing changes, and only then delete.
  let changed = true;
  while (changed) {
    changed = false;
    for (const file of files(preview, code)) {
      const before = readFileSync(file, 'utf8');
      const after = before.replace(addresses(`${base}/${preview}`), (address, path) => {
        const asset = decodeURI(path);
        if (!dropped.has(asset) && !same(join(preview, asset), asset)) return address;
        dropped.add(asset);
        return `${base}/${path}`;
      });
      if (after === before) continue;
      writeFileSync(file, after);
      changed = true;
    }
  }
  for (const asset of dropped) rmSync(join(preview, asset));
  if (sameFolder(join(preview, 'narration'), 'narration')) {
    rmSync(join(preview, 'narration'), { recursive: true });
    console.log(`${preview}: plays the live site's narration`);
  }
  console.log(`${preview}: shares ${dropped.size} files with the live site`);
}

// Bring back live files that previews use and this publish took off the live
// site, then the files those use in turn. The next publish of the live site
// drops them again once no preview needs them.
let gone = new Set(previews.flatMap((preview) => files(preview, code).flatMap(missing)));
if (gone.size > 0) {
  const committed = new Set(
    execFileSync('git', ['ls-tree', '-r', '-z', '--name-only', 'HEAD', ...shared], {
      encoding: 'utf8',
      maxBuffer: 2 ** 28,
    }).split('\0'),
  );
  let kept = 0;
  while (gone.size > 0) {
    const restored = [...gone].filter((asset) => committed.has(asset));
    if (restored.length === 0) break;
    execFileSync('git', ['checkout', 'HEAD', '--pathspec-from-file=-', '--pathspec-file-nul'], {
      input: restored.map((asset) => `:(literal)${asset}`).join('\0'),
    });
    kept += restored.length;
    gone = new Set(restored.filter((asset) => code.test(asset)).flatMap(missing));
  }
  if (kept > 0) console.log(`Kept ${kept} older files that previews still use`);
}
