// Draws the sleepy moon, the smiling sun and the little cloud on the home page's two
// tiles. Run `node scripts/times-of-day.mjs` after changing it; never edit what it
// writes in assets/brand/times by hand.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { stroke } from './shapes.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '../assets/brand/times');
mkdirSync(out, { recursive: true });

const face = '#8a4a2c';
const defs = `
  <radialGradient id="moon" cx=".32" cy=".3" r=".9"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe08c"/><stop offset="1" stop-color="#f3ae4e"/></radialGradient>
  <radialGradient id="sun" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff7c4"/><stop offset=".55" stop-color="#ffd75e"/><stop offset="1" stop-color="#ffab3d"/></radialGradient>
  <linearGradient id="ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb43f"/><stop offset="1" stop-color="#ffdf74"/></linearGradient>
  <radialGradient id="halo"><stop offset=".45" stop-color="#fff2b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient>
  <linearGradient id="puff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f6f4ff"/><stop offset="1" stop-color="#cfd3f7"/></linearGradient>
  <radialGradient id="blush"><stop offset="0" stop-color="#ff8f8f" stop-opacity=".75"/><stop offset="1" stop-color="#ff8f8f" stop-opacity="0"/></radialGradient>
  <filter id="shine" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
  <mask id="crescent"><rect width="300" height="300" fill="#fff"/><circle cx="212" cy="112" r="88" fill="#000"/></mask>`;

function save(name, w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>`;
  writeFileSync(join(out, `${name}.png`), new Resvg(svg).render().asPng());
}

const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="url(#blush)"/>`;

save(
  'moon',
  300,
  300,
  `<g filter="url(#shine)"><circle cx="142" cy="154" r="118" fill="#fff2b0" opacity=".8" mask="url(#crescent)"/></g>
  <circle cx="142" cy="154" r="112" fill="url(#moon)" mask="url(#crescent)"/>
  <circle cx="82" cy="98" r="7" fill="#eda94c" opacity=".35"/><circle cx="196" cy="240" r="8" fill="#eda94c" opacity=".35"/>
  <g transform="rotate(24 92 186)">
    ${stroke('M52 180 q13 14 26 0', 6.5, face)}${stroke('M102 180 q13 14 26 0', 6.5, face)}
    ${stroke('M80 203 q10 11 20 0', 5.5, face)}
    ${blush(50, 201)}${blush(130, 201)}
  </g>`,
);

const rays = Array.from({ length: 12 }, (_, i) => {
  const long = i % 2 ? 26 : 38;
  return `<path d="M137 ${62} Q150 ${62 - long * 1.9} 163 62 Q150 70 137 62Z" fill="url(#ray)" stroke="url(#ray)" stroke-width="8" stroke-linejoin="round" transform="rotate(${i * 30} 150 150)"/>`;
}).join('');
save(
  'sun',
  300,
  300,
  `<circle cx="150" cy="150" r="148" fill="url(#halo)" opacity=".7"/>${rays}
  <circle cx="150" cy="150" r="82" fill="url(#sun)"/>
  <ellipse cx="124" cy="140" rx="8.5" ry="11.5" fill="${face}"/><ellipse cx="176" cy="140" rx="8.5" ry="11.5" fill="${face}"/>
  <circle cx="127" cy="136" r="3.4" fill="#fff"/><circle cx="179" cy="136" r="3.4" fill="#fff"/>
  <path d="M126 164 Q150 170 174 164 Q170 194 150 194 Q130 194 126 164Z" fill="${face}"/><path d="M137 187 Q150 176 163 187 Q157 194 150 194 Q143 194 137 187Z" fill="#ff8d8d"/>
  ${blush(102, 164)}${blush(198, 164)}`,
);

save(
  'cloud',
  240,
  140,
  `<g fill="url(#puff)"><path d="M52 128 A34 34 0 0 1 46 61 A46 46 0 0 1 128 38 A38 38 0 0 1 186 66 A32 32 0 0 1 190 128Z"/></g>
  <ellipse cx="92" cy="50" rx="26" ry="14" fill="#fff" opacity=".8"/>`,
);
