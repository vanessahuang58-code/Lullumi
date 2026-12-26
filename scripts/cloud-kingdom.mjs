// Draws the daytime world behind the app: castles above the clouds and a giant
// beanstalk, softly shaded with no drawn lines, on a clear background.
// `scripts/sky.py` runs it and lays it over the painted sky, so run that one.
//
//   node scripts/cloud-kingdom.mjs <folder>   writes day.png and day-tall.png there
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  blossom,
  f,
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
  puff: ['#ffffff', '#efe6fa', '#bfaee6'],
  peach: ['#fffaf6', '#ffdfe4', '#e6a9cf'],
  haze: ['#fafcff', '#d6e4fd', '#a3bcf0'],
};

let clouds = 0;

/** One soft cloud made of puffs, `[x, y, r]` each: bright along its tops, shaded toward its foot. */
function cloud(puffs, tone) {
  const id = `cloud${clouds++}`;
  const [light, middle, dark] = cloudTones[tone];
  const top = Math.min(...puffs.map(([, y, r]) => y - r));
  const bottom = Math.max(...puffs.map(([, y, r]) => y + r));
  const body = puffs.map(([x, y, r]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`).join('');
  const tops = [...puffs]
    .sort((a, b) => a[1] - b[1])
    .map(
      ([x, y, r]) =>
        `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${middle}" opacity=".22"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#shine)" opacity="${f(lerp(0.95, 0.1, (y - top) / (bottom - top)))}"/>`,
    )
    .join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(bottom)}"><stop offset="0" stop-color="${light}"/><stop offset=".45" stop-color="${middle}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <g filter="url(#fluff)"><g fill="url(#${id})">${body}</g>${tops}</g>`;
}

/** A heap of cloud with a wide foot and a bumpy top, its foot's middle on (x, y). */
function heap(x, y, w, h, tone, seed) {
  const random = seeded(seed);
  const puffs = [];
  const n = Math.max(5, Math.round(w / (h * 0.42)));
  for (let i = 0; i < n; i++) {
    const u = (i + random(0.2, 0.8)) / n;
    const hill = Math.sin(Math.PI * u) ** 0.7 * random(0.6, 1.1);
    const r = h * lerp(0.2, 0.46, hill) * random(0.75, 1.25);
    puffs.push([x + (u - 0.5) * w, y - h * hill * 0.72 + r * 0.4, r]);
  }
  // A wide foot, so nothing shows through under the bumps.
  for (let i = 0; i < 5; i++)
    puffs.push([x + (i / 4 - 0.5) * w * 0.8, y - h * 0.1, h * random(0.34, 0.44)]);
  return cloud(puffs, tone);
}

/** Heaps side by side from `x0` to `x1`, higher ones behind, with cloud right down to `floor`. */
function bank(x0, x1, top, h, floor, tone, seed) {
  const random = seeded(seed);
  const heaps = [];
  for (let row = 0; top(0) + row * h * 0.8 < floor + h * 0.6; row++)
    for (let x = x0 + (row % 2) * h * 0.9; x < x1 + h; x += h * random(1.9, 2.6)) {
      const u = Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
      const y = top(u) + h + row * h * 0.8 + random(-0.12, 0.12) * h;
      heaps.push([
        y,
        heap(x, y, h * random(2.8, 3.8), h * random(0.85, 1.2), tone, seed + heaps.length * 13 + 5),
      ]);
    }
  return heaps
    .sort((a, b) => a[0] - b[0])
    .map(([, drawn]) => drawn)
    .join('');
}

const windowAt = (x, y, w, h) =>
  `<ellipse cx="${f(x)}" cy="${f(y - h * 0.5)}" rx="${f(w * 1.5)}" ry="${f(h * 1.15)}" fill="url(#lamp)"/>
   <path d="M${f(x - w / 2)} ${f(y)} V${f(y - h * 0.55)} Q${f(x - w / 2)} ${f(y - h)} ${f(x)} ${f(y - h * 1.08)} Q${f(x + w / 2)} ${f(y - h)} ${f(x + w / 2)} ${f(y - h * 0.55)} V${f(y)}Z" fill="url(#lit)" stroke="#d9a1b4" stroke-width="${f(w * 0.12)}"/>`;

/** A round tower standing on (x, y), with a pointed roof, windows, a gold ball and a flag. */
function tower(x, y, w, h, { roof = 'rose', tall = 1.5, windows = 1, flag = '#ffd27d' } = {}) {
  const top = y - h;
  const half = w / 2;
  const eave = half * 1.34;
  const peak = top - w * tall;
  const dip = w * 0.13;
  const side = (way) =>
    `${f(x + way * half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x + way * half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x + way * eave)} ${f(top)}`;
  const lights = Array.from({ length: windows }, (_, i) =>
    windowAt(x + (i % 2 ? w * 0.1 : -w * 0.06), top + w * (0.95 + i * 1.05), w * 0.24, w * 0.44),
  ).join('');
  return `
    ${stroke(`M${f(x)} ${f(peak)} V${f(peak - w * 0.62)}`, 2.4, '#e2b25f')}
    <path d="M${f(x)} ${f(peak - w * 0.62)} q${f(w * 0.22)} ${f(-w * 0.1)} ${f(w * 0.36)} ${f(w * 0.04)} t${f(w * 0.3)} ${f(w * 0.04)} l${f(-w * 0.14)} ${f(w * 0.13)} l${f(w * 0.1)} ${f(w * 0.13)} q${f(-w * 0.2)} ${f(w * 0.05)} ${f(-w * 0.34)} ${f(-w * 0.02)} t${f(-w * 0.28)} ${f(-w * 0.02)}Z" fill="${flag}"/>
    <path d="M${f(x - half)} ${f(top)} V${f(y)} Q${f(x)} ${f(y + dip)} ${f(x + half)} ${f(y)} V${f(top)}Z" fill="url(#stone)"/>
    <path d="M${f(x - half)} ${f(top)} V${f(top + w * 0.5)} H${f(x + half)} V${f(top)}Z" fill="url(#eaves)"/>
    ${lights}
    <path d="M${f(x)} ${f(peak)} C${side(1)} Q${f(x)} ${f(top + dip * 2.2)} ${f(x - eave)} ${f(top)} C${f(x - half * 0.8)} ${f(lerp(peak, top, 0.86))} ${f(x - half * 0.28)} ${f(lerp(peak, top, 0.55))} ${f(x)} ${f(peak)}Z" fill="url(#${roof})"/>
    <circle cx="${f(x)}" cy="${f(peak - 2)}" r="${f(w * 0.075 + 1.5)}" fill="url(#gold)"/>`;
}

/** A castle wall with teeth along the top. */
function wall(x, y, w, h, tooth) {
  const n = Math.round(w / (tooth * 2));
  const step = w / n;
  let d = `M${f(x)} ${f(y)} V${f(y - h)} `;
  for (let i = 0; i < n; i++)
    d += `h${f(step * 0.55)} v${f(tooth * 0.8)} h${f(step * 0.45)} v${f(-tooth * 0.8)} `;
  return `<path d="${d} V${f(y)}Z" fill="url(#rampart)"/>`;
}

const gate = (x, y, w, h) =>
  `<path d="M${f(x - w / 2)} ${f(y)} V${f(y - h * 0.5)} A${f(w / 2)} ${f(h * 0.5)} 0 0 1 ${f(x + w / 2)} ${f(y - h * 0.5)} V${f(y)}Z" fill="url(#door)" stroke="url(#gold)" stroke-width="${f(w * 0.1)}"/>`;

/** The great castle: its middle stands on (0, 0) and it is about 470 wide and 620 tall. */
const castle = `
  ${tower(-88, -60, 62, 250, { roof: 'sky', windows: 2, flag: '#ffb3cb' })}
  ${tower(96, -60, 58, 300, { roof: 'plum', windows: 2 })}
  ${tower(6, -80, 96, 300, { roof: 'rose', tall: 1.7, windows: 2 })}
  ${wall(-120, 0, 250, 150, 15)}
  ${tower(-168, 6, 70, 190, { roof: 'rose', windows: 1 })}
  ${tower(172, 6, 74, 170, { roof: 'sky', windows: 1, flag: '#ffb3cb' })}
  ${tower(-58, 6, 46, 172, { roof: 'plum', tall: 1.4, windows: 1, flag: '#b9ebe4' })}
  ${tower(74, 6, 46, 172, { roof: 'plum', tall: 1.4, windows: 1, flag: '#b9ebe4' })}
  ${gate(8, 6, 58, 96)}
  ${tower(228, 20, 44, 96, { roof: 'rose', tall: 1.3, windows: 1 })}
  ${tower(-222, 20, 42, 104, { roof: 'plum', tall: 1.3, windows: 1 })}`;

/** A small castle for far away. */
const cottageCastle = `
  ${tower(-46, 0, 40, 96, { roof: 'plum' })}
  ${tower(44, 0, 38, 84, { roof: 'sky', flag: '#ffb3cb' })}
  ${wall(-36, 4, 72, 62, 9)}
  ${tower(0, 0, 50, 134, { roof: 'rose', windows: 1 })}
  ${gate(0, 6, 26, 40)}`;

/** Points at even steps from `at(0)` to `at(1)`. */
const along = (n, at) => Array.from({ length: n + 1 }, (_, i) => at(i / n));

/** `t` of the way from one hex color to another. */
const mix = (from, to, t) =>
  `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(from.slice(i, i + 2), 16), parseInt(to.slice(i, i + 2), 16), t)))})`;

/** Shaded, middle and light color of each stem of the beanstalk. */
const stemTones = [
  ['#4b9a76', '#6fbb80', '#a9dfa0'],
  ['#5fae76', '#8ccf8b', '#c9efae'],
  ['#3f8b7c', '#5dab87', '#93d3a5'],
];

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
  // Each stem in half turns. Where two stems cross, one is always on its back half and
  // the other on its front half, so all the backs go first.
  const halves = { back: '', front: '' };
  for (let stem = 0; stem < 3; stem++) {
    const turned = (stem * 2) / 3;
    for (let half = 0; half <= twists * 2 + 2; half++) {
      const edge = (h) => Math.min(1, Math.max(0, (h - 0.5 - turned) / (twists * 2)));
      const [from, to] = [edge(half), edge(half + 1.02)];
      if (from === to) continue;
      const points = along(28, (k) => {
        const u = lerp(from, to, k);
        const swing = Math.sin((u * twists * 2 + turned) * Math.PI);
        return at(u, swing * thick * 0.52 * taper(u));
      });
      const back = half % 2 === 1;
      const w = thick * 0.56 * taper((from + to) / 2);
      // Strokes narrowing toward the light make the stem look round.
      halves[back ? 'back' : 'front'] += stemTones[stem]
        .map((tone, k) => {
          const d = path(points.map(([x, y]) => [x - w * 0.09 * k, y - w * 0.054 * k]));
          return stroke(
            d,
            w * [1, 0.72, 0.3][k],
            back ? mix(tone, '#2a6f7c', 0.35) : tone,
            1,
            'butt',
          );
        })
        .join('');
    }
  }
  const stems = halves.back + halves.front;
  let behind = '';
  let front = '';
  for (let i = 0; i < leaves; i++) {
    const u = lerp(0.05, 0.98, (i + random(0.1, 0.6)) / leaves);
    const side = i % 2 ? 1 : -1;
    const [x, y] = at(u, side * thick * 0.55 * taper(u));
    const s = size * random(0.72, 1.12) * lerp(1.05, 0.8, u);
    const deg = (heading(u) * 180) / Math.PI + side * random(48, 84);
    const drawn = leaf(x, y, deg, s, random() < 0.6 ? 'leaf' : 'lime', 0);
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
      behind += ribbon([...run, ...curl], (t) => lerp(9, 3, t) * size, '#8ccf8b', 0);
    }
    if (i % 3 === 0) {
      const [bx, by] = at(u + 0.035, side * thick * 0.3);
      front += blossom(bx, by, 19 * size, random(0, 1), i % 2 ? '#fff4f7' : '#ffc3d3', 0);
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
    leaves += leaf(x, y, deg, size * random(0.8, 1.25), random() < 0.5 ? 'leaf' : 'lime', 0);
    if (random() < 0.3)
      leaves += blossom(x, y, 34 * size, random(0, 1), random() < 0.5 ? '#fff4f7' : '#ffb7cb', 0);
  }
  return ribbon(points, (u) => lerp(26, 9, u) * size, '#6fbb80', 0) + leaves;
}

/** A vine hanging in waves along the top edge, from `x` for `length` (leftward when negative). */
const garland = (x, length, seed) =>
  vine(
    along(60, (u) => [
      x + u * length,
      6 + Math.sin(u * Math.PI * 3) * 26 + Math.sin(u * Math.PI) * 26,
    ]),
    seed,
    { size: 0.42, gap: 4 },
  );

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
  <radialGradient id="sun"><stop offset="0" stop-color="#fffbea" stop-opacity=".9"/><stop offset=".35" stop-color="#fff3ea" stop-opacity=".5"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  <radialGradient id="shine" cx=".38" cy=".2" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="lamp"><stop offset="0" stop-color="#ffe08a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
  <linearGradient id="stone"><stop offset="0" stop-color="#fbe9f0"/><stop offset=".3" stop-color="#fffaf6"/><stop offset=".62" stop-color="#f0dbea"/><stop offset="1" stop-color="#b9a3dc"/></linearGradient>
  <linearGradient id="rampart" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeff2"/><stop offset="1" stop-color="#d9c4e8"/></linearGradient>
  <linearGradient id="eaves" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6fc0" stop-opacity=".5"/><stop offset="1" stop-color="#8a6fc0" stop-opacity="0"/></linearGradient>
  <linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8729c"/><stop offset="1" stop-color="#e8a98f"/></linearGradient>
  <linearGradient id="rose"><stop offset="0" stop-color="#f28fb4"/><stop offset=".32" stop-color="#ffc4d6"/><stop offset=".6" stop-color="#ee88b0"/><stop offset="1" stop-color="#b45fa4"/></linearGradient>
  <linearGradient id="plum"><stop offset="0" stop-color="#a98ae6"/><stop offset=".32" stop-color="#d9c5fb"/><stop offset=".6" stop-color="#a488e2"/><stop offset="1" stop-color="#6d58b8"/></linearGradient>
  <linearGradient id="sky"><stop offset="0" stop-color="#7fbcec"/><stop offset=".32" stop-color="#c4e6fb"/><stop offset=".6" stop-color="#7ab6ea"/><stop offset="1" stop-color="#5580c8"/></linearGradient>
  <linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd772"/><stop offset="1" stop-color="#fff3bd"/></linearGradient>
  <filter id="fluff" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="3.5"/></filter>
  <filter id="melt" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation=".7"/></filter>`;

const place = (x, y, s, what, opacity = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}">${what}</g>`;

/** Bands of light melting into one another, their ends lost in the clouds. */
const rainbow = (x, y, r, w) =>
  `<g filter="url(#melt)" opacity=".5">${[
    '#f7a1b0',
    '#fbc48f',
    '#fdeb9e',
    '#b4e3b0',
    '#a3cff2',
    '#c9b3ef',
  ]
    .map(
      (color, i) =>
        `<circle cx="${x}" cy="${y}" r="${r - i * w}" fill="none" stroke="${color}" stroke-width="${w + 1}"/>`,
    )
    .join('')}</g>`;

const glowingStar = (x, y, r, turn = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#lamp)"/>${star(x, y, r, turn, 0)}`;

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
        '#ffffff',
        0.85,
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
    ${heap(800, 230, 230, 96, 'haze', 31)}
    ${heap(1190, 345, 190, 78, 'haze', 37)}
    ${place(700, 640, 0.78, cottageCastle)}
    ${place(1215, 660, 0.6, cottageCastle)}
    ${bank(290, 1480, (u) => 590 + Math.sin(u * 9) * 22, 120, 900, 'haze', 41)}
    ${place(1588, 716, 1.02, castle + ivy)}
    ${bank(1330, 1960, (u) => 670 + Math.cos(u * 5) * 16, 128, 1080, 'puff', 51)}
    ${bank(-60, 520, (u) => 730 + u * 60, 128, 1080, 'puff', 61)}
    ${beanstalk((u) => [250 + Math.sin(u * 6.6 + 0.5) * 78 + u * 10, 1000 - u * 1110], 74, 5.2, 77, { leaves: 16, size: 1.02 })}
    ${garland(250, 560, 23)}
    ${garland(1960, -520, 29)}
    ${bank(-60, 1960, (u) => 830 + Math.sin(u * Math.PI) * 70, 170, 1080, 'peach', 72)}
    ${glowingStar(520, 150, 24, 0.2)}${glowingStar(1385, 120, 22, -0.2)}${glowingStar(440, 420, 16, 0.3)}${glowingStar(1500, 60, 15)}${glowingStar(620, 330, 14, -0.3)}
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
    ${heap(620, 250, 260, 110, 'haze', 31)}
    ${place(700, 590, 0.9, cottageCastle)}
    ${heap(700, 650, 330, 130, 'haze', 35)}
    ${place(590, 1360, 1.12, castle + ivy)}
    ${bank(240, 960, (u) => 1310 + Math.cos(u * 5) * 14, 140, 1600, 'puff', 51)}
    ${beanstalk((u) => [120 + Math.sin(u * 8.4 + 0.4) * 62, 1840 - u * 1960], 70, 7.4, 77, { leaves: 22, size: 0.98 })}
    ${garland(130, 640, 23)}
    ${bank(-60, 960, (u) => 1460 + Math.sin(u * 5) * 20, 180, 1800, 'peach', 72)}
    ${glowingStar(400, 130, 24, 0.2)}${glowingStar(820, 330, 20, -0.2)}${glowingStar(380, 520, 16, 0.3)}
    ${birds(420, 760, 1.1)}
    ${sprinkle(900, 1300, 40, 91)}`,
};

const folder = process.argv[2];
if (!folder) throw new Error('Say which folder to write to');
for (const { name, w, h, scene } of [wide, tall]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>
    <g filter="url(#soft)">${scene}</g></svg>`;
  writeFileSync(join(folder, `${name}.png`), new Resvg(svg).render().asPng());
}
