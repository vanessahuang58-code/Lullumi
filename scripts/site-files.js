// How a site's files are split and packed before scripts/publish-site.mjs sends
// them: as few of them and in as few requests as Cloudflare's free limits need.
// This is a .js file because Jest can't load an .mjs one. Node 22 sees that it is a module.
import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { extname } from 'node:path';

export const md5 = (body) => createHash('md5').update(body).digest('hex');

const text = /\.(css|html|js|json)$/;

/** Folders whose addresses only Expo makes, so code never puts one together while it runs. */
const fromExpo = /^(assets|_expo\/static)\//;

/**
 * Finds the files of a preview that are kept once for all previews. Nearly every
 * file of a build is the same for every pull request, and there are thousands.
 *
 * Expo writes the full address of a picture, sound or script into the code that
 * uses it, so such a file can move to an address made of its MD5,
 * `/shared/<MD5>.<ending>`, and never clash with another build's.
 *
 * Splits `files` (`{ name, body }`) of a site built for `base`, such as "/pr-7",
 * into the preview's `own` files, whose code names the others by their new
 * address, and the `shared` ones, named `<MD5>.<ending>`.
 */
export function splitShared(files, base) {
  const address = new RegExp(`${base}/([^"'\`\\\\\\s()<>?#]+)`, 'g');
  const names = new Set(files.map(({ name }) => name));
  const texts = new Map(
    files.filter(({ name }) => text.test(name)).map(({ name, body }) => [name, body.toString()]),
  );
  const addressed = new Set(
    [...texts.values()].flatMap((code) => [...code.matchAll(address)].map(([, name]) => name)),
  );
  // Code can work out the address of a picture's larger sizes from the first one's.
  const hasSizes = (name) => names.has(name.replace(/(\.\w+)$/, '@2x$1'));

  const own = [];
  const shared = new Map();
  const moved = new Map();
  for (const file of files) {
    const { name, body } = file;
    const moves =
      fromExpo.test(name) &&
      addressed.has(name) &&
      !hasSizes(name) &&
      !texts.get(name)?.includes(base);
    if (moves) {
      const print = `${md5(body)}${extname(name)}`;
      shared.set(print, { name: print, body });
      moved.set(name, `/shared/${print}`);
    } else {
      own.push(file);
    }
  }
  return {
    shared: [...shared.values()],
    own: own.map(({ name, body }) => {
      const code = texts.get(name);
      if (!code?.includes(base)) return { name, body };
      const pointed = code.replace(address, (old, target) => moved.get(target) ?? old);
      return { name, body: Buffer.from(pointed) };
    }),
  };
}

/**
 * Packs files into bundles as cloudflare/publish.js reads them: a line of JSON, then the contents.
 * More files in one would take the publisher longer than the free plan lets it work on a request.
 */
export function bundles(files, maxFiles = 50, maxBytes = 5_000_000) {
  const groups = [];
  // The first file starts the first group.
  let bytes = Infinity;
  for (const file of files) {
    bytes += file.body.length;
    if (bytes > maxBytes || groups.at(-1).length === maxFiles) {
      groups.push([]);
      bytes = file.body.length;
    }
    groups.at(-1).push(file);
  }
  return groups.map((group) => {
    const names = JSON.stringify(group.map(({ name, body }) => [name, body.length]));
    return Buffer.concat([Buffer.from(`${names}\n`), ...group.map(({ body }) => body)]);
  });
}
