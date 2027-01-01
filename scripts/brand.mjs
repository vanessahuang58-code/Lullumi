// Cuts Lullumi's logo and app icons from the logo picture. Run `yarn brand` after changing it;
// never edit the generated files in assets/brand by hand.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/brand');
mkdirSync(out, { recursive: true });

// The app logo is Vanessa's drawing of the purple star pup reading on the moon
// (assets/brand/source/app-logo.png, a full-bleed square). Every size is cut from it.
const sourceFile = join(root, 'assets/brand/source/app-logo.png');
const sourceSize = 1254;
const source = `data:image/png;base64,${readFileSync(sourceFile).toString('base64')}`;

// Keep in step with src/theme/palette.ts.
const c = { night: '#1b1748', honey: '#f6b94a', moonlight: '#fff6e3' };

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

/** The logo picture, optionally zoomed to `crop` (x, y, size in source pixels) and rounded. */
function svg({ crop = [0, 0, sourceSize], radius = 0 } = {}) {
  const [x, y, size] = crop;
  const rx = (radius * size).toFixed(1);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}" width="1024" height="1024">
  <defs><clipPath id="tile"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${rx}"/></clipPath></defs>
  <image href="${source}" width="${sourceSize}" height="${sourceSize}" clip-path="url(#tile)"/>
</svg>
`;
}

// Full-bleed icon: iOS rounds the corners itself.
const icon = svg();
// The logo on a rounded tile, for the app and the splash screen.
const logo = svg({ radius: 0.225 });
// The browser tab is tiny, so the favicon zooms in on the pup's face, star and book.
const favicon = svg({ crop: [230, 190, 840], radius: 0.225 });

function png(source, size, file, folder = out) {
  const r = new Resvg(source, { fitTo: { mode: 'width', value: size } });
  writeFileSync(join(folder, file), r.render().asPng());
}

png(icon, 1024, 'icon.png');
png(logo, 512, 'logo.png');
png(favicon, 196, 'favicon.png');
png(logo, 512, 'splash.png');
// What a phone shows when a family adds Lullumi to its home screen (public/manifest.json).
const icons = join(root, 'public/icons');
mkdirSync(icons, { recursive: true });
png(icon, 180, 'apple-touch-icon.png', icons);
png(icon, 192, 'icon-192.png', icons);
png(icon, 512, 'icon-512.png', icons);
console.log('Wrote assets/brand: icon.png, logo.png, favicon.png, splash.png');

/**
 * The website's mouse arrow: puffy gold with a dark outline, so it shows on
 * any sky. Its tip is at (3, 3) of 32, which src/theme/cursor.ts repeats.
 */
const arrow = (extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <defs><linearGradient id="gold" x1="0" y1="0" x2="0.7" y2="1">
    <stop offset="0" stop-color="#ffe9a8"/><stop offset="0.45" stop-color="${c.honey}"/><stop offset="1" stop-color="#e08a2c"/>
  </linearGradient></defs>
  <g stroke-linejoin="round" stroke-linecap="round">
    <path d="M4.5 4.5 L9 22.5 L13 17.2 L18.6 23.4 L22.4 19.8 L16.6 13.8 L22.4 10.4 Z" fill="${c.night}" stroke="${c.night}" stroke-width="5"/>
    <path d="M4.5 4.5 L9 22.5 L13 17.2 L18.6 23.4 L22.4 19.8 L16.6 13.8 L22.4 10.4 Z" fill="url(#gold)" stroke="url(#gold)" stroke-width="2.2"/>
    <path d="M6.2 7 L8.6 16.4" stroke="${c.moonlight}" stroke-width="1.5" fill="none" opacity="0.9"/>
  </g>${extra}</svg>`;
/** Over something to press, stars light up beside the arrow. */
const spark = (x, y, r) =>
  `<g stroke="${c.night}" stroke-width="1.6" paint-order="stroke">${star(x, y, r, c.moonlight)}</g>`;
const cursors = join(root, 'public/cursors');
mkdirSync(cursors, { recursive: true });
for (const [name, source] of [
  ['arrow', arrow()],
  ['arrow-press', arrow(`${spark(25.5, 5.5, 3.6)}${spark(6, 27.5, 2.6)}`)],
]) {
  for (const scale of [1, 2]) {
    png(source, 32 * scale, `${name}@${scale}x.png`, cursors);
  }
}
console.log('Wrote public/cursors: arrow and arrow-press, at 1x and 2x');
