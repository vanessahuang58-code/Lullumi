// Draws Lullumi's logo and app icons. Run `yarn brand` after changing it;
// never edit the generated files in assets/brand by hand.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/brand');
mkdirSync(out, { recursive: true });

// Keep in step with src/theme/palette.ts.
const c = {
  night: '#1b1748',
  twilight: '#5a46c8',
  honey: '#f6b94a',
  peach: '#ffb59a',
  moonlight: '#fff6e3',
};

/** A five-point star with rounded joins, centered on (x, y). */
function star(x, y, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.48;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="${r * 0.22}" stroke-linejoin="round"/>`;
}

/** The crescent moon cradling a star: lullaby (moon) + lumi (light). */
function mark({ moon = c.honey, starFill = c.moonlight, glow = true } = {}) {
  return `
  ${glow ? `<circle cx="512" cy="512" r="330" fill="url(#glow)"/>` : ''}
  <mask id="crescent"><rect width="1024" height="1024" fill="#fff"/><circle cx="604" cy="430" r="230" fill="#000"/></mask>
  <circle cx="500" cy="520" r="270" fill="${moon}" mask="url(#crescent)"/>
  ${star(612, 470, 118, starFill)}
  ${star(282, 262, 34, starFill)}
  ${star(742, 742, 26, starFill)}`;
}

const defs = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${c.night}"/>
      <stop offset="1" stop-color="${c.twilight}"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="${c.peach}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${c.peach}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${defs}${body}</svg>\n`;

// The logo: the mark on its night-sky tile, used in the app and as the icon.
const logo = svg(`<rect width="1024" height="1024" rx="232" fill="url(#sky)"/>${mark()}`);
// Full-bleed icon: iOS rounds the corners itself.
const icon = svg(`<rect width="1024" height="1024" fill="url(#sky)"/>${mark()}`);
// Splash: the mark alone, shown on the splash background color.
const splash = svg(mark({ glow: false }));

function png(source, size, file) {
  const r = new Resvg(source, { fitTo: { mode: 'width', value: size } });
  writeFileSync(join(out, file), r.render().asPng());
}

writeFileSync(join(out, 'logo.svg'), logo);
png(icon, 1024, 'icon.png');
png(logo, 196, 'favicon.png');
png(splash, 512, 'splash.png');
console.log('Wrote assets/brand: logo.svg, icon.png, favicon.png, splash.png');
