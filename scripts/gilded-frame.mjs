// Draws the gold frame round the app's panes. Run `node scripts/gilded-frame.mjs`
// after changing it; never edit what it writes in assets/brand/frame by hand:
//   corner.png   the top left corner: gold scrolls with a vine twined through them.
//                The app mirrors it into the other three.
//   crest.png    the star and leaves at the middle of the top
//   twinkle.png  one glint of light
// src/ui/GildedFrame.tsx shows them at about a third of this size, so they stay sharp on phones.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { blossom, ink, inkDefs, leaf, lerp, ribbon, spiral, star, twinkle } from './ink.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '../assets/brand/frame');
mkdirSync(out, { recursive: true });

function save(name, w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${inkDefs}
    <linearGradient id="gilt" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="84" spreadMethod="reflect"><stop offset="0" stop-color="#fff6cf"/><stop offset=".35" stop-color="#f7cd6b"/><stop offset=".7" stop-color="#dd9a3c"/><stop offset="1" stop-color="#b06f26"/></linearGradient>
    <radialGradient id="light"><stop offset="0" stop-color="#fff6d0"/><stop offset=".3" stop-color="#ffe59a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd772" stop-opacity="0"/></radialGradient></defs>${body}</svg>`;
  writeFileSync(join(out, `${name}.png`), new Resvg(svg).render().asPng());
}

/** The middle of the frame's rail, from the edge of the drawing. */
const rail = 46;
const size = 420;

/** A gold scroll along the top rail from `x0` to `x1`, winding up at its end toward `side` (1 is inward). */
function scroll(x0, x1, r, side, width) {
  const run = Array.from({ length: 24 }, (_, i) => {
    const u = i / 24;
    return [lerp(x0, x1, u), rail - side * Math.sin(u * Math.PI) * r * 0.34];
  });
  const curl = spiral(x1, rail + side * r, r, (-side * Math.PI) / 2, side, 1.55);
  const [ex, ey] = curl.at(-1);
  return `${ribbon([...run, ...curl], (u) => Math.max(3, width * Math.sin(Math.PI * Math.min(1, 0.14 + u * 0.86)) ** 0.7), 'url(#gilt)', 3)}
    <circle cx="${ex}" cy="${ey}" r="${r * 0.2}" fill="url(#gilt)" stroke="${ink}" stroke-width="2.6"/>`;
}

/** The vine that winds over and under the rail, thinner as it goes. */
const winding = (length) =>
  Array.from({ length: 70 }, (_, i) => {
    const u = i / 69;
    return [70 + u * length, rail + Math.sin(u * 15 + 0.6) * lerp(19, 8, u)];
  });

/** Everything along the top rail; flipped over the diagonal it also makes the side. */
const arm = `
  ${leaf(196, 30, -34, 0.36, 'leaf')}
  ${leaf(320, 40, 24, 0.27, 'lime')}
  ${ribbon(winding(320), (u) => lerp(11, 4, u), '#6fb56a', 2.6)}
  ${scroll(84, 176, 25, 1, 17)}
  ${scroll(176, 282, 16, -1, 12)}
  ${leaf(118, 26, -20, 0.38, 'lime')}
  ${leaf(238, 58, 30, 0.36, 'leaf')}
  ${leaf(352, 40, -26, 0.24, 'leaf')}
  ${blossom(292, 50, 15, 0.4, '#ffc3d3')}`;

save(
  'corner',
  size,
  size,
  `<circle cx="70" cy="70" r="70" fill="url(#light)" opacity=".75"/>
   ${arm}<g transform="matrix(0 1 1 0 0 0)">${arm}</g>
   ${leaf(92, 92, 45, 0.3, 'lime')}
   ${blossom(108, 40, 17, 0.2, '#fff4f7')}${blossom(40, 108, 17, 0.9, '#ffc3d3')}
   ${star(62, 62, 40, -0.32)}`,
);

save(
  'crest',
  420,
  120,
  `<circle cx="210" cy="56" r="56" fill="url(#light)" opacity=".8"/>
   ${[1, -1]
     .map(
       (side) => `<g transform="translate(210 14) scale(${side} 1)">
     ${leaf(60, 40, -24, 0.42, 'leaf')}${leaf(64, 56, 22, 0.36, 'lime')}
     <g transform="translate(-60 0)">${scroll(80, 168, 17, 1, 14)}</g>
     ${leaf(30, 60, 58, 0.26, 'leaf')}</g>`,
     )
     .join('')}
   ${star(210, 54, 38)}`,
);

save(
  'twinkle',
  90,
  90,
  `<circle cx="45" cy="45" r="30" fill="url(#light)"/>${twinkle(45, 45, 42, '#fffbe6')}`,
);
