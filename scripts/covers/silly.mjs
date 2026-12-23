// Draws Lullumi's own version of each trend character (src/storyMaker/sillyFriends.ts):
// a cut-out with nothing behind it, which stands in front of a made story's
// picture. The looks are ours, never copied from the originals. Writes
// assets/silly-friends/<id>.webp and src/storyMaker/sillyPictures.ts. Run
// `node scripts/covers/silly.mjs` after changing them.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { animal, face, robot } from './characters.mjs';
import { INK, Paint, at, dark, f, filters, hash, ink, light } from './lib.mjs';
import { importName, openPainter } from './paint.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'assets/silly-friends');
const size = 320;

const inked = (body) => `<g filter="url(#ink)">${body}</g>`;

/** Two short legs in big shoes, with the feet at y 130. */
const shoes = (p, color, { x = 34, top = 70, leg = INK } = {}) =>
  [-x, x]
    .map(
      (at) =>
        `<path d="M${at},${top} V112" stroke="${leg}" stroke-width="14" stroke-linecap="round"/><path d="M${at - 28},132 C${at - 34},104 ${at - 6},104 ${at + 4},108 C${at + 16},116 ${at + 34},114 ${at + 34},132Z" fill="${p.fill(color)}" ${ink(3.5)}/><path d="M${at - 28},132 H${at + 34}" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/><path d="M${at - 8},112 l10,6 M${at - 14},118 l10,6" ${ink(2.5)}/>`,
    )
    .join('');

const banana = (p) =>
  `<path d="M-128,40 C-110,136 110,136 128,40 C140,36 146,48 140,60 C116,172 -116,172 -140,60 C-146,48 -140,36 -128,40Z" fill="${p.fill('#ffd84a')}" ${ink(4)}/><path d="M-116,80 C-70,140 70,140 116,80" fill="none" stroke="#fff3b0" stroke-width="7" opacity="0.8"/>`;

const drawings = {
  drum: (p) =>
    inked(`<path d="M-66,10 C-110,0 -118,-40 -112,-66 M66,10 C110,0 118,-40 112,-66" fill="none" stroke="#a8683a" stroke-width="15" stroke-linecap="round"/>
<path d="M-140,-96 L-92,-46 M140,-96 L92,-46" stroke="#f0cc7a" stroke-width="11" stroke-linecap="round"/><circle cx="-142" cy="-98" r="13" fill="#e86a7a" ${ink(3)}/><circle cx="142" cy="-98" r="13" fill="#e86a7a" ${ink(3)}/>
${shoes(p, '#5aa8e0', { leg: '#8a5530' })}
<path d="M-68,-90 C-84,-20 -84,40 -62,92 C-20,106 20,106 62,92 C84,40 84,-20 68,-90Z" fill="${p.fill('#b9783f')}" ${ink(4)}/><ellipse cx="0" cy="-90" rx="68" ry="22" fill="${p.fill('#f6ead0')}" ${ink(4)}/>
<path d="M-74,-52 Q0,-34 74,-52 M-72,66 Q0,86 72,66" fill="none" stroke="#e05a5a" stroke-width="11"/><path d="M-50,30 q8,12 2,26 M54,20 q-8,12 -2,30" fill="none" stroke="${dark('#b9783f')}" stroke-width="4"/>
${face(p, { y: -8, gap: 24, size: 1.15, mouth: 'open' })}`),
  shark: (p) =>
    inked(`${shoes(p, '#3f7ae0', { x: 36, leg: '#6f8fb0' })}
<path d="M70,40 C110,40 126,16 150,-6 C152,24 146,50 160,76 C126,78 100,82 66,74Z" fill="${p.fill('#7fa6c8')}" ${ink(4)}/><path d="M-22,-104 C-16,-142 10,-154 34,-152 C24,-134 28,-116 36,-98Z" fill="${p.fill('#7fa6c8')}" ${ink(4)}/>
<path d="M-72,24 C-108,34 -118,58 -112,76 C-94,74 -76,66 -66,54Z" fill="${p.fill('#7fa6c8')}" ${ink(3.5)}/>
<path d="M-82,0 C-88,-76 -44,-110 6,-108 C66,-104 92,-52 86,14 C80,70 44,96 0,96 C-46,96 -78,62 -82,0Z" fill="${p.ball('#7fa6c8')}" ${ink(4)}/><path d="M-66,18 C-60,72 -30,86 0,86 C34,86 60,66 66,18 C30,34 -30,34 -66,18Z" fill="#f4f8ff"/>
<path d="M-34,14 Q0,44 34,14 Q0,24 -34,14Z" fill="#c8506a" ${ink(3)}/><path d="M-22,18 l6,9 l6,-6 l6,7 l6,-7 l6,7 l6,-7 l6,5 l5,-8" fill="#fff" stroke="${INK}" stroke-width="2"/>
${face(p, { y: -30, gap: 30, size: 1.15, mouth: 'none' })}`),
  teacup: (p) =>
    inked(`<path d="M-26,60 V112 M26,60 L64,104" stroke="#f6d2b8" stroke-width="13" stroke-linecap="round"/><ellipse cx="-30" cy="120" rx="22" ry="11" fill="#ff8fb0" ${ink(3)}/><ellipse cx="74" cy="110" rx="22" ry="11" transform="rotate(30 74 110)" fill="#ff8fb0" ${ink(3)}/>
<path d="M-70,-10 C-112,-40 -90,-90 -40,-128 M70,-10 C112,-40 90,-90 40,-128" fill="none" stroke="#f6d2b8" stroke-width="13" stroke-linecap="round"/>
<path d="M-120,58 q15,24 30,0 q15,24 30,0 q15,24 30,0 q15,24 30,0 q15,24 30,0 q15,24 30,0 q15,24 30,0 q15,24 30,0 C100,20 -100,20 -120,58Z" fill="${p.fill('#ffb8d8')}" ${ink(3.5)}/>
<path d="M-84,-58 H84 C88,10 60,52 0,52 C-60,52 -88,10 -84,-58Z" fill="${p.ball('#fff0e0')}" ${ink(4)}/><ellipse cx="0" cy="-58" rx="84" ry="19" fill="#b9784a" ${ink(4)}/><path d="M-40,-60 q20,-34 40,-10 q20,-30 40,8 q-40,16 -80,2Z" fill="#fffaf0" ${ink(3)}/>
${face(p, { y: -10, gap: 24, size: 1.1 })}`),
  elephant: (p) =>
    animal(p, 'elephant', { hat: 'straw', hatDy: -26, arms: 'up' }) +
    at(0, -118, 0.9, 0, flowerRow()),
  patapim: (p) =>
    inked(leaves(p)) + animal(p, 'monkey', { color: '#8a6a4a', belly: '#d8c49a', arms: 'up' }),
  monkey: (p) => animal(p, 'monkey', { sleepy: true }) + inked(banana(p)),
  frog: (p) =>
    inked(
      `<circle cx="0" cy="24" r="118" fill="${INK}"/><circle cx="0" cy="24" r="106" fill="${p.fill('#5a5a78')}"/><circle cx="0" cy="24" r="82" fill="${light('#5a5a78', 0.6)}" ${ink(4)}/>`,
    ) + at(0, 24, 0.72, -12, animal(p, 'frog', { arms: 'up' })),
  cat: (p) =>
    animal(p, 'cat', { color: '#ffa98a', belly: '#fff0e4', arms: 'up' }) +
    inked(
      `<ellipse cx="0" cy="96" rx="112" ry="36" fill="none" stroke="${INK}" stroke-width="38"/><ellipse cx="0" cy="96" rx="112" ry="36" fill="none" stroke="#fff6e3" stroke-width="30"/><ellipse cx="0" cy="96" rx="112" ry="36" fill="none" stroke="#e8596a" stroke-width="30" stroke-dasharray="42 42"/>`,
    ),
  cow: (p) =>
    animal(p, 'cow') +
    inked(
      `<g transform="rotate(-12 0 60)"><path d="M-84,44 C-150,50 -160,84 -100,94 C-40,104 60,102 110,88 C160,74 140,46 84,44" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-84,44 C-150,50 -160,84 -100,94 C-40,104 60,102 110,88 C160,74 140,46 84,44" fill="none" stroke="#f3c37e" stroke-width="14"/></g>`,
    ),
  camel: (p) => animal(p, 'camel', { hat: 'beanie', extras: ['scarf'], scarfColor: '#5aa8e0' }),
  beaver: (p) =>
    inked(`<ellipse cx="0" cy="58" rx="122" ry="66" fill="#fffaf0" ${ink(4)}/>`) +
    at(0, 0, 0.92, 0, animal(p, 'beaver', { tail: 'none', arms: 'none' })) +
    inked(
      `<path d="M-124,50 C-124,164 124,164 124,50 C80,86 -80,86 -124,50Z" fill="${p.fill('#8a5a3a')}" ${ink(4)}/><path d="M-90,92 l14,12 M-40,108 l10,14 M20,110 l-4,16 M76,96 l-12,14" stroke="${light('#8a5a3a', 0.3)}" stroke-width="4" stroke-linecap="round"/>`,
    ),
  rhino: (p) =>
    animal(p, 'rhino') +
    inked(
      [-1, 1]
        .map(
          (side) =>
            `<g transform="translate(${side * 82} 46) rotate(${side * 14})"><path d="M-30,-20 C-44,-46 44,-46 30,-20 V34 H-30Z" fill="${p.fill('#e8a85a')}" ${ink(3.5)}/><path d="M-20,-16 C-28,-34 28,-34 20,-16 V24 H-20Z" fill="#ffe6b0"/></g>`,
        )
        .join(''),
    ),
  giraffe: (p) =>
    at(0, 46, 0.74, 0, animal(p, 'giraffe')) +
    inked(
      `<circle cx="0" cy="-122" r="70" fill="#cfeeff" opacity="0.35"/><circle cx="0" cy="-122" r="70" fill="none" ${ink(4)}/><path d="M-44,-154 q12,-20 34,-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    ),
  melonCroc: (p) =>
    at(
      -18,
      0,
      0.92,
      0,
      animal(p, 'crocodile', { belly: '#ff8a8a', pattern: 'stripes', patternColor: '#2f7a3f' }),
    ),
  owl: (p) =>
    animal(p, 'owl', { ears: 'pointy', inner: '#f6b3c3' }) +
    inked(
      `<path d="M-34,-42 l-44,-8 M-34,-34 l-44,6 M34,-42 l44,-8 M34,-34 l44,6" fill="none" ${ink(3)}/>`,
    ),
  crocodile: (p) =>
    at(-18, 0, 0.92, 0, animal(p, 'crocodile', { extras: ['scarf'], scarfColor: '#e05a5a' })),
  monster: (p) =>
    animal(p, 'monster', {
      color: '#7ac8c0',
      extras: ['fluff'],
      fluffColor: '#a8e4dc',
      arms: 'up',
    }),
  bubbles: (p) =>
    at(0, -28, 0.8, 0, robot(p, {})) +
    inked(
      `<path d="M-128,34 H128 C126,110 96,138 0,138 C-96,138 -126,110 -128,34Z" fill="${p.fill('#fff6f0')}" ${ink(4)}/><g fill="#e8f8ff" ${ink(3)}>${[-104, -66, -26, 16, 58, 100].map((x, i) => `<circle cx="${x}" cy="${30 - (i % 2) * 10}" r="${24 + (i % 3) * 4}"/>`).join('')}</g>`,
    ),
};

function flowerRow() {
  return [-52, -18, 18, 52]
    .map((x, i) => {
      const color = ['#ff8fb0', '#ffd36a', '#b38cff', '#ff7a7a'][i];
      const petals = Array.from({ length: 5 }, (_, n) => {
        const a = (Math.PI * 2 * n) / 5;
        return `<circle cx="${f(x + Math.cos(a) * 11)}" cy="${f(-8 + Math.sin(a) * 11)}" r="9" fill="${color}" ${ink(2)}/>`;
      }).join('');
      return `${petals}<circle cx="${x}" cy="-8" r="7" fill="#fffaf0" ${ink(2)}/>`;
    })
    .join('');
}

/** A bush of leaves behind a head. */
function leaves(p) {
  return Array.from({ length: 11 }, (_, i) => {
    const turn = -100 + i * 20;
    return `<g transform="translate(0 -58) rotate(${turn})"><path d="M0,-50 C-26,-76 -18,-104 0,-116 C18,-104 26,-76 0,-50Z" fill="${p.fill(i % 2 ? '#6ab04a' : '#8ac85a')}" ${ink(3.5)}/><path d="M0,-58 V-100" ${ink(2)}/></g>`;
  }).join('');
}

const args = process.argv.slice(2);
const sheet = args[0] === '--sheet' ? args[1] : undefined;
mkdirSync(out, { recursive: true });
const painter = await openPainter();
const svgs = Object.entries(drawings).map(([id, draw]) => {
  const p = new Paint();
  const body = draw(p);
  return [
    id,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-180 -200 360 360" width="${size}" height="${size}"><defs>${filters(hash(id))}${p}</defs>${body}</svg>`,
  ];
});
for (const [id, svg] of svgs) {
  await painter.paint(svg, join(out, `${id}.webp`), { width: size, height: size });
}
if (sheet) {
  await painter.page.setViewportSize({ width: 1240, height: 660 });
  await painter.page.setContent(
    `<body style="margin:10px;background:#a8d0f0;display:grid;grid-template-columns:repeat(6,200px)">${svgs.map(([, svg]) => `<img width="200" src="data:image/svg+xml,${encodeURIComponent(svg)}">`).join('')}</body>`,
  );
  await painter.page.waitForTimeout(1500);
  await painter.page.screenshot({ path: sheet, fullPage: true });
}
await painter.close();

const ids = svgs.map(([id]) => id);
const lines = [
  '// Generated by scripts/covers/silly.mjs; do not edit.',
  ...ids.map((id) => `import ${importName(id)} from '@/assets/silly-friends/${id}.webp';`),
  '',
  "import type { SillyFriendId } from './sillyFriends';",
  '',
  '/** Our drawing of each trend character, with nothing behind it. */',
  'export const sillyPictures: Readonly<Record<SillyFriendId, number>> = {',
  ...ids.map((id) => `  ${id},`),
  '};',
  '',
];
writeFileSync(join(root, 'src/storyMaker/sillyPictures.ts'), lines.join('\n'));
console.log(`Drew ${ids.length} silly friends into ${out}`);
