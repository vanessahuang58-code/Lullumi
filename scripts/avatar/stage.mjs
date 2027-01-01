// Draws the character builder's stage. Run `node scripts/avatar/stage.mjs` after
// changing it; never edit what it writes in assets/avatar by hand:
//   frame-corner.png  one corner of the gold frame: a clean line with a thin one
//                     inside it, a big star on the bend and a small one along
//                     each edge, fading out so it melts into the galaxy. The
//                     app mirrors it into all four.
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

/** One corner of the frame. */
const inset = 54;
const bend = 66;
const line = (at, r) => `M${at},${size}V${at + r}A${r},${r} 0 0 1 ${at + r},${at}H${size}`;
const goldStar = (x, y, r, turned = 0) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2 + turned;
    const k = i % 2 ? r * 0.5 : r;
    return `${f(x + Math.cos(a) * k)},${f(y + Math.sin(a) * k)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="#F3BD62" stroke="${ink}" stroke-width="${f(r * 0.22)}" stroke-linejoin="round"/>
    ${pts.map((p, i) => `<path d="M${x},${y}L${p}L${pts[(i + 1) % 10]}Z" fill="${i % 2 ? '#E2A04A' : '#FFD98A'}"/>`).join('')}`;
};

const corner = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
<defs>
  <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="54" cy="54" r="480"><stop offset=".45" stop-color="#FFF"/><stop offset="1" stop-color="#000"/></radialGradient>
  <mask id="melt" maskUnits="userSpaceOnUse" x="0" y="0" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="url(#fade)"/></mask>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFE2A0"/><stop offset="1" stop-color="#D9973F"/></linearGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<g mask="url(#melt)" fill="none">
  <path d="${line(inset, bend)}" stroke="#FFD98A" stroke-width="12" opacity=".45" filter="url(#soft)"/>
  <path d="${line(inset, bend)}" stroke="${ink}" stroke-width="15"/>
  <path d="${line(inset, bend)}" stroke="url(#gold)" stroke-width="9"/>
  <path d="${line(74, 52)}" stroke="#FFD98A" stroke-width="2" opacity=".7"/>
</g>
${goldStar(72, 72, 36, -Math.PI / 4)}${goldStar(250, inset, 13)}${goldStar(inset, 250, 13)}</svg>`;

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
for (const [name, drawing] of Object.entries({ 'frame-corner': corner, pedestal, glow }))
  writeFileSync(join(root, `assets/avatar/${name}.png`), new Resvg(drawing).render().asPng());
