// Draws the character builder's stage. Run `node scripts/avatar/stage.mjs` after
// changing it; never edit what it writes in assets/avatar by hand:
//   frame-corner.png  one corner of the gold frame: twining vines with curls, a
//                     few leaves and stars, fading out along both edges so it
//                     melts into the galaxy. The app mirrors it into all four.
//   pedestal.png      the round moonstone the kid stands on, 480 × 130 at twice
//                     the size
//   glow.png          the soft light behind the kid
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const size = 560;
const ink = '#2A1730';

const f = (n) => n.toFixed(1);
const lerp = (a, b, t) => a + (b - a) * t;

/** The vine's middle line, from the foot of the side (0) round the corner to the end of the top (1). */
const inset = 54;
const bend = 66;
const straight = size - inset - bend;
const turn = (Math.PI / 2) * bend;
const total = straight * 2 + turn;
function spine(t) {
  const d = t * total;
  if (d < straight) return { x: inset, y: size - d, a: -Math.PI / 2 };
  if (d > straight + turn) return { x: inset + bend + (d - straight - turn), y: inset, a: 0 };
  const a = Math.PI + (d - straight) / bend;
  const c = inset + bend;
  return { x: c + Math.cos(a) * bend, y: c + Math.sin(a) * bend, a: a + Math.PI / 2 };
}
/** A point `off` to the left of the vine's middle, that is toward the outside. */
function beside(t, off) {
  const { x, y, a } = spine(t);
  return [x + Math.sin(a) * off, y - Math.cos(a) * off];
}

/** A stroke that swells and thins, as one inked gold shape with a light along it. */
function ribbon(points, width) {
  const left = [];
  const right = [];
  points.forEach(([x, y], i) => {
    const [px, py] = points[Math.max(0, i - 1)];
    const [nx, ny] = points[Math.min(points.length - 1, i + 1)];
    const len = Math.hypot(nx - px, ny - py) || 1;
    const w = width(i / (points.length - 1)) / 2;
    const [ox, oy] = [(-(ny - py) / len) * w, ((nx - px) / len) * w];
    left.push([x + ox, y + oy]);
    right.unshift([x - ox, y - oy]);
  });
  const d = `M${[...left, ...right].map((p) => p.map(f).join(' ')).join(' L')}Z`;
  const shine = points.filter((_, i) => i > points.length * 0.12 && i < points.length * 0.86);
  return `<path d="${d}" fill="${ink}" stroke="${ink}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="${d}" fill="url(#gold)"/>
    <path d="M${shine.map((p) => p.map(f).join(' ')).join(' L')}" fill="none" stroke="#FFF3C4" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>`;
}

/** One strand of the twist, weaving from side to side of the vine. */
const strand = (phase, sway, wide, from = 0.02, to = 0.98) =>
  ribbon(
    Array.from({ length: 150 }, (_, i) => {
      const u = i / 149;
      const t = lerp(from, to, u);
      return beside(t, Math.sin(u * Math.PI * 7 + phase) * sway * Math.sin(Math.PI * u) ** 0.5);
    }),
    (u) => wide * Math.min(1, Math.sin(Math.PI * u) * 1.7 + 0.12),
  );

/** A curl growing off the vine: `side` 1 turns outward, -1 inward; `on` 1 runs toward the top's end. */
function curl(t, r, side, on, turns = 1.55) {
  const [x0, y0] = beside(t, 0);
  const { a } = spine(t);
  const start = on > 0 ? a : a + Math.PI;
  const spin = -side * on;
  const points = [];
  // Leave along the vine, then wind in to the middle of the curl.
  const cx = x0 + Math.cos(start) * r * 1.5 + Math.cos(start + (spin * Math.PI) / 2) * r;
  const cy = y0 + Math.sin(start) * r * 1.5 + Math.sin(start + (spin * Math.PI) / 2) * r;
  for (let i = 0; i < 14; i++)
    points.push([
      x0 + Math.cos(start) * r * 1.5 * (i / 14),
      y0 + Math.sin(start) * r * 1.5 * (i / 14),
    ]);
  for (let i = 0; i <= 70; i++) {
    const u = i / 70;
    const at = start - (spin * Math.PI) / 2 + spin * u * turns * 2 * Math.PI;
    const rr = r * (1 - u) ** 0.8 * 0.94 + r * 0.06;
    points.push([cx + Math.cos(at) * rr, cy + Math.sin(at) * rr]);
  }
  const [ex, ey] = points.at(-1);
  return `${ribbon(points, (u) => lerp(3, 8, Math.sin(Math.PI * Math.min(1, u * 1.1))) * (r / 26) ** 0.4)}
    <circle cx="${f(ex)}" cy="${f(ey)}" r="${f(r * 0.17)}" fill="url(#gold)" stroke="${ink}" stroke-width="2.2"/>`;
}

/** A leaf at a point beside the vine, turned `deg` from the vine's direction. */
function leaf(t, off, deg, s, tone = 'leaf') {
  const [x, y] = beside(t, off);
  const a = (spine(t).a * 180) / Math.PI + deg;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})">
    <path d="M-10 0 L2 0" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 0 C10 -26 40 -30 66 -3 C42 22 12 22 0 0Z" fill="url(#${tone})" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M0 0 C22 -4 44 -5 66 -3 C42 22 12 22 0 0Z" fill="#12323F" opacity=".3"/>
    <path d="M2 0 C22 -4 42 -5 60 -3 M16 -2 L25 -15 M29 -4 L39 -16 M17 -2 L28 9 M31 -4 L43 7" fill="none" stroke="#D9F0C4" stroke-width="1.5" stroke-linecap="round" opacity=".7"/></g>`;
}

/** A gold plume, like a brushed feather. */
function plume(t, off, deg, s) {
  const [x, y] = beside(t, off);
  const a = (spine(t).a * 180) / Math.PI + deg;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})"><path d="M0 0 C14 -14 34 -20 54 -14 C46 -2 26 6 0 0Z" fill="url(#gold)" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 -3 C20 -10 32 -13 44 -12" fill="none" stroke="#FFF3C4" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>`;
}

function star(x, y, r, turned = 0) {
  const at = (i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2 + turned;
    const k = i % 2 ? r * 0.5 : r;
    return [x + Math.cos(a) * k, y + Math.sin(a) * k];
  };
  const pts = Array.from({ length: 10 }, (_, i) => at(i));
  const shape = pts.map((p) => p.map(f).join(',')).join(' ');
  return `<polygon points="${shape}" fill="url(#gold)" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><polygon points="${shape}" fill="url(#gold)"/>
    ${pts.map((p, i) => `<polygon points="${f(x)},${f(y)} ${p.map(f).join(',')} ${pts[(i + 1) % 10].map(f).join(',')}" fill="${i % 2 ? '#8F5A1E' : '#FFF6D0'}" opacity="${i % 2 ? 0.28 : 0.34}"/>`).join('')}`;
}
const twinkle = (x, y, r, o = 0.9) =>
  `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="#FFF3D0" opacity="${o}"/>`;

const vine = `
  ${leaf(0.2, 4, 150, 0.62, 'dusk')}${leaf(0.8, 4, 24, 0.62, 'dusk')}
  ${leaf(0.33, -4, -118, 0.7)}${leaf(0.68, -4, -52, 0.72)}
  ${curl(0.36, 22, -1, -1)}${curl(0.64, 22, -1, 1)}
  ${curl(0.13, 13, -1, -1, 1.3)}${curl(0.87, 13, -1, 1, 1.3)}
  ${curl(0.27, 14, 1, -1, 1.3)}${curl(0.73, 14, 1, 1, 1.3)}
  ${strand(0, 9, 6.5)}${strand(2.1, 11, 5, 0.06, 0.94)}${strand(4.2, 10, 7, 0.1, 0.9)}
  ${curl(0.5, 27, -1, -1)}${curl(0.5, 27, -1, 1)}
  ${plume(0.42, 6, 148, 0.8)}${plume(0.58, 6, 14, 0.8)}
  ${plume(0.24, -4, -160, 0.6)}${plume(0.77, -4, -26, 0.6)}
  ${leaf(0.415, 4, 122, 0.72)}${leaf(0.585, 4, 48, 0.74)}
  ${leaf(0.29, 2, 160, 0.56)}${leaf(0.715, 2, 18, 0.58)}
  ${star(63, 63, 25, -0.3)}
  ${star(...beside(0.24, -15), 9, 0.2)}${star(...beside(0.765, -16), 9, -0.2)}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<defs>
  <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="90" y2="110" spreadMethod="reflect"><stop offset="0" stop-color="#FFE9AE"/><stop offset=".45" stop-color="#EDB95A"/><stop offset="1" stop-color="#B87A30"/></linearGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#3F8F77"/><stop offset="1" stop-color="#8CCB93"/></linearGradient>
  <linearGradient id="dusk" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#3B6E8E"/><stop offset="1" stop-color="#6DB3A6"/></linearGradient>
  <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${size}"><stop offset=".56" stop-color="#fff"/><stop offset=".96" stop-color="#000"/></radialGradient>
  <mask id="melt"><rect width="${size}" height="${size}" fill="url(#fade)"/></mask>
  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .78  0 0 0 0 .5  0 0 0 .5 0"/></filter>
</defs>
<g mask="url(#melt)"><g filter="url(#glow)">${vine}</g>${vine}
${twinkle(140, 118, 9)}${twinkle(110, 178, 6, 0.8)}${twinkle(214, 104, 6, 0.8)}${twinkle(118, 250, 5, 0.7)}${twinkle(292, 112, 5, 0.7)}</g></svg>`;
writeFileSync(join(root, 'assets/avatar/frame-corner.png'), new Resvg(svg).render().asPng());

/** The round stone: a glowing top, a gold rim and a carved side. */
const chips = [
  [96, 40, 30],
  [150, 62, 40],
  [214, 34, 46],
  [268, 66, 44],
  [332, 40, 38],
  [386, 56, 26],
  [240, 48, 26],
  [120, 26, 26],
  [306, 22, 30],
]
  .map(
    ([x, y, r], i) =>
      `<path d="M${x - r} ${y} L${x - r * 0.3} ${y - r * 0.26} L${x + r * 0.7} ${y - r * 0.16} L${x + r} ${y + r * 0.1} L${x + r * 0.1} ${y + r * 0.26}Z" fill="${i % 2 ? '#C9C4FF' : '#5F5AB8'}" opacity=".32"/>`,
  )
  .join('');
const studs = [-0.82, -0.56, -0.29, 0, 0.29, 0.56, 0.82]
  .map((k) => {
    const x = 240 + Math.sin(k * 1.45) * 222;
    const y = 48 + Math.cos(k * 1.45) * 41 + 22;
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(0.35 + Math.cos(k * 1.3) * 0.65)} 1)">${star(0, 0, 9)}</g>`;
  })
  .join('');
const pedestal = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="260" viewBox="0 0 480 130">
<defs>
  <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="40" spreadMethod="reflect"><stop offset="0" stop-color="#FFE9AE"/><stop offset=".45" stop-color="#EDB95A"/><stop offset="1" stop-color="#B87A30"/></linearGradient>
  <radialGradient id="top" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#C6C0FF"/><stop offset=".55" stop-color="#8C86E0"/><stop offset="1" stop-color="#5D55AE"/></radialGradient>
  <linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A3380"/><stop offset=".45" stop-color="#6A61BE"/><stop offset="1" stop-color="#2C2666"/></linearGradient>
  <clipPath id="face"><ellipse cx="240" cy="48" rx="218" ry="40"/></clipPath>
</defs>
<path d="M12 50 L18 84 C40 110 130 124 240 124 C350 124 440 110 462 84 L468 50Z" fill="url(#side)" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>
<ellipse cx="240" cy="50" rx="229" ry="46" fill="url(#gold)" stroke="${ink}" stroke-width="3"/>
<ellipse cx="240" cy="48" rx="218" ry="40" fill="url(#top)" stroke="${ink}" stroke-width="2.4"/>
<g clip-path="url(#face)">${chips}</g>
${studs}
</svg>`;
const glow = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><defs><radialGradient id="g"><stop offset="0" stop-color="#E6DBFF" stop-opacity=".62"/><stop offset=".45" stop-color="#A79BFF" stop-opacity=".3"/><stop offset="1" stop-color="#7C6BF0" stop-opacity="0"/></radialGradient></defs><rect width="256" height="256" fill="url(#g)"/></svg>`;
for (const [name, drawing] of Object.entries({ pedestal, glow }))
  writeFileSync(join(root, `assets/avatar/${name}.png`), new Resvg(drawing).render().asPng());
