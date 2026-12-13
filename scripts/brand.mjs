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

function png(source, size, file) {
  const r = new Resvg(source, { fitTo: { mode: 'width', value: size } });
  writeFileSync(join(out, file), r.render().asPng());
}

png(icon, 1024, 'icon.png');
png(logo, 512, 'logo.png');
png(favicon, 196, 'favicon.png');
png(logo, 512, 'splash.png');
console.log('Wrote assets/brand: icon.png, logo.png, favicon.png, splash.png');
