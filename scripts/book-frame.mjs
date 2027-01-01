// Draws the frame round an open book's pages. Run `node scripts/book-frame.mjs` after
// changing it; never edit what it writes in assets/brand/book-frame by hand:
//   <look>.png  two thin strands twining round a corner, with a few curls and leaves
//               and one small star, fading out along both edges. src/reader/BookFrame.tsx
//               mirrors it into all four corners and joins them with a thin line.
import { join } from 'node:path';

import { brandFolder, savePng } from './save-art.mjs';
import { along, f, lerp, path, ribbon, spiral, star, stroke } from './shapes.mjs';

const size = 560;
/** How far in the frame's line runs, and how round its corner is. */
const inset = 54;
const bend = 74;
const straight = size - inset - bend;
const turn = (Math.PI / 2) * bend;

/** One for each `frame` in src/reader/bookTones.ts. */
const looks = {
  gold: {
    dark: '#b98a45',
    base: '#d9ae66',
    light: '#fff0c4',
    leaf: ['#7fae8c', '#b9d7ac'],
    star: ['#ffeeb5', '#f0bd5c', '#cf9440'],
  },
  silver: {
    dark: '#8f95c4',
    base: '#b9bfe2',
    light: '#ffffff',
    leaf: ['#a9b2dc', '#dfe3f7'],
    star: ['#ffffff', '#cdd2ef', '#a2a8d4'],
  },
  rose: {
    dark: '#b9697f',
    base: '#e0a0ae',
    light: '#fff0ee',
    leaf: ['#e3a3b4', '#f7d5d9'],
    star: ['#fff1ea', '#f0b9bd', '#cf8296'],
  },
  leaf: {
    dark: '#6f9450',
    base: '#a5bf76',
    light: '#f4f8cf',
    leaf: ['#5f9d6a', '#b4d69a'],
    star: ['#ffeeb5', '#f0bd5c', '#cf9440'],
  },
  sky: {
    dark: '#5f86bd',
    base: '#94b6de',
    light: '#f2faff',
    leaf: ['#7fa9d8', '#cfe3f5'],
    star: ['#ffeeb5', '#f0bd5c', '#cf9440'],
  },
};

/** The frame's line, from the foot of the side (0) round the corner to the end of the top (1). */
function spine(t) {
  const d = t * (straight * 2 + turn);
  if (d < straight) return { x: inset, y: size - d, a: -Math.PI / 2 };
  if (d > straight + turn) return { x: inset + bend + (d - straight - turn), y: inset, a: 0 };
  const a = Math.PI + (d - straight) / bend;
  const c = inset + bend;
  return { x: c + Math.cos(a) * bend, y: c + Math.sin(a) * bend, a: a + Math.PI / 2 };
}
/** A point `off` from the line, toward the outside. */
function beside(t, off) {
  const { x, y, a } = spine(t);
  return [x + Math.sin(a) * off, y - Math.cos(a) * off];
}

for (const [name, tone] of Object.entries(looks)) {
  const vine = (points, width) =>
    ribbon(points, width, tone.dark) +
    ribbon(points, (u) => width(u) * 0.66, tone.base) +
    stroke(path(points.slice(3, -3)), 1.6, tone.light, 0.85);

  /** One strand, weaving from side to side of the line. */
  const strand = (phase, sway, wide) =>
    vine(
      along(150, (u) => beside(u, Math.sin((u - 0.5) * Math.PI * 7 + phase) * sway)),
      () => wide,
    );

  /** A curl leaving the line toward the page's middle, `on` 1 along the top's way, -1 back. */
  const curl = (t, r, on, side = -1, turns = 1.35) => {
    const [x, y] = beside(t, 0);
    const a = spine(t).a + (on > 0 ? 0 : Math.PI);
    const spin = -side * on;
    const ahead = r * 1.5;
    const [fx, fy] = [x + Math.cos(a) * ahead, y + Math.sin(a) * ahead];
    const toMiddle = a + (spin * Math.PI) / 2;
    const wound = spiral(
      fx + Math.cos(toMiddle) * r,
      fy + Math.sin(toMiddle) * r,
      r * 0.95,
      a - (spin * Math.PI) / 2,
      spin,
      turns,
    );
    return vine(
      [...along(12, (u) => [lerp(x, fx, u), lerp(y, fy, u)]), ...wound],
      (u) => lerp(6.5, 3, u) * Math.min(1, u * 8 + 0.05),
    );
  };

  const leaf = (t, off, deg, s) => {
    const [x, y] = beside(t, off);
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((spine(t).a * 180) / Math.PI + deg)}) scale(${s})">
      <path d="M0 0 C10 -24 40 -28 66 -3 C42 20 12 20 0 0Z" fill="url(#leaf)"/>
      <path d="M0 0 C22 -4 44 -5 66 -3 C42 20 12 20 0 0Z" fill="${tone.dark}" opacity=".22"/>
      ${stroke('M3 0 C22 -4 42 -5 58 -3', 1.8, '#fff', 0.7)}</g>`;
  };

  const art = `
    ${leaf(0.365, 2, -142, 0.66)}${leaf(0.635, 2, -38, 0.66)}
    ${leaf(0.315, -2, 142, 0.5)}${leaf(0.685, -2, 38, 0.5)}
    ${strand(0, 6.5, 6)}${strand(Math.PI, 6.5, 6)}
    ${curl(0.43, 21, -1)}${curl(0.57, 21, 1)}
    ${curl(0.235, 14, -1)}${curl(0.765, 14, 1)}
    ${star(75, 75, 29, -Math.PI / 4)}`;
  const defs = `
    <linearGradient id="gold" x1="0" y1="0" x2=".7" y2="1">${tone.star.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join('')}</linearGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2=".4"><stop stop-color="${tone.leaf[0]}"/><stop offset="1" stop-color="${tone.leaf[1]}"/></linearGradient>
    <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="54" cy="54" r="500"><stop offset=".42" stop-color="#fff"/><stop offset=".98" stop-color="#000"/></radialGradient>
    <mask id="melt" maskUnits="userSpaceOnUse" x="0" y="0" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="url(#fade)"/></mask>`;
  savePng(
    join(brandFolder('book-frame'), `${name}.png`),
    size,
    size,
    defs,
    `<g mask="url(#melt)">${art}</g>`,
  );
}
