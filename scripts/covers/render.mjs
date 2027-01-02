// Paints the cover of every story without painted pages to assets/covers/<id>.webp
// and lists them in src/stories/coverArt.ts. Never edit either by hand: change the drawings or
// specs here, then run `node scripts/covers/render.mjs`.
// To try a few: node scripts/covers/render.mjs <id ...> --out /tmp/covers --sheet /tmp/sheet.png
// Chromium draws each SVG and saves it as WebP.
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { scanPainted } from '../painted-pages.mjs';
import { cover } from './compose.mjs';
import { listCovers } from './list.mjs';
import { openPainter } from './paint.mjs';
import { specs } from './specs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return undefined;
  const [, value] = args.splice(i, 2);
  return value;
};
const preview = flag('--out');
const out = preview ?? join(root, 'assets/covers');
const sheet = flag('--sheet');
const all = Object.keys(specs);
const painted = scanPainted(root);
// A painted book uses its first page as the cover. Its spec stays, because the
// other covers' children are picked by their place in the list.
const drawn = all.filter((id) => !(id in painted));
const ids = args.length ? args : drawn;
mkdirSync(out, { recursive: true });

const painter = await openPainter();
const { page } = painter;
for (const id of ids) {
  if (!specs[id]) throw new Error(`No cover spec for ${id}`);
  await painter.paint(cover(id, specs[id], all.indexOf(id)), join(out, `${id}.webp`));
}
if (sheet) {
  const cells = ids
    .map(
      (id) =>
        `<figure><img src="data:image/webp;base64,${readFileSync(join(out, `${id}.webp`)).toString('base64')}"><figcaption>${id}</figcaption></figure>`,
    )
    .join('');
  const small = ids.length > 12;
  const cols = Math.min(small ? 6 : 4, ids.length);
  const cw = small ? 200 : 300;
  await page.setViewportSize({ width: cols * (cw + 10) + 20, height: 400 });
  await page.setContent(
    `<html><body style="margin:10px;background:#1b1748;font:13px sans-serif;color:#fff6e3;display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px">${cells}<style>figure{margin:0}img{width:${cw}px;height:${(cw * 4) / 3}px;border-radius:14px;display:block}figcaption{padding:4px 2px}</style></body></html>`,
  );
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: sheet, fullPage: true });
}
await painter.close();
// Only a full run into assets/covers rewrites the list the app imports.
if (!args.length && !preview) listCovers(root);
console.log(`Painted ${ids.length} covers into ${out}`);
