// Draws the character builder's four newest pets, which have no painting yet. Run
// `node scripts/avatar/extras.mjs` after changing it; never edit the generated
// file by hand.
//
// Writes assets/avatar/extras/pets.png: 280 × 300 frames, stacked in the order
// of `pets` below.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'assets/avatar/extras');
mkdirSync(out, { recursive: true });

// The storybook ink and paints, as in the painted kids.
const ink = '#3A2A1E';
const goldDeep = '#D99A3A';
const line = `stroke="${ink}" stroke-linejoin="round" stroke-linecap="round"`;

/** Soft top-lit paint for a fill: a gradient from a lighter to a deeper tone. */
const defs = `
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset="1" stop-color="${goldDeep}"/></linearGradient>
  <linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5468B8"/><stop offset="1" stop-color="#26306E"/></linearGradient>
  <radialGradient id="blush"><stop offset="0" stop-color="#F49A9A" stop-opacity=".75"/><stop offset="1" stop-color="#F49A9A" stop-opacity="0"/></radialGradient>
</defs>`;

function star(x, y, r, fill = 'url(#gold)', sw = 4, inner = 0.48) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * inner;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke-width="${sw}" ${line}/>`;
}

const face = (cx, cy, s = 1, sleepy = false) => `
  ${
    sleepy
      ? `<path d="M${cx - 30 * s} ${cy} q ${10 * s} ${8 * s} ${20 * s} 0 M${cx + 10 * s} ${cy} q ${10 * s} ${8 * s} ${20 * s} 0" fill="none" stroke="${ink}" stroke-width="${5 * s}" stroke-linecap="round"/>`
      : `<ellipse cx="${cx - 22 * s}" cy="${cy}" rx="${10 * s}" ry="${13 * s}" fill="${ink}"/><ellipse cx="${cx + 22 * s}" cy="${cy}" rx="${10 * s}" ry="${13 * s}" fill="${ink}"/>
         <circle cx="${cx - 25 * s}" cy="${cy - 5 * s}" r="${4 * s}" fill="#fff"/><circle cx="${cx + 19 * s}" cy="${cy - 5 * s}" r="${4 * s}" fill="#fff"/>`
  }
  <circle cx="${cx - 40 * s}" cy="${cy + 18 * s}" r="${14 * s}" fill="url(#blush)"/><circle cx="${cx + 40 * s}" cy="${cy + 18 * s}" r="${14 * s}" fill="url(#blush)"/>`;

/** The four newest friends, sitting, drawn in a 280 × 300 frame. */
const pets = {
  bear: `
    <ellipse cx="140" cy="232" rx="92" ry="64" fill="#9A6B47" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="244" rx="52" ry="40" fill="#D9B48C"/>
    <ellipse cx="88" cy="284" rx="34" ry="16" fill="#9A6B47" stroke-width="6" ${line}/>
    <ellipse cx="192" cy="284" rx="34" ry="16" fill="#9A6B47" stroke-width="6" ${line}/>
    <circle cx="76" cy="86" r="28" fill="#9A6B47" stroke-width="7" ${line}/><circle cx="76" cy="86" r="14" fill="#D9B48C"/>
    <circle cx="204" cy="86" r="28" fill="#9A6B47" stroke-width="7" ${line}/><circle cx="204" cy="86" r="14" fill="#D9B48C"/>
    <ellipse cx="140" cy="140" rx="84" ry="72" fill="#A8774F" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="166" rx="38" ry="28" fill="#E3C29C" stroke-width="5" ${line}/>
    <ellipse cx="140" cy="154" rx="12" ry="8" fill="${ink}"/>
    <path d="M128 172 q12 10 24 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
    ${face(140, 132, 1, true)}
    <path d="M70 92 Q120 20 196 70 L210 98 Q140 70 74 108 Z" fill="url(#navy)" stroke-width="7" ${line}/>
    <path d="M196 70 Q232 70 236 112" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="238" cy="120" r="14" fill="#FFF8F0" stroke-width="5" ${line}/>
    ${star(120, 72, 9, 'url(#gold)', 3)}${star(160, 66, 7, 'url(#gold)', 3)}`,
  mouse: `
    <path d="M210 250 C260 250 268 200 240 186" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M210 250 C260 250 268 200 240 186" fill="none" stroke="#E8A9B8" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="140" cy="236" rx="72" ry="58" fill="#B9B4C8" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="248" rx="40" ry="34" fill="#ECE8F2"/>
    <ellipse cx="98" cy="286" rx="26" ry="12" fill="#E8A9B8" stroke-width="6" ${line}/>
    <ellipse cx="182" cy="286" rx="26" ry="12" fill="#E8A9B8" stroke-width="6" ${line}/>
    <circle cx="66" cy="84" r="46" fill="#B9B4C8" stroke-width="7" ${line}/><circle cx="66" cy="84" r="28" fill="#F2BFCB"/>
    <circle cx="214" cy="84" r="46" fill="#B9B4C8" stroke-width="7" ${line}/><circle cx="214" cy="84" r="28" fill="#F2BFCB"/>
    <ellipse cx="140" cy="146" rx="74" ry="64" fill="#C6C1D4" stroke-width="7" ${line}/>
    ${face(140, 140, 0.95)}
    <ellipse cx="140" cy="168" rx="10" ry="7" fill="#E0679A" stroke="${ink}" stroke-width="4"/>
    <path d="M100 168 L60 160 M100 176 L62 182 M180 168 L220 160 M180 176 L218 182" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M190 226 q30 -40 66 -12 l-26 40 z" fill="#FFD66B" stroke-width="6" ${line}/>
    <circle cx="226" cy="222" r="6" fill="#E9B23D"/><circle cx="240" cy="236" r="4" fill="#E9B23D"/>`,
  axolotl: `
    <path d="M200 250 C250 250 262 210 240 196 C232 230 214 236 196 232 Z" fill="#F7B6CC" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="238" rx="76" ry="56" fill="#F7B6CC" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="250" rx="42" ry="32" fill="#FDE1EA"/>
    <ellipse cx="96" cy="286" rx="22" ry="11" fill="#F7B6CC" stroke-width="6" ${line}/>
    <ellipse cx="184" cy="286" rx="22" ry="11" fill="#F7B6CC" stroke-width="6" ${line}/>
    <path d="M60 120 C20 96 22 70 44 78 C48 100 60 106 66 112 M58 140 C10 140 8 112 32 112 C40 128 54 132 62 134 M64 160 C24 176 14 150 34 142 C44 154 56 154 66 152" fill="#E0679A" stroke-width="6" ${line}/>
    <path d="M220 120 C260 96 258 70 236 78 C232 100 220 106 214 112 M222 140 C270 140 272 112 248 112 C240 128 226 132 218 134 M216 160 C256 176 266 150 246 142 C236 154 224 154 214 152" fill="#E0679A" stroke-width="6" ${line}/>
    <ellipse cx="140" cy="142" rx="86" ry="66" fill="#FAC3D6" stroke-width="7" ${line}/>
    ${face(140, 140)}
    <path d="M118 168 q22 18 44 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
  'red-panda': `
    <path d="M206 262 C270 260 270 180 236 160 C226 200 220 230 196 240 Z" fill="#C8562E" stroke-width="7" ${line}/>
    <path d="M246 176 q-14 8 -22 20 M256 204 q-16 6 -26 16 M254 232 q-16 2 -28 12" fill="none" stroke="#6E2A16" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="140" cy="236" rx="74" ry="58" fill="#C8562E" stroke-width="7" ${line}/>
    <ellipse cx="140" cy="248" rx="38" ry="32" fill="#5A2414"/>
    <ellipse cx="98" cy="286" rx="26" ry="12" fill="#3B1A10" stroke-width="6" ${line}/>
    <ellipse cx="182" cy="286" rx="26" ry="12" fill="#3B1A10" stroke-width="6" ${line}/>
    <path d="M52 108 L60 40 L112 80 Z" fill="#C8562E" stroke-width="7" ${line}/><path d="M66 92 L68 60 L96 82 Z" fill="#FFF1E0"/>
    <path d="M228 108 L220 40 L168 80 Z" fill="#C8562E" stroke-width="7" ${line}/><path d="M214 92 L212 60 L184 82 Z" fill="#FFF1E0"/>
    <ellipse cx="140" cy="144" rx="90" ry="68" fill="#D8673A" stroke-width="7" ${line}/>
    <path d="M70 130 q16 -26 40 -14 q-6 22 -40 14 Z M210 130 q-16 -26 -40 -14 q6 22 40 14 Z" fill="#FFF1E0"/>
    <ellipse cx="140" cy="172" rx="42" ry="28" fill="#FFF1E0" stroke-width="5" ${line}/>
    ${face(140, 142)}
    <ellipse cx="140" cy="164" rx="11" ry="7" fill="${ink}"/>
    <path d="M128 178 q12 9 24 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
};

/** Renders SVG frames of one size into one PNG, stacked top to bottom. */
function sheet(file, w, h, frames, viewBox = `0 0 ${w} ${h}`, scale = 1) {
  const body = frames
    .map(
      (f, i) =>
        `<svg x="0" y="${i * h}" width="${w}" height="${h}" viewBox="${viewBox}" overflow="visible">${f}</svg>`,
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h * frames.length}">${defs}${body}</svg>`;
  const png = new Resvg(svg, { fitTo: { mode: 'zoom', value: scale } }).render().asPng();
  writeFileSync(join(out, file), png);
}

sheet('pets.png', 280, 300, Object.values(pets));
console.log('pets:', Object.keys(pets).join(', '));
