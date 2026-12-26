// Draws the vine that climbs the sides of every pane. Run `node scripts/vine-column.mjs`
// after changing it; never edit what it writes in assets/brand/vine by hand:
//   stem.png  a stretch of vine whose top and bottom meet, so any number stack up
//   tip.png   the curling end that goes on top; turned upside down, it ends the bottom too
// src/ui/VineColumn.tsx puts them together at a third of this size.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { blossom, leaf, lerp, path, ribbon, shapeDefs, spiral, stroke } from './shapes.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '../assets/brand/vine');
mkdirSync(out, { recursive: true });

const wide = 156;
const stemTall = 1080;
const tipTall = 330;
const thick = 13;

/** Where the vine's middle is at height `y`: two gentle waves to each stretch. */
const sway = (y) => wide / 2 + Math.sin((y / stemTall) * 4 * Math.PI) * 15;

const climb = (from, to, n = 60) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const y = lerp(from, to, i / n);
    return [sway(y), y];
  });

function save(name, tall, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}"><defs>${shapeDefs}</defs>${body}</svg>`;
  writeFileSync(join(out, `${name}.png`), new Resvg(svg).render().asPng());
}

/** The vine along `points`, lit from the left. */
const stem = (points, width) =>
  ribbon(points, width, '#4f9f74') +
  ribbon(
    points.map(([x, y]) => [x - 1.6, y]),
    (u) => width(u) * 0.62,
    '#7cc48a',
  ) +
  stroke(path(points.slice(0, -4).map(([x, y]) => [x - 3, y])), 2.2, '#c9efae', 0.8);

/** One leaf reaching to `side` (1 is right) and up. */
const leafAt = (y, side, size, tone) => leaf(sway(y), y, side > 0 ? -38 : -142, size, tone);

const leaves = [
  [90, 1, 0.42, 'leaf'],
  [215, -1, 0.44, 'lime'],
  [350, 1, 0.38, 'lime'],
  [480, -1, 0.42, 'leaf'],
  [620, 1, 0.44, 'leaf'],
  [745, -1, 0.38, 'leaf'],
  [885, 1, 0.42, 'lime'],
  [1010, -1, 0.42, 'leaf'],
];
save(
  'stem',
  stemTall,
  // The ends run past the edges, so they meet the next stretch at full width.
  stem(climb(-20, stemTall + 20, 120), () => thick) +
    leaves.map((l) => leafAt(...l)).join('') +
    blossom(sway(282), 282, 17, 0.3, '#fff4f7') +
    blossom(sway(815), 815, 17, 0.8, '#ffc3d3'),
);

const curlY = -tipTall + 100;
const curl = spiral(sway(curlY) + 24, curlY, 24, Math.PI, 1, 1.4);
const end = [...climb(20, curlY, 40), ...curl.slice(1)];
save(
  'tip',
  tipTall,
  `<g transform="translate(0 ${tipTall})">${stem(end, (u) => lerp(thick, 4, u))}
    ${leafAt(-60, 1, 0.4, 'lime')}${leafAt(-150, -1, 0.42, 'leaf')}${blossom(sway(-105), -105, 16, 0.5, '#fff4f7')}</g>`,
);
