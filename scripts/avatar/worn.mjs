// Draws what a kid wears on the head and carries, shaped around the head
// itself: each piece is drawn in one shared frame whose origin is the point
// between the eyes and whose unit is the distance between them, so it wraps
// the head instead of floating on it. Hats come with contact shadows, and
// export.py cuts the hair to fit under them.
//
// Run `node scripts/avatar/worn.mjs` after changing it; never edit what it
// writes by hand: worn.png, held.png and smiles.png in assets/avatar/extras, and
// src/avatar/worn.json, which says what is in them.
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');

const ink = '#1E1420';
const line = (sw = 0.032) =>
  `stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;

const defs = `
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#FFE7A6"/><stop offset=".5" stop-color="#F3BC58"/><stop offset="1" stop-color="#C98534"/></linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#D9D3F0"/><stop offset="1" stop-color="#9C94C6"/></linearGradient>
  <linearGradient id="cloth" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#5E62AC"/><stop offset=".5" stop-color="#434787"/><stop offset="1" stop-color="#2D2F63"/></linearGradient>
  <linearGradient id="brim" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#3A3D7A"/><stop offset="1" stop-color="#5A5EA8"/></linearGradient>
  <linearGradient id="knit" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#A992E6"/><stop offset=".5" stop-color="#8268C6"/><stop offset="1" stop-color="#5C4796"/></linearGradient>
  <linearGradient id="cuff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B7F4"/><stop offset="1" stop-color="#8D76CF"/></linearGradient>
  <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4D8E8"/></linearGradient>
  <linearGradient id="inner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC6D8"/><stop offset="1" stop-color="#E88CAE"/></linearGradient>
  <linearGradient id="lilac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDBBF7"/><stop offset="1" stop-color="#8064C4"/></linearGradient>
  <linearGradient id="peach" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FFD9B5"/><stop offset="1" stop-color="#D98F6C"/></linearGradient>
  <filter id="soft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="0.05"/></filter>
</defs>`;

const f = (n) => n.toFixed(3);

/** A five-pointed star with the painting's light and dark facets. */
function star(x, y, r, { turn = 0, squash = 1, sw = 0.03 } = {}) {
  const at = (i, k) => {
    const a = (Math.PI / 5) * i - Math.PI / 2 + (turn * Math.PI) / 180;
    return [x + Math.cos(a) * r * k * squash, y + Math.sin(a) * r * k];
  };
  const pts = Array.from({ length: 10 }, (_, i) => at(i, i % 2 ? 0.5 : 1));
  const poly = (ps, fill, extra = '') =>
    `<polygon points="${ps.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
  const facets = pts
    .map((p, i) => {
      const next = pts[(i + 1) % 10];
      const light = [0.42, -0.12, 0.05, -0.3, -0.1, -0.42, 0.0, -0.22, 0.3, 0.12][i];
      return poly(
        [[x, y], p, next],
        light > 0 ? '#FFF6D0' : '#9A5A1E',
        `opacity="${Math.abs(light)}"`,
      );
    })
    .join('');
  return poly(pts, 'url(#gold)', line(sw * 2)) + poly(pts, 'url(#gold)') + facets;
}

const shadow = (d, opacity = 0.42) =>
  `<path d="${d}" fill="none" stroke="#1A0E1C" stroke-width="0.15" stroke-linecap="round" opacity="${opacity}" filter="url(#soft)"/>`;

const gem = (x, y, r, fill) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r * 0.86}" ry="${r}" fill="${fill}" ${line(0.022)}/>
   <ellipse cx="${x - r * 0.3}" cy="${y - r * 0.35}" rx="${r * 0.24}" ry="${r * 0.3}" fill="#fff" opacity=".85"/>`;

/** A little flower seen at an angle: `squash` narrows it toward the head's sides. */
function flower(x, y, r, petal, squash = 1, turn = 0) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2 + turn;
    const px = Math.cos(a) * r * 0.58;
    const py = Math.sin(a) * r * 0.58;
    s += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(r * 0.5)}" ry="${f(r * 0.44)}" fill="${petal[0]}" ${line(0.022)} transform="rotate(${f((a * 180) / Math.PI)} ${f(px)} ${f(py)})"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2 + turn;
    s += `<ellipse cx="${f(Math.cos(a) * r * 0.42)}" cy="${f(Math.sin(a) * r * 0.42)}" rx="${f(r * 0.24)}" ry="${f(r * 0.24)}" fill="${petal[1]}" opacity=".75"/>`;
  }
  s += `<circle r="${f(r * 0.27)}" fill="url(#gold)" ${line(0.02)}/>`;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${squash} 1)">${s}</g>`;
}

const leaf = (x, y, turn, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"><path d="M0 0 Q.1 -.11 .27 -.02 Q.13 .1 0 0Z" fill="#7FAE86" ${line(0.022)}/><path d="M.02 0 L.2 -.015" stroke="#4B7C5C" stroke-width=".014"/></g>`;

/** A point along a curve through three points, for things strung over the head. */
const along = ([a, b, c], t) =>
  [0, 1].map((i) => {
    const k = 2 * b[i] - (a[i] + c[i]) / 2;
    return (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * k + t * t * c[i];
  });
const arc = (ps) => {
  const k = [0, 1].map((i) => 2 * ps[1][i] - (ps[0][i] + ps[2][i]) / 2);
  return `M${ps[0].join(' ')} Q${k.map(f).join(' ')} ${ps[2].join(' ')}`;
};
const strip = (d, color, wide, edge = 0.03, cap = 'round') =>
  `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${wide + edge * 2}" stroke-linecap="${cap}"/>
   <path d="${d}" fill="none" stroke="${color}" stroke-width="${wide}" stroke-linecap="${cap}"/>`;

/**
 * A headband: from behind the near ear, up over the top of the head, where it
 * passes out of sight. `far` is the part behind the head.
 */
const band = 'M-1.2 -0.2 C-1.36 -1 -0.9 -1.58 0.1 -1.68';
/** Lower at the front, where a wreath or a tiara rests on the hair. */
const brow = [
  [-1.44, -0.66],
  [-0.3, -1.26],
  [0.86, -0.92],
];

const pieces = {
  cap: `
    ${shadow('M-1.55 -0.34 C-1 -0.56 -0.2 -0.68 0.35 -0.76 C0.5 -0.78 0.6 -0.8 0.66 -0.82')}
    <path d="M-1.68 -0.4 C-1.82 -1.22 -1.3 -1.98 -0.34 -2.03 C0.6 -2.06 1.16 -1.62 1.16 -1.08 C1 -0.98 0.7 -0.9 0.35 -0.84 C-0.2 -0.76 -1.1 -0.62 -1.68 -0.4Z" fill="url(#cloth)" ${line(0.034)}/>
    <clipPath id="dome"><path d="M-1.68 -0.4 C-1.82 -1.22 -1.3 -1.98 -0.34 -2.03 C0.6 -2.06 1.16 -1.62 1.16 -1.08 C1 -0.98 0.7 -0.9 0.35 -0.84 C-0.2 -0.76 -1.1 -0.62 -1.68 -0.4Z"/></clipPath>
    <g clip-path="url(#dome)">
      <path d="M-1.5 -1.32 L-0.95 -1.85 L-0.3 -2.02 L-0.62 -1.5 L-1.2 -1.12Z" fill="#8E92DA" opacity=".42"/>
      <path d="M-0.3 -2.02 L0.35 -1.96 L0.5 -1.72 L-0.05 -1.72Z" fill="#8E92DA" opacity=".3"/>
      <path d="M-1.8 -0.6 L-1.05 -0.86 L-0.1 -1.02 L0.6 -1.1 L1.3 -1.3 L1.2 -0.8 L-1.7 -0.2Z" fill="#1C1C46" opacity=".34"/>
      <path d="M0.75 -1.8 L1.3 -1.5 L1.2 -0.9 L0.85 -1.15Z" fill="#1C1C46" opacity=".3"/>
      <path d="M-0.34 -2.02 C-0.72 -1.7 -0.86 -1.2 -0.8 -0.68 M-0.34 -2.02 C0.24 -1.86 0.86 -1.5 0.9 -0.95" fill="none" stroke="#1B1A40" stroke-width=".024"/>
      <path d="M-0.38 -1.98 C-0.78 -1.68 -0.92 -1.2 -0.86 -0.68 M-0.3 -1.98 C0.28 -1.82 0.92 -1.46 0.97 -0.95" fill="none" stroke="#9FA3E4" stroke-width=".012" stroke-dasharray=".05 .04" opacity=".8"/>
      <path d="M-1.66 -0.5 C-1.1 -0.72 -0.2 -0.86 0.35 -0.94 C0.7 -1 1 -1.08 1.18 -1.18" fill="none" stroke="#9FA3E4" stroke-width=".014" stroke-dasharray=".05 .04" opacity=".75"/>
      <circle cx="-1.22" cy="-1.02" r=".035" fill="#23234F"/><circle cx="-1.08" cy="-1.42" r=".03" fill="#23234F"/>
    </g>
    <path d="M-0.5 -2.02 C-0.46 -2.14 -0.2 -2.15 -0.16 -2.03 Z" fill="#6E72BC" ${line(0.034)}/>
    <path d="M-0.4 -0.73 C0.1 -0.8 0.72 -0.88 1.16 -1.08 C1.4 -1.2 1.72 -1.22 1.76 -1.06 C1.8 -0.86 1.2 -0.58 0.62 -0.55 C0.2 -0.53 -0.2 -0.6 -0.4 -0.73Z" fill="url(#brim)" ${line(0.034)}/>
    <path d="M-0.18 -0.72 C0.3 -0.76 0.86 -0.86 1.24 -1.04 C1.44 -1.13 1.6 -1.14 1.64 -1.07" fill="none" stroke="#A9ADEC" stroke-width=".03" opacity=".65" stroke-linecap="round"/>
    <path d="M0 -0.61 C0.5 -0.58 1.2 -0.66 1.66 -0.95" fill="none" stroke="#1C1C46" stroke-width=".05" opacity=".4" stroke-linecap="round"/>
    ${star(0.08, -1.36, 0.33, { turn: -4, squash: 0.94 })}`,
  beanie: `
    ${shadow('M-1.55 -0.3 C-1 -0.5 -0.2 -0.62 0.35 -0.72 C0.5 -0.74 0.6 -0.76 0.66 -0.78')}
    <g transform="translate(-0.5 -2.2)">
      ${Array.from({ length: 11 }, (_, i) => {
        const a = (i / 11) * Math.PI * 2;
        return `<circle cx="${f(Math.cos(a) * 0.23)}" cy="${f(Math.sin(a) * 0.22)}" r=".12" fill="url(#fur)" ${line(0.036)}/>`;
      }).join('')}
      <circle r=".29" fill="url(#fur)"/>
      <path d="M-.16 -.05 q.06 -.1 .13 -.02 M.02 .1 q.08 -.06 .14 .02 M-.08 .16 q.05 -.05 .1 0 M.06 -.12 q.06 -.05 .12 .02" fill="none" stroke="#B9A9C8" stroke-width=".022" stroke-linecap="round"/>
    </g>
    <path d="M-1.64 -0.62 C-1.8 -1.36 -1.26 -2 -0.42 -2.05 C0.56 -2.08 1.14 -1.66 1.12 -1.2 C0.6 -1 -0.8 -0.86 -1.64 -0.62Z" fill="url(#knit)" ${line(0.034)}/>
    <clipPath id="knitted"><path d="M-1.64 -0.62 C-1.8 -1.36 -1.26 -2 -0.42 -2.05 C0.56 -2.08 1.14 -1.66 1.12 -1.2 C0.6 -1 -0.8 -0.86 -1.64 -0.62Z"/></clipPath>
    <g clip-path="url(#knitted)">
      <path d="M-1.5 -1.32 L-0.95 -1.85 L-0.4 -2.04 L-0.7 -1.5 L-1.2 -1.12Z" fill="#E4D8FF" opacity=".4"/>
      <path d="M0.7 -1.86 L1.3 -1.5 L1.2 -0.9 L0.8 -1.15Z" fill="#38265E" opacity=".28"/>
      <path d="M-0.42 -2.05 C-1 -1.8 -1.4 -1.3 -1.38 -0.6 M-0.42 -2.05 C-0.86 -1.7 -1 -1.2 -0.98 -0.7 M-0.42 -2.05 C-0.6 -1.7 -0.6 -1.2 -0.54 -0.8 M-0.42 -2.05 C-0.2 -1.7 -0.06 -1.3 -0.06 -0.9 M-0.42 -2.05 C0.16 -1.8 0.42 -1.4 0.44 -1 M-0.42 -2.05 C0.5 -1.9 0.84 -1.5 0.86 -1.1" fill="none" stroke="#46317A" stroke-width=".026" opacity=".7"/>
    </g>
    <path d="M-1.74 -0.36 C-1.82 -0.5 -1.8 -0.68 -1.68 -0.76 C-0.9 -1.04 0.4 -1.12 1.1 -1.36 C1.22 -1.32 1.28 -1.14 1.2 -1 C0.6 -0.74 -0.9 -0.62 -1.74 -0.36Z" fill="url(#cuff)" ${line(0.034)}/>
    ${Array.from({ length: 17 }, (_, i) => {
      const t = (i + 0.7) / 17.4;
      const x = -1.72 + 2.9 * t;
      const y = -0.56 - 0.62 * t + 0.1 * Math.sin(Math.PI * t) * (t - 0.6);
      return `<path d="M${f(x)} ${f(y - 0.13)} q.03 .12 0 .25" fill="none" stroke="#5F4A9B" stroke-width=".02" opacity=".75"/>`;
    }).join('')}
    ${star(-0.02, -0.92, 0.2, { turn: -6, squash: 0.95, sw: 0.026 })}`,
  crown: `
    <g transform="translate(-0.24 -1.16) scale(.86) translate(.24 1.12)">
    ${shadow('M-0.92 -1.2 C-0.5 -1.08 0.15 -1.1 0.55 -1.26', 0.5)}
    <path d="M-0.94 -1.5 L-0.86 -2.12 L-0.56 -1.74 L-0.2 -2.24 L0.14 -1.78 L0.5 -2.18 L0.5 -1.55 C0.2 -1.7 -0.6 -1.68 -0.94 -1.5Z" fill="#B0752E" ${line(0.034)}/>
    <path d="M-1 -1.4 L-1.12 -2.14 L-0.68 -1.72 L-0.24 -2.42 L0.18 -1.74 L0.66 -2.2 L0.62 -1.44 C0.66 -1.3 0.62 -1.2 0.56 -1.18 C0.1 -1.02 -0.5 -1 -0.92 -1.14 C-1 -1.18 -1.02 -1.3 -1 -1.4Z" fill="url(#gold)" ${line(0.035)}/>
    <path d="M-1.06 -2 L-0.7 -1.66 L-0.74 -1.3 L-0.96 -1.36Z M-0.24 -2.3 L-0.24 -1.3 L-0.58 -1.32 L-0.64 -1.7Z" fill="#FFF6D0" opacity=".45"/>
    <path d="M-0.24 -2.3 L0.14 -1.7 L0.12 -1.3 L-0.24 -1.28Z M0.62 -2.06 L0.58 -1.36 L0.3 -1.34 L0.24 -1.72Z" fill="#A9661F" opacity=".32"/>
    <path d="M-1 -1.4 C-0.5 -1.24 0.2 -1.26 0.62 -1.44" fill="none" stroke="#8A531C" stroke-width=".026"/>
    <path d="M-0.93 -1.32 C-0.5 -1.18 0.15 -1.2 0.55 -1.35" fill="none" stroke="#FFF1C0" stroke-width=".022" opacity=".8"/>
    <circle cx="-1.12" cy="-2.18" r=".08" fill="url(#gold)" ${line(0.03)}/><circle cx="0.67" cy="-2.24" r=".08" fill="url(#gold)" ${line(0.03)}/>
    ${star(-0.24, -2.46, 0.17, { sw: 0.022 })}
    ${gem(-0.23, -1.56, 0.12, '#C06BD8')}${gem(-0.74, -1.5, 0.075, '#6FB7E8')}${gem(0.32, -1.52, 0.075, '#6FB7E8')}</g>`,
  tiara: `
    ${shadow('M-1.3 -0.56 Q-0.3 -1.42 0.7 -0.84', 0.34)}
    ${strip(arc(brow), 'url(#silver)', 0.06)}
    ${[
      [0.24, 0.13],
      [0.36, 0.2],
      [0.64, 0.2],
      [0.76, 0.13],
    ]
      .map(([t, s]) => {
        const [x, y] = along(brow, t);
        const lean = (t - 0.5) * 0.24;
        return `<path d="M${f(x - 0.11)} ${f(y - 0.02 + (0.5 - t) * 0.09)} Q${f(x - 0.04 + lean)} ${f(y - s)} ${f(x + lean)} ${f(y - s * 1.7)} Q${f(x + 0.04 + lean)} ${f(y - s)} ${f(x + 0.11)} ${f(y - 0.02 - (0.5 - t) * 0.09)}" fill="url(#silver)" ${line(0.026)}/>
          <circle cx="${f(x + lean)}" cy="${f(y - s * 1.7 - 0.03)}" r=".045" fill="#fff" ${line(0.022)}/>`;
      })
      .join('')}
    <path d="M-0.5 -1.3 Q-0.36 -1.5 -0.31 -1.82 Q-0.24 -1.5 -0.08 -1.32 Q-0.28 -1.22 -0.5 -1.3Z" fill="url(#silver)" ${line(0.03)}/>
    ${gem(-0.3, -1.41, 0.1, '#A884F0')}
    ${star(-0.31, -1.88, 0.15, { sw: 0.02 })}`,
  wreath: `
    ${shadow('M-1.3 -0.5 Q-0.3 -1.36 0.66 -0.8', 0.34)}
    <path d="${arc(brow)}" fill="none" stroke="${ink}" stroke-width=".09" stroke-linecap="round"/>
    <path d="${arc(brow)}" fill="none" stroke="#6E9A6C" stroke-width=".05" stroke-linecap="round"/>
    ${[
      [0.06, 150, 0.8],
      [0.15, -70, 0.9],
      [0.26, 120, 1],
      [0.33, -80, 1.1],
      [0.46, 80, 1.1],
      [0.55, -95, 1.1],
      [0.67, 70, 1],
      [0.76, -60, 1],
      [0.88, 40, 0.8],
      [0.95, -30, 0.7],
    ]
      .map(([t, turn, s]) => {
        const [x, y] = along(brow, t);
        return leaf(f(x), f(y), turn, s);
      })
      .join('')}
    ${[
      [0.02, 0.13, 1, 0.6],
      [0.985, 0.12, 0, 0.55],
      [0.115, 0.19, 2, 0.75],
      [0.9, 0.17, 1, 0.7],
      [0.225, 0.24, 0, 0.88],
      [0.79, 0.22, 2, 0.84],
      [0.355, 0.27, 1, 0.97],
      [0.66, 0.26, 0, 0.94],
      [0.51, 0.32, 2, 1],
    ]
      .map(([t, r, c, squash], i) => {
        const [x, y] = along(brow, t);
        const petal = [
          ['#FFD3E2', '#F090B4'],
          ['#FFF3D6', '#F2C77E'],
          ['#D7C6FB', '#9A7BE0'],
        ][c];
        return flower(x, y - 0.02, r, petal, squash, i * 0.5);
      })
      .join('')}`,
  bunny: `
    ${[
      [0.12, 9, 0.94],
      [-0.86, -20, 1],
    ]
      .map(
        ([
          x,
          turn,
          s,
        ]) => `<g transform="translate(${x} ${x < 0 ? -1.42 : -1.62}) rotate(${turn}) scale(${s})">
      <path d="M-.2 0 C-.36 -.5 -.36 -1.3 -.02 -1.42 C.32 -1.3 .34 -.5 .2 0 C.1 .06 -.1 .06 -.2 0Z" fill="url(#fur)" ${line(0.035)}/>
      <path d="M-.1 -.12 C-.2 -.55 -.2 -1.08 -.02 -1.18 C.17 -1.08 .18 -.55 .1 -.12Z" fill="url(#inner)"/>
      <path d="M-.02 -1.18 C.17 -1.08 .18 -.55 .1 -.12 L.02 -.12 C.08 -.5 .08 -.9 -.02 -1.18Z" fill="#C9648E" opacity=".35"/></g>`,
      )
      .join('')}
    ${shadow('M-1.1 -0.2 C-1.24 -0.9 -0.8 -1.46 0.1 -1.6', 0.3)}
    ${strip(band, 'url(#inner)', 0.11, 0.034)}`,
  kitty: `
    ${[
      [0.24, 14, 0.94],
      [-0.92, -28, 1],
    ]
      .map(
        ([
          x,
          turn,
          s,
        ]) => `<g transform="translate(${x} ${x < 0 ? -1.38 : -1.6}) rotate(${turn}) scale(${s})">
      <path d="M-.36 .06 C-.34 -.3 -.16 -.62 .02 -.74 C.2 -.6 .36 -.28 .36 .06 C.1 .14 -.1 .14 -.36 .06Z" fill="url(#lilac)" ${line(0.035)}/>
      <path d="M-.2 .02 C-.18 -.22 -.08 -.42 .02 -.5 C.12 -.42 .2 -.2 .2 .02Z" fill="url(#inner)"/>
      <path d="M-.3 -.1 C-.26 -.34 -.14 -.56 .02 -.7 L-.02 -.52 C-.12 -.4 -.2 -.2 -.21 0Z" fill="#fff" opacity=".28"/></g>`,
      )
      .join('')}
    ${shadow('M-1.1 -0.2 C-1.24 -0.9 -0.8 -1.46 0.1 -1.6', 0.3)}
    ${strip(band, 'url(#lilac)', 0.11, 0.034)}`,
  headphonesBack: `
    <path d="M-0.4 -1.69 C0.36 -1.79 0.96 -1.36 1 -0.3" fill="none" stroke="${ink}" stroke-width=".25" stroke-linecap="round"/>
    <path d="M-0.4 -1.69 C0.36 -1.79 0.96 -1.36 1 -0.3" fill="none" stroke="#6D55AE" stroke-width=".17" stroke-linecap="round"/>
    <ellipse cx="0.98" cy="-0.06" rx=".2" ry=".4" fill="#5B4796" ${line(0.035)} transform="rotate(8 .98 -.06)"/>
    <ellipse cx="1.06" cy="-0.06" rx=".14" ry=".34" fill="url(#peach)" ${line(0.036)} transform="rotate(8 1.06 -.06)"/>`,
  headphones: `
    ${shadow('M-1.24 -0.2 C-1.3 -1.1 -0.8 -1.6 0.1 -1.6', 0.3)}
    <path d="M-1.36 -0.1 C-1.52 -1.15 -1 -1.77 0.12 -1.73" fill="none" stroke="${ink}" stroke-width=".25" stroke-linecap="round"/>
    <path d="M-1.36 -0.1 C-1.52 -1.15 -1 -1.77 0.12 -1.73" fill="none" stroke="url(#lilac)" stroke-width=".17" stroke-linecap="round"/>
    <path d="M-1.37 -0.68 C-1.31 -1.29 -0.9 -1.73 -0.1 -1.77" fill="none" stroke="#F3ECFF" stroke-width=".035" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="-1.2" cy=".14" rx=".36" ry=".44" fill="#2A1A2C" opacity=".35" filter="url(#soft)"/>
    <ellipse cx="-1.26" cy=".04" rx=".34" ry=".43" fill="#5B4796" ${line(0.035)} transform="rotate(-6 -1.26 .04)"/>
    <ellipse cx="-1.34" cy=".03" rx=".3" ry=".39" fill="url(#peach)" ${line(0.036)} transform="rotate(-6 -1.34 .03)"/>
    <path d="M-1.54 -.1 C-1.5 -.24 -1.4 -.3 -1.32 -.3" fill="none" stroke="#fff" stroke-width=".04" stroke-linecap="round" opacity=".7"/>
    ${star(-1.35, 0.05, 0.18, { sw: 0.022, turn: -6 })}`,
};

/** Draws a column of equal frames into a sheet: `pieces` top to bottom, each seen through `box`. */
function writeSheet(file, pieces, box, unit) {
  const [w, h] = [box.left + box.right, box.up + box.down];
  const px = (n) => Math.round(n * unit);
  const names = Object.keys(pieces);
  const body = names
    .map(
      (name, i) =>
        `<svg x="0" y="${i * px(h)}" width="${px(w)}" height="${px(h)}" viewBox="${-box.left} ${-box.up} ${w} ${h}">${pieces[name]}</svg>`,
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px(w)}" height="${px(h) * names.length}">${defs}${body}</svg>`;
  const image = new Resvg(svg).render();
  writeFileSync(join(root, 'assets/avatar/extras', `${file}.png`), image.asPng());
  return {
    frame: [-box.left, -box.up, w, h],
    names,
    inked: names.map((_, i) => inkedBox(image.pixels, px(w), px(h), i, box, unit)),
  };
}

/** The part of a frame that is drawn on, as [x, y, w, h] in the sheet's own units. */
function inkedBox(pixels, w, h, index, box, unit) {
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (pixels[((index * h + y) * w + x) * 4 + 3] > 110) {
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x + 1);
        y1 = Math.max(y1, y + 1);
      }
  const at = (n) => Math.round((n / unit) * 100) / 100;
  return [at(x0) - box.left, at(y0) - box.up, at(x1 - x0), at(y1 - y0)].map(
    (n) => Math.round(n * 100) / 100,
  );
}

/**
 * A handbag and the hand that holds it. The origin is the middle of the fist
 * and the unit is half its width; the wrist comes in from above. The handle
 * runs under the curled fingers, so the bag is drawn first and the hand over it.
 */
const fist =
  'M-.56 -1.75 C-.6 -1.2 -.98 -.86 -1.04 -.3 C-1.1 .1 -1.08 .5 -.98 .72 C-.88 .94 -.62 .94 -.53 .8 C-.44 .98 -.12 1 -.02 .84 C.08 1 .4 .98 .48 .8 C.58 .92 .86 .88 .94 .64 C1.06 .3 1.06 -.1 1 -.4 C.92 -.86 .6 -1.2 .56 -1.75Z';
const thumb =
  'M.98 -.52 C1.2 -.3 1.14 .1 .86 .22 C.6 .32 .24 .3 .12 .14 C.02 0 .12 -.14 .3 -.14 C.5 -.14 .6 -.24 .66 -.44';
const pouch =
  'M-1.75 2.2 C-2.3 2.75 -2.72 3.9 -2.5 4.7 C-2.3 5.42 -1.3 5.62 0 5.62 C1.3 5.62 2.3 5.42 2.5 4.7 C2.72 3.9 2.3 2.75 1.75 2.2 C1 1.92 -1 1.92 -1.75 2.2Z';
const flap =
  'M-1.8 2.18 C-2.1 2.5 -2.36 2.98 -2.42 3.42 C-2.3 3.86 -1.72 3.94 -1.5 3.62 C-1.4 4.1 -.72 4.22 -.5 3.84 C-.34 4.24 .34 4.24 .5 3.84 C.72 4.22 1.4 4.1 1.5 3.62 C1.72 3.94 2.3 3.86 2.42 3.42 C2.36 2.98 2.1 2.5 1.8 2.18 C1 1.9 -1 1.9 -1.8 2.18Z';
const handle = 'M-1.36 2.3 C-1.5 1.2 -1.2 .44 0 .42 C1.2 .44 1.5 1.2 1.36 2.3';
const held = {
  bag: `
    <ellipse cx=".16" cy="4.1" rx="2.6" ry="1.75" fill="#1A0E1C" opacity=".3" filter="url(#hang)"/>
    <filter id="hang" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".16"/></filter>
    ${strip(handle, '#E79AB9', 0.3, 0.12, 'butt')}
    <path d="M-1.44 2 C-1.5 1.2 -1.16 .52 -.4 .38" fill="none" stroke="#FFD5E4" stroke-width=".09" stroke-linecap="round"/>
    <path d="${pouch}" fill="#A98BE0" ${line(0.15)}/>
    <clipPath id="pouch"><path d="${pouch}"/></clipPath>
    <g clip-path="url(#pouch)">
      <path d="M-3 2 L-1.3 2 L-1.9 4.4 L-1.2 6 L-3 6Z" fill="#CDB6F6" opacity=".7"/>
      <path d="M3 2.4 L1.9 3 L1.7 4.5 L.4 5.2 L-1.8 5.2 L-2.2 6 L3 6Z" fill="#6A4AAE" opacity=".5"/>
      <path d="M-2.4 3.3 C-2.2 4.2 -1.6 4.1 -1.45 3.9 C-1.2 4.4 -.7 4.4 -.5 4.12 C-.3 4.5 .4 4.5 .55 4.12 C.8 4.45 1.4 4.35 1.55 3.9 C1.8 4.15 2.4 4 2.6 3.4 L2.4 2.6 L-2.4 2.6Z" fill="#4A3286" opacity=".5"/>
      ${[
        [-1.75, 4.75, 0.16],
        [1.72, 4.62, 0.17],
        [-0.98, 5.16, 0.11],
        [1, 5.16, 0.12],
      ]
        .map(
          ([x, y, r]) =>
            `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="#FFF0C4" stroke="#FFF0C4" stroke-width=".05"/>`,
        )
        .join('')}
    </g>
    <path d="${flap}" fill="#FFF1E0" ${line(0.13)}/>
    <clipPath id="flap"><path d="${flap}"/></clipPath>
    <g clip-path="url(#flap)"><path d="M3 1.6 L1.3 1.8 L1.5 3 L.6 3.5 L-2.6 3.3 L-2.6 4.6 L3 4.6Z" fill="#E3B7A6" opacity=".5"/></g>
    <path d="M-2.12 3.36 C-2 3.6 -1.76 3.6 -1.62 3.36 C-1.44 3.8 -.8 3.9 -.52 3.54 C-.3 3.94 .3 3.94 .52 3.54 C.8 3.9 1.44 3.8 1.62 3.36 C1.76 3.6 2 3.6 2.12 3.36" fill="none" stroke="#E08BAA" stroke-width=".06" stroke-dasharray=".14 .1" stroke-linecap="round"/>
    ${star(0, 3.72, 0.74, { sw: 0.1 })}
    <g transform="translate(-1.42 2.2) rotate(-14)">
      <path d="M-.06 .1 L-.4 .84 L-.1 .72 L.04 .9 L.12 .1Z" fill="#D9729A" ${line(0.09)}/>
      <path d="M0 0 C-.3 -.5 -.86 -.5 -.84 -.02 C-.84 .44 -.3 .4 0 0Z M0 0 C.3 -.5 .86 -.5 .84 -.02 C.84 .44 .3 .4 0 0Z" fill="#F4A3C0" ${line(0.1)}/>
      <path d="M-.68 -.16 C-.6 -.3 -.44 -.3 -.3 -.2 M.32 -.22 C.46 -.32 .6 -.3 .68 -.14" fill="none" stroke="#FFE2EC" stroke-width=".07" stroke-linecap="round"/>
      <ellipse rx=".17" ry=".19" fill="#F08DB0" ${line(0.09)}/>
    </g>`,
  // White, so it takes the kid's skin tone.
  hand: `<path d="${fist}" fill="#fff"/><path d="${thumb}Z" fill="#fff"/>`,
  handInk: `
    <clipPath id="fist"><path d="${fist}"/></clipPath>
    <g clip-path="url(#fist)">
      <path d="M-1.2 .52 L-.5 .6 L.5 .6 L1.2 .4 L1.2 1.2 L-1.2 1.2Z" fill="#8E3328" opacity=".3"/>
      <path d="M-.7 -1.8 L.7 -1.8 L.7 -1.38 C.3 -1.2 -.3 -1.2 -.7 -1.38Z" fill="#8E3328" opacity=".34"/>
      <path d="M.1 .2 C.3 .42 .8 .42 1.1 .16 L1.1 .5 C.8 .62 .3 .6 .06 .34Z" fill="#8E3328" opacity=".3"/>
      <path d="M-.96 -.34 C-.86 -.7 -.6 -.9 -.4 -1.1 L-.2 -.6 L-.7 -.1Z" fill="#FFF3DF" opacity=".3"/>
    </g>
    <path d="${fist.replace(/Z$/, '')}" fill="none" ${line(0.14)}/>
    <path d="M-.52 .8 C-.6 .5 -.58 .16 -.48 -.1 M-.02 .84 C-.08 .58 -.08 .4 -.02 .2 M.48 .8 C.46 .66 .47 .5 .5 .36" fill="none" ${line(0.1)}/>
    <path d="${thumb}" fill="none" ${line(0.11)}/>`,
};

const lip = '#7A2026';
const curve = (d, sw = 0.045) =>
  `<path d="${d}" fill="none" stroke="${lip}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** An open mouth: dark inside, a tongue, and teeth if it shows them. */
const open = (d, id, tongue, teeth = '') => `
  <clipPath id="${id}"><path d="${d}"/></clipPath>
  <path d="${d}" fill="#6B1B25"/>
  <g clip-path="url(#${id})"><ellipse cx="${tongue[0]}" cy="${tongue[1]}" rx="${tongue[2]}" ry="${tongue[3]}" fill="#EE7D7F"/>${teeth}</g>
  ${curve(`${d}`, 0.034)}`;
/** The smiles, around the middle of the mouth, turned with the head like the hats. */
const smiles = {
  Sweet: curve('M-.17 -.03 C-.1 .08 .1 .08 .17 -.03'),
  Happy: open(
    'M-.2 -.05 C-.08 -.01 .08 -.01 .2 -.05 C.17 .16 -.15 .17 -.2 -.05Z',
    'happy',
    [0.01, 0.13, 0.11, 0.07],
  ),
  'Big grin': open(
    'M-.27 -.09 C-.1 -.03 .1 -.03 .27 -.09 C.25 .22 -.21 .23 -.27 -.09Z',
    'grin',
    [0.01, 0.19, 0.14, 0.09],
    '<path d="M-.27 -.1 C-.1 -.04 .1 -.04 .27 -.1 L.24 0 C.1 .05 -.1 .05 -.24 0Z" fill="#FFFAF0"/>',
  ),
  Cheeky: `${curve('M-.19 -.01 C-.1 .06 .09 .07 .2 -.06')}
    <path d="M.02 .04 C.02 .19 .15 .17 .14 .01Z" fill="#EE7D7F" stroke="${lip}" stroke-width=".03" stroke-linejoin="round"/>`,
  Surprised: open(
    'M0 -.1 C.09 -.1 .11 .01 .1 .05 C.08 .15 -.08 .15 -.1 .05 C-.11 .01 -.09 -.1 0 -.1Z',
    'surprised',
    [0, 0.12, 0.07, 0.05],
  ),
  Shy: curve('M-.12 0 C-.08 .05 -.03 .05 0 .005 C.03 .05 .08 .05 .12 0'),
};

const sheets = {
  worn: writeSheet('worn', pieces, { left: 2.25, right: 1.95, up: 3.05, down: 0.95 }, 144),
  held: writeSheet('held', held, { left: 3, right: 3, up: 2, down: 6 }, 48),
  smiles: writeSheet('smiles', smiles, { left: 0.4, right: 0.4, up: 0.25, down: 0.35 }, 220),
};
writeFileSync(join(root, 'src/avatar/worn.json'), `${JSON.stringify(sheets, null, 2)}\n`);
