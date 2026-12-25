// Draws the glowing stars that twinkle in the picture show's frame and in the
// night sky. Run `node scripts/frame-stars.mjs` after changing it; never edit what it
// writes in assets/brand/frame by hand:
//   star.png   a bright star with long, soft rays
//   spark.png, spark-violet.png  a small round light in each of the frame's colors
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '../assets/brand/frame');
mkdirSync(out, { recursive: true });

function save(name, size, body, [bright, deep] = ['#7fe0ff', '#2f8df0']) {
  const c = size / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><defs>
    <radialGradient id="ray" gradientUnits="userSpaceOnUse" cx="${c}" cy="${c}" r="${c}"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#8fe9ff"/><stop offset=".6" stop-color="#2fb4f5" stop-opacity=".8"/><stop offset="1" stop-color="#1c7fe0" stop-opacity="0"/></radialGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="${bright}" stop-opacity=".95"/><stop offset=".35" stop-color="${deep}" stop-opacity=".5"/><stop offset="1" stop-color="${deep}" stop-opacity="0"/></radialGradient>
    <radialGradient id="core"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#bff3ff" stop-opacity="0"/></radialGradient>
    </defs>${body(c)}</svg>`;
  writeFileSync(join(out, `${name}.png`), new Resvg(svg).render().asPng());
}

/** A ray through the middle, `long` each way, that narrows to nothing at both ends. */
const ray = (c, angle, long, wide) =>
  `<path transform="rotate(${angle} ${c} ${c})" fill="url(#ray)" d="M${c - long} ${c}Q${c} ${c - wide * 0.35} ${c} ${c - wide}Q${c} ${c - wide * 0.35} ${c + long} ${c}Q${c} ${c + wide * 0.35} ${c} ${c + wide}Q${c} ${c + wide * 0.35} ${c - long} ${c}Z"/>`;

save(
  'star',
  240,
  (c) => `<circle cx="${c}" cy="${c}" r="${c * 0.46}" fill="url(#glow)"/>
    ${[28, 62, 118, 152].map((angle) => ray(c, angle, c * 0.56, 9)).join('')}
    ${ray(c, 0, c, 17)}${ray(c, 90, c, 17)}${ray(c, 45, c * 0.42, 9)}${ray(c, 135, c * 0.42, 9)}
    <circle cx="${c}" cy="${c}" r="${c * 0.14}" fill="url(#core)"/>`,
);

const spark = (c) => `<circle cx="${c}" cy="${c}" r="${c}" fill="url(#glow)"/>
    <circle cx="${c}" cy="${c}" r="${c * 0.36}" fill="url(#core)"/>`;
save('spark', 72, spark);
save('spark-violet', 72, spark, ['#e2b0ff', '#a04df5']);
