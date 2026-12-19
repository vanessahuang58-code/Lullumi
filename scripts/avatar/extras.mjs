// Draws the character builder's extra pieces that have no painting yet: more
// accessories, the four newest pets, and the hairstyle sketches. Run
// `node scripts/avatar/extras.mjs` after changing it; never edit the generated
// files in assets/avatar/extras by hand.
//
// Writes, each a sprite sheet of equal frames stacked top to bottom:
//   accessories.png  260 × 210 frames, in the order of `accessories` below
//   pets.png         280 × 300 frames, in the order of `pets` below
//   hair-face.png    128 × 104 frames: a face for each hairstyle sketch
//   hair-shape.png   128 × 104 frames: that sketch's hair in white, tinted in the app
//   hair-line.png    128 × 104 frames: that hair's ink outline, laid on top
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'assets/avatar/extras');
mkdirSync(out, { recursive: true });

// The storybook ink and paints, as in the painted kids.
const ink = '#3A2A1E';
const gold = '#F4C95A';
const goldDeep = '#D99A3A';
const line = `stroke="${ink}" stroke-linejoin="round" stroke-linecap="round"`;

/** Soft top-lit paint for a fill: a gradient from a lighter to a deeper tone. */
const defs = `
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset="1" stop-color="${goldDeep}"/></linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B9B4D6"/></linearGradient>
  <linearGradient id="pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC2DA"/><stop offset="1" stop-color="#E0679A"/></linearGradient>
  <linearGradient id="lilac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3D6FF"/><stop offset="1" stop-color="#8D6FD1"/></linearGradient>
  <linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5468B8"/><stop offset="1" stop-color="#26306E"/></linearGradient>
  <linearGradient id="lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7B4B8E"/><stop offset="1" stop-color="#3B2150"/></linearGradient>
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

const gem = (x, y, r, fill) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="3.5" ${line}/>
   <circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.3}" fill="#fff" opacity=".8"/>`;

const shine = (d) =>
  `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>`;

const heart = (cx, cy, r, fill, sw = 5) =>
  `<path d="M${cx} ${cy + r * 0.9} C${cx - r * 1.5} ${cy - r * 0.1} ${cx - r * 0.9} ${cy - r * 1.25} ${cx} ${cy - r * 0.45} C${cx + r * 0.9} ${cy - r * 1.25} ${cx + r * 1.5} ${cy - r * 0.1} ${cx} ${cy + r * 0.9} Z" fill="${fill}" stroke-width="${sw}" ${line}/>`;

function flower(cx, cy, r, petal, middle = gold) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    s += `<circle cx="${(cx + Math.cos(a) * r * 0.62).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.62).toFixed(1)}" r="${(r * 0.48).toFixed(1)}" fill="${petal}" stroke-width="3.5" ${line}/>`;
  }
  return (
    s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.32}" fill="${middle}" stroke-width="3" ${line}/>`
  );
}

const leaf = (x, y, a) =>
  `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y} q 16 -14 30 0 q -14 14 -30 0 Z" fill="#7FB77E" stroke-width="3" ${line}/>`;

/** Each new accessory, drawn centred in a 260 × 210 frame. */
const accessories = {
  crown: `
    <path d="M40 160 L30 70 L82 112 L130 40 L178 112 L230 70 L220 160 Z" fill="url(#gold)" stroke-width="7" ${line}/>
    <path d="M40 160 Q130 180 220 160 L222 186 Q130 206 38 186 Z" fill="url(#gold)" stroke-width="7" ${line}/>
    <circle cx="30" cy="62" r="12" fill="url(#gold)" stroke-width="5" ${line}/>
    <circle cx="130" cy="32" r="13" fill="url(#gold)" stroke-width="5" ${line}/>
    <circle cx="230" cy="62" r="12" fill="url(#gold)" stroke-width="5" ${line}/>
    ${gem(130, 122, 18, 'url(#pink)')}${gem(78, 140, 12, '#7FC8E8')}${gem(182, 140, 12, '#7FC8E8')}
    ${gem(90, 183, 7, '#B48CF0')}${gem(130, 187, 8, '#E0679A')}${gem(170, 183, 7, '#B48CF0')}
    ${shine('M58 150 L52 100')}`,
  tiara: `
    <path d="M22 178 Q130 120 238 178" fill="none" stroke="${ink}" stroke-width="20" stroke-linecap="round"/>
    <path d="M22 178 Q130 120 238 178" fill="none" stroke="url(#silver)" stroke-width="11" stroke-linecap="round"/>
    <path d="M64 150 L82 108 L100 140 L130 62 L160 140 L178 108 L196 150" fill="url(#silver)" stroke-width="6" ${line}/>
    ${gem(130, 116, 16, '#B48CF0')}${gem(82, 128, 8, 'url(#pink)')}${gem(178, 128, 8, 'url(#pink)')}
    ${star(130, 62, 14, 'url(#gold)', 4)}`,
  'flower-crown': `
    <path d="M18 168 Q130 112 242 168" fill="none" stroke="${ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M18 168 Q130 112 242 168" fill="none" stroke="#7FB77E" stroke-width="7" stroke-linecap="round"/>
    ${leaf(40, 150, -40)}${leaf(196, 132, 20)}${leaf(92, 128, -70)}${leaf(150, 120, -110)}
    ${flower(36, 162, 26, '#FFC2DA')}${flower(84, 138, 30, '#FFF1C4')}${flower(130, 128, 34, '#C9B6FF')}
    ${flower(176, 138, 30, '#FFC2DA')}${flower(224, 162, 26, '#FFF1C4')}`,
  'star-earring': `
    <circle cx="130" cy="40" r="14" fill="url(#gold)" stroke-width="6" ${line}/>
    <path d="M130 54 L130 92" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>
    <path d="M130 54 L130 92" stroke="${gold}" stroke-width="4" stroke-linecap="round"/>
    ${star(130, 132, 52, 'url(#gold)', 8)}${shine('M112 118 L124 108')}`,
  'hoop-earring': `
    <circle cx="130" cy="112" r="70" fill="none" stroke="${ink}" stroke-width="28"/>
    <circle cx="130" cy="112" r="70" fill="none" stroke="url(#gold)" stroke-width="16"/>
    ${shine('M78 76 Q90 60 108 52')}`,
  'heart-clip': `
    <rect x="34" y="90" width="192" height="30" rx="15" fill="url(#silver)" stroke-width="6" ${line}/>
    ${heart(130, 108, 70, 'url(#pink)', 8)}${shine('M92 76 Q100 62 116 60')}`,
  'butterfly-clip': `
    <path d="M130 105 C90 20 20 30 30 90 C36 125 90 120 130 105 Z" fill="url(#lilac)" stroke-width="7" ${line}/>
    <path d="M130 105 C170 20 240 30 230 90 C224 125 170 120 130 105 Z" fill="url(#lilac)" stroke-width="7" ${line}/>
    <path d="M130 110 C96 120 52 150 70 185 C88 200 120 160 130 110 Z" fill="url(#pink)" stroke-width="7" ${line}/>
    <path d="M130 110 C164 120 208 150 190 185 C172 200 140 160 130 110 Z" fill="url(#pink)" stroke-width="7" ${line}/>
    <ellipse cx="130" cy="112" rx="11" ry="40" fill="${ink}"/>
    ${star(70, 78, 13, 'url(#gold)', 3)}${star(190, 78, 13, 'url(#gold)', 3)}`,
  'bunny-ears': `
    <path d="M24 196 Q130 140 236 196" fill="none" stroke="${ink}" stroke-width="22" stroke-linecap="round"/>
    <path d="M24 196 Q130 140 236 196" fill="none" stroke="url(#pink)" stroke-width="12" stroke-linecap="round"/>
    <path d="M78 170 C40 90 56 6 88 8 C118 10 118 90 104 164 Z" fill="#FFF8F0" stroke-width="7" ${line}/>
    <path d="M86 150 C66 96 74 36 88 30 C102 34 102 96 96 150 Z" fill="url(#pink)"/>
    <path d="M156 164 C142 90 142 10 172 8 C204 6 220 90 182 170 Z" fill="#FFF8F0" stroke-width="7" ${line}/>
    <path d="M164 150 C158 96 158 34 172 30 C186 36 194 96 174 150 Z" fill="url(#pink)"/>`,
  'cat-ears': `
    <path d="M24 196 Q130 140 236 196" fill="none" stroke="${ink}" stroke-width="22" stroke-linecap="round"/>
    <path d="M24 196 Q130 140 236 196" fill="none" stroke="url(#lilac)" stroke-width="12" stroke-linecap="round"/>
    <path d="M44 178 L60 52 L128 150 Z" fill="url(#lilac)" stroke-width="7" ${line}/>
    <path d="M62 160 L68 88 L106 146 Z" fill="url(#pink)"/>
    <path d="M216 178 L200 52 L132 150 Z" fill="url(#lilac)" stroke-width="7" ${line}/>
    <path d="M198 160 L192 88 L154 146 Z" fill="url(#pink)"/>
    ${star(130, 158, 15, 'url(#gold)', 4)}`,
  'heart-glasses': `
    <path d="M118 96 Q130 84 142 96" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>
    ${heart(66, 104, 56, 'url(#lens)', 9)}${heart(194, 104, 56, 'url(#lens)', 9)}
    <path d="M8 86 L-6 80" stroke="${ink}" stroke-width="9"/>
    <path d="M252 86 L266 80" stroke="${ink}" stroke-width="9"/>
    ${shine('M44 82 Q52 72 64 72')}${shine('M172 82 Q180 72 192 72')}`,
  'star-necklace': `
    <path d="M20 20 Q130 150 240 20" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    <path d="M20 20 Q130 150 240 20" fill="none" stroke="${gold}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>
    ${star(130, 132, 46, 'url(#gold)', 7)}${shine('M114 118 L124 110')}`,
  'bow-tie': `
    <path d="M130 105 L36 52 Q20 105 36 158 Z" fill="url(#navy)" stroke-width="8" ${line}/>
    <path d="M130 105 L224 52 Q240 105 224 158 Z" fill="url(#navy)" stroke-width="8" ${line}/>
    <rect x="108" y="80" width="44" height="50" rx="14" fill="url(#navy)" stroke-width="8" ${line}/>
    ${star(130, 105, 15, 'url(#gold)', 3)}
    <circle cx="70" cy="90" r="6" fill="${gold}"/><circle cx="64" cy="124" r="6" fill="${gold}"/>
    <circle cx="190" cy="90" r="6" fill="${gold}"/><circle cx="196" cy="124" r="6" fill="${gold}"/>`,
};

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

// The hairstyle sketches from the builder canvas (60 × 50 drawing space, shown in a 128 × 104 frame).
const hairSketches = [
  [
    'M15 28 C14 14 22 8 32 8 C40 4 48 8 46 16 C47 22 45 26 45 28 C40 22 30 20 22 22 C19 23 17 26 15 28 Z',
    'M30 9 C34 12 38 13 43 12',
  ],
  [
    'M15.5 27 C15 15 22 11 30 11 C38 11 45 15 44.5 27 C42 21 38 18 30 18 C22 18 18 21 15.5 27 Z',
    'M22 14 C25 13 28 13 31 14',
  ],
  [
    'M15 30 C13 16 21 9 30 9 C40 9 47 16 45 30 L42 24 L39 29 L36 23 L32 28 L29 22 L25 28 L22 23 L19 29 Z',
    'M24 12 L27 16 M33 11 L35 15',
  ],
  [
    'M15 28 L14 18 L19 20 L19 9 L25 15 L28 5 L32 14 L37 6 L39 16 L45 11 L44 20 L47 21 L45 28 C40 21 21 21 15 28 Z',
    'M28 12 L29 18 M37 12 L36 18',
  ],
  [
    'M15 29 C10 26 12 19 16 18 C15 12 21 9 25 11 C27 6 34 6 36 10 C41 8 46 12 44 17 C49 19 48 26 45 29 C40 22 21 22 15 29 Z',
    'M20 17 C22 15 24 17 22 19 M29 12 C31 10 33 12 31 14 M38 15 C40 13 42 15 40 17',
  ],
  [
    'M15 28 C14 15 22 10 31 10 C40 10 46 15 45 28 C44 22 41 19 38 18 C33 16 26 17 22 20 C19 22 17 25 15 28 Z',
    'M24 11 C25 15 27 17 28 18',
  ],
  [
    'M15.5 26 C16 15 22 12 30 12 C38 12 44 15 44.5 26 C40 20 20 20 15.5 26 Z',
    'M22 16 L22.5 16 M28 14 L28.5 14 M34 15 L34.5 15 M39 18 L39.5 18',
  ],
  [
    'M15 28 C14 15 22 10 30 10 C38 10 46 15 45 28 L45 23 C38 21 22 21 15 23 Z',
    'M20 22 L20 18 M26 21.5 L26 17 M32 21.5 L32 17 M38 22 L38 18',
  ],
  [
    'M15 26 C15 14 22 9 31 9 C41 9 47 14 46 22 C42 20 37 21 33 25 C28 29 22 29 18 26 C17 27 16 27 15 26 Z',
    'M24 13 C30 12 38 14 43 18',
  ],
];

const sketchFace = `
  <path d="M13 29 C11 27 11 33 14 33 M47 29 C49 27 49 33 46 33" fill="#F2B98E" stroke="${ink}" stroke-width="1.6"/>
  <path d="M15 30 C15 19 22 14 30 14 C38 14 45 19 45 30 C45 39 38 45 30 45 C22 45 15 39 15 30 Z" fill="#F2B98E" stroke="${ink}" stroke-width="1.8"/>
  <path d="M24.5 31 L24.5 32.5 M35.5 31 L35.5 32.5" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M27 38 C29 39.5 31 39.5 33 38" fill="none" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>`;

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

sheet('accessories.png', 260, 210, Object.values(accessories));
sheet('pets.png', 280, 300, Object.values(pets));
sheet(
  'hair-face.png',
  128,
  104,
  hairSketches.map(() => sketchFace),
  '9 3 42 44',
);
sheet(
  'hair-shape.png',
  128,
  104,
  hairSketches.map(([d, detail]) => `<path d="${d}" fill="#fff"/>`),
  '9 3 42 44',
);
sheet(
  'hair-line.png',
  128,
  104,
  hairSketches.map(
    ([d, detail]) =>
      `<path d="${d}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="${detail}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/>`,
  ),
  '9 3 42 44',
);
console.log('accessories:', Object.keys(accessories).join(', '));
console.log('pets:', Object.keys(pets).join(', '));
