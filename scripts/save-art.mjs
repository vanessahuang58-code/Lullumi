// Renders an SVG drawing to a PNG file, for the scripts that draw Lullumi's art.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Draws `body`, which may use what's in `defs`, on a clear `w` by `h` picture. */
export function savePng(file, w, h, defs, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>`;
  writeFileSync(file, new Resvg(svg).render().asPng());
}

/** The folder `name` in assets/brand, made if it's missing. */
export function brandFolder(name) {
  const folder = join(dirname(fileURLToPath(import.meta.url)), '../assets/brand', name);
  mkdirSync(folder, { recursive: true });
  return folder;
}
