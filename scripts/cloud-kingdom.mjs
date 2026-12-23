// Draws the daytime world behind the app: castles above the clouds and a giant
// beanstalk. `scripts/sky.py` runs it, adds the paint texture and saves the
// pictures the app uses, so run that one.
//
//   node scripts/cloud-kingdom.mjs <folder>   writes day.png and day-tall.png there
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  blossom,
  f,
  ink,
  inkDefs,
  leaf,
  lerp,
  path,
  ribbon,
  seeded,
  spiral,
  star,
  stroke,
  twinkle,
} from './ink.mjs';

/** Light, middle and shaded color of each kind of cloud. */
const cloudTones = {
  puff: ['#ffffff', '#fbf0f8', '#d9c6ec'],
  peach: ['#fffaf2', '#ffe4da', '#f4b3b4'],
  haze: ['#f4f8ff', '#dbe5fb', '#b9c8f0'],
};

const arc = (x, y, r, from, to) =>
  path(
    Array.from({ length: 24 }, (_, i) => {
      const a = lerp(from, to, i / 23);
      return [x + Math.cos(a) * r, y + Math.sin(a) * r];
    }),
  );

let masses = 0;

/**
 * One cloud made of puffs, `[x, y, r]` each: a single ink edge round them all,
 * soft shading inside, and a few edges that wind into curls like the galaxy's clouds.
 */
function cloud(puffs, tone, seed, { line = 3, curls = 0.13 } = {}) {
  const random = seeded(seed);
  const id = `mass${masses++}`;
  const top = Math.min(...puffs.map(([, y, r]) => y - r));
  const bottom = Math.max(...puffs.map(([, y, r]) => y + r));
  const [light, middle, dark] = cloudTones[tone];
  const round = (extra) =>
    puffs.map(([x, y, r]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r + extra)}"/>`).join('');
  const shades = puffs
    .map(
      ([x, y, r]) =>
        `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#under-${tone})"/><ellipse cx="${f(x - r * 0.2)}" cy="${f(y - r * 0.42)}" rx="${f(r * 0.62)}" ry="${f(r * 0.44)}" fill="url(#shine)"/>`,
    )
    .join('');
  const lines = puffs
    .map(([x, y, r]) => {
      const way = random() < 0.5 ? 1 : -1;
      if (r > 30 && random() < curls) {
        // The puff's own edge, winding in on itself.
        const start = way > 0 ? -Math.PI * 0.95 : -Math.PI * 0.05;
        return stroke(path(spiral(x, y, r * 0.97, start, way, 1.9)), line * 0.85, ink, 0.8);
      }
      const from = -Math.PI * random(0.5, 0.95);
      const mark = stroke(arc(x, y, r * 0.97, from, from + random(0.5, 1.1)), line * 0.8, ink, 0.5);
      const glint = stroke(
        arc(x, y, r * 0.84, -Math.PI * 0.82, -Math.PI * 0.55),
        line * 1.5,
        '#fff',
        0.9,
      );
      return mark + glint;
    })
    .join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(bottom)}"><stop offset="0" stop-color="${light}"/><stop offset=".5" stop-color="${middle}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <clipPath id="${id}-edge">${round(0)}</clipPath>
    <g fill="${ink}">${round(line)}</g><g fill="url(#${id})">${round(0)}</g>
    <g clip-path="url(#${id}-edge)">${shades}${lines}</g>`;
}

/** A heap of cloud with a wide foot and a bumpy top, its foot's middle on (x, y). */
function heap(x, y, w, h, tone, seed, options) {
  const random = seeded(seed);
  const puffs = [];
  const n = Math.max(5, Math.round(w / (h * 0.5)));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const hill = Math.sin(Math.PI * u) ** 0.7 * random(0.72, 1.05);
    const r = h * lerp(0.22, 0.42, hill) * random(0.85, 1.2);
    puffs.push([x + (u - 0.5) * w, y - h * hill * 0.72 + r * 0.4, r]);
  }
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    puffs.push([x + (u - 0.5) * w * 0.9, y - h * 0.08, h * random(0.3, 0.42)]);
  }
  return cloud(puffs, tone, seed + 1, options);
}

/** Heaps side by side from `x0` to `x1`, higher ones behind, with cloud right down to `floor`. */
function bank(x0, x1, top, h, floor, tone, seed, options) {
  const random = seeded(seed);
  const heaps = [];
  for (let row = 0; top(0) + row * h * 0.8 < floor + h * 0.6; row++)
    for (let x = x0 + (row % 2) * h * 0.9; x < x1 + h; x += h * random(1.9, 2.6)) {
      const u = Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
      const y = top(u) + h + row * h * 0.8 + random(-0.12, 0.12) * h;
      heaps.push([
        y,
        heap(
          x,
          y,
          h * random(2.8, 3.8),
          h * random(0.85, 1.2),
          tone,
          seed + heaps.length * 13 + 5,
          options,
        ),
      ]);
    }
  return heaps
    .sort((a, b) => a[0] - b[0])
    .map(([, drawn]) => drawn)
    .join('');
}

const windowAt = (x, y, w, h) =>
  `<path d="M${f(x - w / 2)} ${f(y)} V${f(y - h * 0.55)} Q${f(x - w / 2)} ${f(y - h)} ${f(x)} ${f(y - h * 1.08)} Q${f(x + w / 2)} ${f(y - h)} ${f(x + w / 2)} ${f(y - h * 0.55)} V${f(y)}Z" fill="url(#lit)" stroke="${ink}" stroke-width="2.4"/>
   <path d="M${f(x)} ${f(y)} V${f(y - h)} M${f(x - w / 2)} ${f(y - h * 0.45)} H${f(x + w / 2)}" stroke="${ink}" stroke-width="1.5"/>
   <path d="M${f(x - w * 0.72)} ${f(y + 1)} H${f(x + w * 0.72)}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;

/** A round tower standing on (x, y), with a pointed roof, windows, a gold ball and a flag. */
function tower(
  x,
  y,
  w,
  h,
  { roof = 'rose', tall = 1.5, windows = 1, flag = '#f7b955', seed = 3 } = {},
) {
  const random = seeded(seed * 7919);
  const top = y - h;
  const half = w / 2;
  const eave = half * 1.34;
  const peak = top - w * tall;
  const dip = w * 0.13;
  let stones = '';
  for (let sy = top + w * 0.5; sy < y - 8; sy += w * 0.2) {
    const sx = x + random(-0.34, 0.3) * w;
    stones += `M${f(sx)} ${f(sy)} q${f(w * 0.06)} ${f(w * 0.02)} ${f(w * 0.13)} 0 `;
  }
  let tiles = '';
  for (let row = 1; row < 6; row++) {
    const u = row / 6;
    const ty = lerp(peak, top, u);
    const reach = eave * u ** 1.15;
    const count = row + 1;
    tiles += `M${f(x - reach)} ${f(ty)} `;
    for (let i = 0; i < count; i++)
      tiles += `q${f(reach / count)} ${f(w * 0.12)} ${f((2 * reach) / count)} 0 `;
  }
  const lights = Array.from({ length: windows }, (_, i) =>
    windowAt(x + (i % 2 ? w * 0.1 : -w * 0.06), top + w * (0.95 + i * 1.05), w * 0.27, w * 0.46),
  ).join('');
  return `
    <path d="M${f(x)} ${f(peak)} V${f(peak - w * 0.62)}" stroke="${ink}" stroke-width="3"/>
    <path d="M${f(x)} ${f(peak - w * 0.62)} q${f(w * 0.22)} ${f(-w * 0.1)} ${f(w * 0.36)} ${f(w * 0.04)} t${f(w * 0.3)} ${f(w * 0.04)} l${f(-w * 0.14)} ${f(w * 0.13)} l${f(w * 0.1)} ${f(w * 0.13)} q${f(-w * 0.2)} ${f(w * 0.05)} ${f(-w * 0.34)} ${f(-w * 0.02)} t${f(-w * 0.28)} ${f(-w * 0.02)}Z" fill="${flag}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M${f(x - half)} ${f(top)} V${f(y)} Q${f(x)} ${f(y + dip)} ${f(x + half)} ${f(y)} V${f(top)}Z" fill="url(#stone)" stroke="${ink}" stroke-width="3"/>
    <path d="M${f(x + half * 0.42)} ${f(top)} V${f(y + dip * 0.4)} L${f(x + half - 1.5)} ${f(y)} V${f(top)}Z" fill="#8d74b8" opacity=".26"/>
    ${stroke(stones, 2, ink, 0.4)}
    ${lights}
    <path d="M${f(x)} ${f(peak)} C${f(x + half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x + half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x + eave)} ${f(top)} Q${f(x)} ${f(top + dip * 2.2)} ${f(x - eave)} ${f(top)} C${f(x - half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x - half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x)} ${f(peak)}Z" fill="url(#${roof})" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    <clipPath id="roof-${f(x)}-${f(y)}-${f(w)}"><path d="M${f(x)} ${f(peak)} C${f(x + half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x + half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x + eave)} ${f(top)} Q${f(x)} ${f(top + dip * 2.2)} ${f(x - eave)} ${f(top)} C${f(x - half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x - half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x)} ${f(peak)}Z"/></clipPath>
    <g clip-path="url(#roof-${f(x)}-${f(y)}-${f(w)})">${stroke(tiles, 1.8, ink, 0.45)}<path d="M${f(x)} ${f(peak)} L${f(x - eave * 0.62)} ${f(top + 6)} L${f(x - eave * 0.36)} ${f(top + 9)}Z" fill="#fff" opacity=".34"/></g>
    <circle cx="${f(x)}" cy="${f(peak - 2)}" r="${f(w * 0.075 + 1.5)}" fill="url(#gold)" stroke="${ink}" stroke-width="2.2"/>`;
}

/** A castle wall with teeth along the top. */
function wall(x, y, w, h, tooth) {
  const n = Math.round(w / (tooth * 2));
  const step = w / n;
  let d = `M${f(x)} ${f(y)} V${f(y - h)} `;
  for (let i = 0; i < n; i++)
    d += `h${f(step * 0.55)} v${f(tooth * 0.8)} h${f(step * 0.45)} v${f(-tooth * 0.8)} `;
  return `<path d="${d} V${f(y)}Z" fill="url(#stone)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
}

function gate(x, y, w, h) {
  const arch = `M${f(x - w / 2)} ${f(y)} V${f(y - h * 0.5)} A${f(w / 2)} ${f(h * 0.5)} 0 0 1 ${f(x + w / 2)} ${f(y - h * 0.5)} V${f(y)}Z`;
  return `<path d="${arch}" fill="#b9805a" stroke="${ink}" stroke-width="3"/>
    ${stroke(`M${f(x)} ${f(y)} V${f(y - h)} M${f(x - w * 0.25)} ${f(y)} V${f(y - h * 0.9)} M${f(x + w * 0.25)} ${f(y)} V${f(y - h * 0.9)}`, 2, ink, 0.6)}
    <path d="M${f(x - w * 0.66)} ${f(y)} V${f(y - h * 0.5)} A${f(w * 0.66)} ${f(h * 0.62)} 0 0 1 ${f(x + w * 0.66)} ${f(y - h * 0.5)} V${f(y)}" fill="none" stroke="url(#gold)" stroke-width="6"/>
    <circle cx="${f(x + w * 0.1)}" cy="${f(y - h * 0.4)}" r="3.4" fill="url(#gold)" stroke="${ink}" stroke-width="1.6"/>`;
}

/** The great castle: its middle stands on (0, 0) and it is about 470 wide and 620 tall. */
const castle = `
  ${tower(-88, -60, 62, 250, { roof: 'sky', windows: 2, seed: 4, flag: '#f79fb5' })}
  ${tower(96, -60, 58, 300, { roof: 'plum', windows: 2, seed: 5 })}
  ${tower(6, -80, 96, 300, { roof: 'rose', tall: 1.7, windows: 2, seed: 6 })}
  ${wall(-120, 0, 250, 150, 15)}
  ${tower(-168, 6, 70, 190, { roof: 'rose', windows: 1, seed: 7 })}
  ${tower(172, 6, 74, 170, { roof: 'sky', windows: 1, seed: 8, flag: '#f79fb5' })}
  ${tower(-58, 6, 46, 172, { roof: 'plum', tall: 1.4, windows: 1, seed: 9, flag: '#8fd3c8' })}
  ${tower(74, 6, 46, 172, { roof: 'plum', tall: 1.4, windows: 1, seed: 10, flag: '#8fd3c8' })}
  ${gate(8, 6, 58, 96)}
  ${tower(228, 20, 44, 96, { roof: 'rose', tall: 1.3, windows: 1, seed: 12 })}
  ${tower(-222, 20, 42, 104, { roof: 'plum', tall: 1.3, windows: 1, seed: 11 })}`;

/** A small castle for far away. */
const cottageCastle = `
  ${tower(-46, 0, 40, 96, { roof: 'plum', seed: 21 })}
  ${tower(44, 0, 38, 84, { roof: 'sky', seed: 22, flag: '#f79fb5' })}
  ${wall(-36, 4, 72, 62, 9)}
  ${tower(0, 0, 50, 134, { roof: 'rose', windows: 1, seed: 23 })}
  ${gate(0, 6, 26, 40)}`;

/**
 * The giant beanstalk: three stems twisting round each other along `spine(u)`,
 * from its foot (0) to its top (1), with leaves, curling tendrils and flowers.
 */
function beanstalk(spine, thick, twists, seed, { leaves = 14, size = 1 } = {}) {
  const random = seeded(seed);
  const at = (u, off = 0) => {
    const [x, y] = spine(u);
    const [nx, ny] = spine(u + 0.004);
    const len = Math.hypot(nx - x, ny - y) || 1;
    return [x + (-(ny - y) / len) * off, y + ((nx - x) / len) * off];
  };
  const heading = (u) => {
    const [x, y] = spine(u);
    const [nx, ny] = spine(u + 0.004);
    return Math.atan2(ny - y, nx - x);
  };
  const taper = (u) => lerp(1, 0.5, u);
  // Each stem in short pieces, so pieces in front can cover the ones behind.
  const pieces = [];
  const cut = Math.round(twists * 16);
  for (let stem = 0; stem < 3; stem++)
    for (let i = 0; i < cut; i++) {
      const phase = (u) => u * twists * 2 * Math.PI + (stem * 2 * Math.PI) / 3;
      const points = Array.from({ length: 9 }, (_, k) => {
        const u = Math.min(1, (i + (k / 8) * 1.3) / cut);
        return at(u, Math.sin(phase(u)) * thick * 0.52 * taper(u));
      });
      const u = (i + 0.5) / cut;
      pieces.push({ depth: Math.cos(phase(u)), points, u, stem });
    }
  pieces.sort((a, b) => a.depth - b.depth);
  const stems = pieces
    .map(({ points, u, stem, depth }) => {
      const w = thick * 0.56 * taper(u);
      const d = path(points);
      const tone = ['#6fb56a', '#8cc873', '#57a37a'][stem];
      return `${stroke(d, w + 6, ink, 1, 'butt')}${stroke(d, w, tone, 1, 'butt')}
        <g opacity="${depth < 0 ? 0.35 : 0}">${stroke(d, w, '#1f5a62', 1, 'butt')}</g>
        ${depth > 0 ? stroke(path(points.map(([x, y]) => [x - w * 0.2, y - w * 0.12])), w * 0.16, '#e2f5b4', 0.7, 'butt') : ''}`;
    })
    .join('');
  let behind = '';
  let front = '';
  for (let i = 0; i < leaves; i++) {
    const u = lerp(0.05, 0.98, (i + random(0.1, 0.6)) / leaves);
    const side = i % 2 ? 1 : -1;
    const [x, y] = at(u, side * thick * 0.55 * taper(u));
    const s = size * random(0.72, 1.12) * lerp(1.05, 0.8, u);
    const deg = (heading(u) * 180) / Math.PI + side * random(48, 84);
    const drawn = leaf(x, y, deg, s, random() < 0.6 ? 'leaf' : 'lime');
    if (random() < 0.45) front += drawn;
    else behind += drawn;
    if (i % 3 !== 1) {
      const r = 26 * size * random(0.8, 1.2);
      const [tx, ty] = at(u + 0.03, -side * thick * 0.5 * taper(u));
      const out = heading(u) - side * 1.1;
      const [ex, ey] = [tx + Math.cos(out) * r * 2.3, ty + Math.sin(out) * r * 2.3];
      const curl = spiral(ex, ey, r, out + Math.PI, side, 1.6);
      const run = Array.from({ length: 10 }, (_, k) => [
        lerp(tx, curl[0][0], k / 10),
        lerp(ty, curl[0][1], k / 10) + Math.sin((k / 10) * Math.PI) * -6,
      ]);
      behind += ribbon([...run, ...curl], (t) => lerp(9, 3, t) * size, '#8cc873', 2.4);
    }
    if (i % 3 === 0) {
      const [bx, by] = at(u + 0.035, side * thick * 0.3);
      front += blossom(bx, by, 19 * size, random(0, 1), i % 2 ? '#fff4f7' : '#ffc3d3');
    }
  }
  return behind + stems + front;
}

/** A thin vine along `points` with small leaves and a few flowers. */
function vine(points, seed, { size = 0.3, gap = 5 } = {}) {
  const random = seeded(seed);
  let leaves = '';
  for (let i = 2; i < points.length - 1; i += gap) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const side = (i / gap) % 2 < 1 ? 1 : -1;
    const deg = (Math.atan2(ny - y, nx - x) * 180) / Math.PI + side * random(40, 80);
    leaves += leaf(x, y, deg, size * random(0.8, 1.25), random() < 0.5 ? 'leaf' : 'lime');
    if (random() < 0.3)
      leaves += blossom(x, y, 34 * size, random(0, 1), random() < 0.5 ? '#fff4f7' : '#ffb7cb');
  }
  return ribbon(points, (u) => lerp(26, 9, u) * size, '#6fb56a', 2.2) + leaves;
}
const along = (n, at) => Array.from({ length: n + 1 }, (_, i) => at(i / n));

/** Vines twining up the castle's towers and hanging over its wall. */
const ivy = `
  ${vine(
    along(44, (u) => [6 + Math.sin(u * 13 + 1) * 44, -120 - u * 250]),
    5,
    { size: 0.21, gap: 3 },
  )}
  ${vine(
    along(34, (u) => [-168 + Math.sin(u * 11) * 32, 10 - u * 185]),
    9,
    { size: 0.22, gap: 3 },
  )}
  ${vine(
    along(30, (u) => [172 + Math.sin(u * 10 + 2) * 33, 10 - u * 150]),
    14,
    { size: 0.21, gap: 3 },
  )}`;

const defs = `${inkDefs}
  <linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb4ea"/><stop offset=".3" stop-color="#a5d3f4"/><stop offset=".55" stop-color="#d3d4f3"/><stop offset=".76" stop-color="#fbd3d6"/><stop offset="1" stop-color="#ffd9b0"/></linearGradient>
  <radialGradient id="sun"><stop offset="0" stop-color="#fffbea" stop-opacity="1"/><stop offset=".35" stop-color="#fff3ea" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  ${Object.entries({ puff: '#b79ad6', peach: '#ee94a4', haze: '#93a9e2' })
    .map(
      ([tone, color]) =>
        `<radialGradient id="under-${tone}" cx=".42" cy=".34" r=".68"><stop offset=".55" stop-color="${color}" stop-opacity="0"/><stop offset="1" stop-color="${color}" stop-opacity=".26"/></radialGradient>`,
    )
    .join('')}
  <radialGradient id="shine"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="stone" x1="0" y1="0" x2="1" y2=".1"><stop offset="0" stop-color="#fff8ea"/><stop offset=".5" stop-color="#f7e3dc"/><stop offset="1" stop-color="#cdb5dc"/></linearGradient>
  <linearGradient id="rose" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#ffb3c4"/><stop offset=".5" stop-color="#ef87a6"/><stop offset="1" stop-color="#b95c93"/></linearGradient>
  <linearGradient id="plum" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#cdb0f2"/><stop offset=".5" stop-color="#9d7fd8"/><stop offset="1" stop-color="#6c54ad"/></linearGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#a5d8f3"/><stop offset=".5" stop-color="#6fb0e0"/><stop offset="1" stop-color="#4a7fbd"/></linearGradient>
  <linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd772"/><stop offset="1" stop-color="#fff3bd"/></linearGradient>
  <filter id="hand" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>`;

const place = (x, y, s, what, opacity = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}">${what}</g>`;

/** Pale bands of a rainbow, its ends lost in the clouds. */
const rainbow = (x, y, r, w) =>
  ['#f7a1b0', '#fbc48f', '#fdeb9e', '#b4e3b0', '#a3cff2', '#c9b3ef']
    .map(
      (color, i) =>
        `<circle cx="${x}" cy="${y}" r="${r - i * w}" fill="none" stroke="${color}" stroke-width="${w + 1}" opacity=".62"/>`,
    )
    .join('');

function sprinkle(w, h, count, seed) {
  const random = seeded(seed);
  return Array.from({ length: count }, () =>
    twinkle(
      Math.round(random(0, w)),
      Math.round(random(0, h)),
      random(4, 12),
      '#fffdf0',
      random(0.6, 1),
    ),
  ).join('');
}

function birds(x, y, s) {
  return [
    [0, 0, 1],
    [44, -20, 0.8],
    [82, 6, 0.7],
  ]
    .map(([dx, dy, k]) =>
      stroke(
        `M${x + dx * s} ${y + dy * s} q${8 * k * s} ${-11 * k * s} ${15 * k * s} 0 q${7 * k * s} ${-11 * k * s} ${15 * k * s} 0`,
        2.8 * s,
      ),
    )
    .join('');
}

/** For computers and tablets on their side: the middle is calm, because the page covers it. */
const wide = {
  name: 'day',
  w: 1920,
  h: 1080,
  scene: `
    <circle cx="960" cy="330" r="700" fill="url(#sun)"/>
    ${rainbow(1010, 900, 690, 17)}
    ${heap(800, 230, 230, 96, 'haze', 31, { line: 2.4 })}
    ${heap(1190, 345, 190, 78, 'haze', 37, { line: 2.4 })}
    ${place(700, 640, 0.78, cottageCastle)}
    ${place(1215, 660, 0.6, cottageCastle)}
    ${bank(290, 1480, (u) => 590 + Math.sin(u * 9) * 22, 120, 900, 'haze', 41, { line: 2.4 })}
    ${place(1588, 716, 1.02, castle + ivy)}
    ${bank(1330, 1960, (u) => 670 + Math.cos(u * 5) * 16, 128, 1080, 'puff', 51)}
    ${bank(-60, 520, (u) => 730 + u * 60, 128, 1080, 'puff', 61)}
    ${beanstalk((u) => [250 + Math.sin(u * 6.6 + 0.5) * 78 + u * 10, 1120 - u * 1230], 74, 5.2, 77, { leaves: 16, size: 1.02 })}
    ${vine(
      along(60, (u) => [
        250 + u * 560,
        6 + Math.sin(u * Math.PI * 3) * 26 + Math.sin(u * Math.PI) * 26,
      ]),
      23,
      { size: 0.42, gap: 4 },
    )}
    ${vine(
      along(60, (u) => [
        1960 - u * 520,
        4 + Math.sin(u * Math.PI * 3) * 22 + Math.sin(u * Math.PI) * 20,
      ]),
      29,
      { size: 0.4, gap: 4 },
    )}
    ${bank(-60, 1960, (u) => 830 + Math.sin(u * Math.PI) * 70, 170, 1080, 'peach', 72, { line: 3.2 })}
    ${star(520, 150, 24, 0.2)}${star(1385, 120, 22, -0.2)}${star(440, 420, 16, 0.3)}${star(1500, 60, 15)}${star(620, 330, 14, -0.3)}
    ${birds(1330, 230, 1.1)}${birds(520, 520, 0.8)}
    ${sprinkle(1920, 760, 46, 91)}`,
};

/** For phones: everything stacked up a tall page. */
const tall = {
  name: 'day-tall',
  w: 900,
  h: 1800,
  scene: `
    <circle cx="520" cy="560" r="760" fill="url(#sun)"/>
    ${rainbow(420, 1290, 560, 16)}
    ${heap(620, 250, 260, 110, 'haze', 31, { line: 2.6 })}
    ${place(700, 590, 0.9, cottageCastle)}
    ${heap(700, 650, 330, 130, 'haze', 35, { line: 2.6 })}
    ${place(590, 1360, 1.12, castle + ivy)}
    ${bank(240, 960, (u) => 1310 + Math.cos(u * 5) * 14, 140, 1600, 'puff', 51)}
    ${beanstalk((u) => [120 + Math.sin(u * 8.4 + 0.4) * 62, 1840 - u * 1960], 70, 7.4, 77, { leaves: 22, size: 0.98 })}
    ${vine(
      along(60, (u) => [
        130 + u * 640,
        6 + Math.sin(u * Math.PI * 3) * 26 + Math.sin(u * Math.PI) * 26,
      ]),
      23,
      { size: 0.42, gap: 4 },
    )}
    ${bank(-60, 960, (u) => 1460 + Math.sin(u * 5) * 20, 180, 1800, 'peach', 72, { line: 3.2 })}
    ${star(400, 130, 24, 0.2)}${star(820, 330, 20, -0.2)}${star(380, 520, 16, 0.3)}
    ${birds(420, 760, 1.1)}
    ${sprinkle(900, 1300, 40, 91)}`,
};

const folder = process.argv[2];
if (!folder) throw new Error('Say which folder to write to');
for (const { name, w, h, scene } of [wide, tall]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>
    <rect width="${w}" height="${h}" fill="url(#air)"/><g filter="url(#hand)">${scene}</g></svg>`;
  writeFileSync(join(folder, `${name}.png`), new Resvg(svg).render().asPng());
}
