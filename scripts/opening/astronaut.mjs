/**
 * Draws Lullumi's own little astronaut and gold star for the opening, as plain shapes that
 * paint.py then gives a brushed look. Usage: node scripts/opening/astronaut.mjs <folder>
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { Resvg } from '@resvg/resvg-js';

const folder = process.argv[2];

const defs = `<defs>
  <radialGradient id="suit" cx="0.38" cy="0.25" r="0.9">
    <stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#f3efff"/><stop offset="1" stop-color="#b9b0e6"/>
  </radialGradient>
  <radialGradient id="shell" cx="0.36" cy="0.26" r="0.85">
    <stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#f4f1ff"/><stop offset="1" stop-color="#b3a9e2"/>
  </radialGradient>
  <radialGradient id="visor" cx="0.4" cy="0.25" r="0.95">
    <stop offset="0" stop-color="#4b4aa8"/><stop offset="0.5" stop-color="#26235f"/><stop offset="1" stop-color="#15123f"/>
  </radialGradient>
  <linearGradient id="leather" x1="0" y1="0" x2="0.5" y2="1">
    <stop offset="0" stop-color="#c98350"/><stop offset="1" stop-color="#84472a"/>
  </linearGradient>
  <linearGradient id="gold" x1="0.2" y1="0" x2="0.7" y2="1">
    <stop offset="0" stop-color="#fff3c0"/><stop offset="0.45" stop-color="#ffcf57"/><stop offset="1" stop-color="#f59b23"/>
  </linearGradient>
  <linearGradient id="boot" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a48be8"/><stop offset="1" stop-color="#6b52b8"/>
  </linearGradient>
</defs>`;

const line = 'stroke="#5b4a94" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';

/** A plump five-pointed star. */
function star(x, y, r, tilt = 0) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = ((i * 36 - 90 + tilt) * Math.PI) / 180;
    const d = i % 2 ? r * 0.56 : r;
    return `${x + d * Math.cos(a)},${y + d * Math.sin(a)}`;
  }).join(' ');
  return `<polygon points="${points}" fill="url(#gold)" stroke="url(#gold)" stroke-width="${r * 0.32}" stroke-linejoin="round"/>`;
}

/** A thick rounded limb: outline first, then the suit over it. */
const limb = (d, width) =>
  `<path d="${d}" fill="none" stroke="#5b4a94" stroke-width="${width + 10}" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="${d}" fill="none" stroke="#efeaff" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="${d}" fill="none" stroke="#ffffff" stroke-width="${width * 0.4}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${-width * 0.14} ${-width * 0.1})" opacity="0.9"/>`;

/** `side` 1 points the toe right, -1 left. */
const boot = (
  x,
  y,
  tilt,
  side,
) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${side} 1)">
  <path d="M-24 -20 h48 v20 q8 4 8 16 q0 10 -12 10 h-42 q-12 0 -12 -12 z" fill="url(#boot)" ${line}/>
  <path d="M-24 -13 h48" stroke="#fff" stroke-width="7" opacity="0.75"/></g>`;

const mitt = (x, y) => `<circle cx="${x}" cy="${y}" r="22" fill="url(#boot)" ${line}/>
  <ellipse cx="${x - 6}" cy="${y - 8}" rx="8" ry="5" fill="#fff" opacity="0.45"/>`;

/** The helmet with a face in its visor, looking `turn` to the right. */
function head(turn, face) {
  const x = 180 + turn;
  return `<circle cx="180" cy="118" r="100" fill="url(#shell)" ${line}/>
    <circle cx="${80 + turn * 0.9}" cy="124" r="17" fill="url(#gold)" ${line}/>
    ${turn ? '' : `<circle cx="280" cy="124" r="17" fill="url(#gold)" ${line}/>`}
    <ellipse cx="${x}" cy="126" rx="${78 - turn * 0.22}" ry="68" fill="url(#visor)" ${line}/>
    ${face(x + turn * 0.25)}
    <path d="M${x - 62} 100 q14 -28 44 -32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`;
}

const cheeks = (x) =>
  [-52, 52]
    .map((d) => `<ellipse cx="${x + d}" cy="152" rx="13" ry="8" fill="#ff9ccb" opacity="0.85"/>`)
    .join('');

const smile = (x) => `${[-30, 30]
  .map((d) => `<ellipse cx="${x + d}" cy="126" rx="12" ry="17" fill="#fff"/>`)
  .join('')}
  <path d="M${x - 18} 152 q18 20 36 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${cheeks(x)}`;

const laugh = (x) => `${[-31, 31]
  .map(
    (d) =>
      `<path d="M${x + d - 15} 130 q15 -24 30 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
  )
  .join('')}
  <path d="M${x - 24} 148 h48 q-2 32 -24 32 q-22 0 -24 -32 z" fill="#ff7fae" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>${cheeks(x)}`;

const chest = `<path d="M122 226 q0 -26 58 -26 q58 0 58 26 l8 78 q2 34 -66 34 q-68 0 -66 -34 z" fill="url(#suit)" ${line}/>`;
const straps = `<path d="M134 222 q-6 40 -4 78" fill="none" stroke="url(#leather)" stroke-width="13" stroke-linecap="round"/>
    <path d="M226 222 q6 40 4 78" fill="none" stroke="url(#leather)" stroke-width="13" stroke-linecap="round"/>
    ${star(180, 276, 20)}`;

/** Facing us, all but the arm that waves. The other hand reaches out for the star's. */
const facing = (face) => `
    <rect x="98" y="190" width="164" height="128" rx="34" fill="url(#leather)" ${line}/>
    ${limb('M152 318 L146 352', 46)}${limb('M208 318 L214 352', 46)}
    ${boot(144, 376, 5, -1)}${boot(216, 376, -5, 1)}
    ${limb('M126 234 Q86 246 50 232', 40)}${mitt(40, 228)}
    ${chest}${straps}${head(0, face)}`;

/** Running to the right: `legs` and `arms` are drawn far side first. */
const running = (far, near) => `
    ${far}
    <rect x="70" y="204" width="96" height="112" rx="28" fill="url(#leather)" ${line}/>
    ${chest}
    <path d="M150 214 q-10 40 -2 84" fill="none" stroke="url(#leather)" stroke-width="14" stroke-linecap="round"/>
    ${star(206, 276, 18)}${near}${head(28, laugh)}`;

/** The star friend, `face` and all, with little hands and feet for points. */
const friend = `${star(180, 180, 108, 8)}
  <ellipse cx="156" cy="176" rx="9" ry="13" fill="#4a2a1a"/><ellipse cx="208" cy="180" rx="9" ry="13" fill="#4a2a1a"/>
  <circle cx="159" cy="171" r="4" fill="#fff"/><circle cx="211" cy="175" r="4" fill="#fff"/>
  <path d="M166 198 q14 22 32 3 z" fill="#d9584f" stroke="#4a2a1a" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="136" cy="196" rx="11" ry="7" fill="#ff8f7a" opacity="0.8"/><ellipse cx="226" cy="204" rx="11" ry="7" fill="#ff8f7a" opacity="0.8"/>`;

const pictures = {
  smiling: facing(smile),
  laughing: facing(laugh),
  // A long stride.
  striding: running(
    `${limb('M228 236 Q262 232 276 204', 36)}${mitt(280, 196)}${limb('M150 316 Q126 336 96 342', 44)}${boot(74, 346, 62, 1)}`,
    `${limb('M212 316 Q244 328 250 356', 46)}${boot(254, 380, -14, 1)}${limb('M136 238 Q106 262 88 246', 38)}${mitt(80, 240)}`,
  ),
  // Knees up, in the air.
  leaping: running(
    `${limb('M150 236 Q104 214 84 180', 36)}${mitt(78, 172)}${limb('M160 318 Q148 344 128 356', 44)}${boot(118, 376, 28, 1)}`,
    `${limb('M206 314 Q242 318 238 344', 46)}${boot(240, 366, 4, 1)}${limb('M224 236 Q268 214 292 176', 38)}${mitt(298, 166)}`,
  ),
  // The arm that waves, hanging straight down from the shoulder at the middle of its picture.
  arm: `${limb('M180 200 L180 258', 40)}${mitt(180, 274)}`,
  // From behind, flying up with one arm out ahead.
  flying: `
    ${limb('M156 330 Q150 372 138 398', 44)}${limb('M204 330 Q212 366 206 392', 44)}
    ${boot(134, 420, 16, -1)}${boot(206, 416, -2, 1)}
    ${limb('M126 246 Q96 274 84 312', 38)}${mitt(80, 322)}
    ${limb('M236 240 Q286 190 292 78', 38)}${mitt(292, 66)}
    <path d="M122 240 q0 -26 58 -26 q58 0 58 26 l8 78 q2 34 -66 34 q-68 0 -66 -34 z" fill="url(#suit)" ${line}/>
    <circle cx="176" cy="136" r="96" fill="url(#shell)" ${line}/>
    <path d="M102 176 q74 46 150 -4" fill="none" stroke="#a99ddd" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
    <path d="M112 104 q18 -38 56 -44" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
    <circle cx="272" cy="142" r="13" fill="url(#gold)" ${line}/><circle cx="80" cy="142" r="13" fill="url(#gold)" ${line}/>
    <rect x="122" y="222" width="116" height="106" rx="26" fill="url(#leather)" ${line}/>
    <path d="M124 246 q0 -22 26 -22 h60 q26 0 26 22 v12 q-56 26 -112 0 z" fill="#c07a48" ${line}/>
    <rect x="142" y="284" width="76" height="32" rx="12" fill="#9a5a35" stroke="#5b4a94" stroke-width="4"/>
    ${star(180, 266, 11)}`,
  star: friend,
};

for (const [name, shapes] of Object.entries(pictures)) {
  const box = name === 'star' ? '0 0 360 360' : name === 'arm' ? '80 100 200 200' : '0 0 360 460';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${defs}${shapes}</svg>`;
  const width = name === 'arm' ? 400 : 720;
  writeFileSync(
    join(folder, `${name}.png`),
    new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng(),
  );
}
