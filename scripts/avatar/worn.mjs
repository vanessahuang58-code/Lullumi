// Draws the glasses, earrings, cozy scarf and smiles, shaped around the head
// itself: each is drawn in one shared frame whose origin is the point between
// the eyes and whose unit is the distance between them, so it sits on the face
// instead of floating on it. Hats, crowns, clips and bags are paintings: see
// src/avatar/pieces.ts.
//
// Run `node scripts/avatar/worn.mjs` after changing it; never edit what it
// writes by hand: worn.png and smiles.png in assets/avatar/extras, and
// src/avatar/worn.json, which says what is in them.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');

const defs = `
<defs>
  <filter id="soft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="0.05"/></filter>
</defs>`;

/** The girl the pieces in scripts/avatar/painted were painted on: between her eyes, eye-gap and tilt. */
const model = { x: 225, y: 125.5, gap: 75.5, tilt: -11.47 };
/** A painted piece, cut out of the picture it was painted in, which it covers at `box` on the girl. */
const painted = (name, [x, y, w, h]) =>
  `<image href="data:image/png;base64,${readFileSync(join(root, 'scripts/avatar/painted', `${name}.png`)).toString('base64')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
/** Worn round the head or neck: turned back upright, since the frame turns with the head. */
const paintedOn = (name, box) =>
  `<g transform="rotate(${-model.tilt}) scale(${1 / model.gap}) translate(${-model.x} ${-model.y})">${painted(name, box)}</g>`;
/** Hung from the ear: the origin is the hole in the lobe, and gravity keeps it upright. */
const lobe = [142.5, 181.5];
const paintedEarring = (name, box) =>
  `<g transform="scale(${1 / model.gap}) translate(${-lobe[0]} ${-lobe[1]})">${painted(name, box)}</g>`;

/** The girl's and boy's eyes lie here on the shared frame; glasses sit around them, the far lens turned away. */
const nearEye = [-0.542, 0.005, 0.45, 0.445];
const farEye = [0.535, -0.025, 0.355, 0.43];
const round = ([x, y, rx, ry]) =>
  `M${x - rx} ${y} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const heartLens = ([x, y, rx, ry]) =>
  `M${x} ${y + ry * 1.12} C${x - rx * 0.5} ${y + ry * 0.8} ${x - rx * 1.16} ${y + ry * 0.3} ${x - rx * 1.14} ${y - ry * 0.4} C${x - rx * 1.1} ${y - ry * 1.12} ${x - rx * 0.3} ${y - ry * 1.3} ${x} ${y - ry * 0.72} C${x + rx * 0.3} ${y - ry * 1.3} ${x + rx * 1.1} ${y - ry * 1.12} ${x + rx * 1.14} ${y - ry * 0.4} C${x + rx * 1.16} ${y + ry * 0.3} ${x + rx * 0.5} ${y + ry * 0.8} ${x} ${y + ry * 1.12}Z`;
/**
 * A pair of thin wire glasses resting on the nose, with an arm back to the
 * ear and a soft shadow on the cheeks. `edge` is the rim's dark side.
 */
function glasses({ shape, rim, edge, glass, glint, id }) {
  const eyes = [nearEye, farEye];
  const lenses = eyes.map(shape);
  const near = nearEye[0] - nearEye[2];
  // It narrows on its way back, and goes under the hair above the ear.
  const arm = `M${near + 0.01} 0.02 C${near - 0.12} 0.01 ${near - 0.22} 0.02 -1.26 0.06 L-1.26 0.09 C${near - 0.22} 0.07 ${near - 0.12} 0.08 ${near + 0.01} 0.1Z`;
  const bridge = 'M-0.1 -0.05 C-0.04 -0.14 0.12 -0.15 0.188 -0.08';
  const stroke = (d, color, width) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wire = (d) => stroke(d, edge, 0.058) + stroke(d, rim, 0.03);
  return `
    <g transform="translate(0.012 0.045)" opacity=".26" filter="url(#soft)">${lenses.map((d) => stroke(d, '#7A2E22', 0.07)).join('')}${stroke(bridge, '#7A2E22', 0.06)}</g>
    <path d="${arm}" fill="${rim}" stroke="${edge}" stroke-width=".018" stroke-linejoin="round"/>
    ${wire(bridge)}
    ${eyes
      .map(([x, y, rx, ry], i) => {
        const shine = `M${x - rx * 0.85} ${y + ry * 0.25} L${x + rx * 0.15} ${y - ry * 1.3} L${x + rx * 0.4} ${y - ry * 1.3} L${x - rx * 0.6} ${y + ry * 0.65}Z`;
        return `<path d="${lenses[i]}" fill="${glass}"/>
    <clipPath id="${id}${i}"><path d="${lenses[i]}"/></clipPath>
    <path clip-path="url(#${id}${i})" d="${shine}" fill="#fff" opacity="${glint}"/>
    ${wire(lenses[i])}`;
      })
      .join('')}`;
}

const pieces = {
  shades: `
    <linearGradient id="lensTint" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2B2552"/><stop offset=".6" stop-color="#5A4796"/><stop offset="1" stop-color="#A884D8"/></linearGradient>
    ${glasses({ shape: round, rim: '#F3BC58', edge: '#8A5420', glass: 'url(#lensTint)', glint: 0.25, id: 'shade' })}`,
  glasses: glasses({
    shape: round,
    rim: '#7A4630',
    edge: '#4A2418',
    glass: 'rgba(255,255,255,.1)',
    glint: 0.12,
    id: 'clear',
  }),
  heartShades: `
    <linearGradient id="heartTint" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#8E2C6E"/><stop offset=".6" stop-color="#D2578F"/><stop offset="1" stop-color="#F59DBE"/></linearGradient>
    ${glasses({ shape: heartLens, rim: '#FF9DC0', edge: '#8E2C5C', glass: 'url(#heartTint)', glint: 0.28, id: 'love' })}`,
  scarf: paintedOn('scarf', [167.5, 180, 85, 105]),
  starEarring: paintedEarring('star-earring', [131.25, 176.25, 25, 38.75]),
  // In at the front of the lobe, down, and up again behind it.
  hoop: `
    <ellipse cx=".03" cy=".2" rx=".14" ry=".17" fill="none" stroke="#4A2418" stroke-width=".05" opacity=".25" filter="url(#soft)"/>
    ${['#7A4A1C .06', '#F0B850 .034']
      .map((c) => c.split(' '))
      .map(
        ([color, wide]) =>
          `<path d="M-.03 -.01 C-.14 .02 -.17 .12 -.15 .21 C-.12 .33 .1 .34 .15 .22 C.17 .16 .16 .11 .13 .07" fill="none" stroke="${color}" stroke-width="${wide}" stroke-linecap="round"/>`,
      )
      .join('')}
    <path d="M-.145 .14 C-.15 .2 -.12 .26 -.06 .285" fill="none" stroke="#FFF1C0" stroke-width=".016" stroke-linecap="round"/>`,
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
  worn: writeSheet('worn', pieces, { left: 2.25, right: 1.95, up: 1, down: 1.95 }, 144),
  smiles: writeSheet('smiles', smiles, { left: 0.4, right: 0.4, up: 0.25, down: 0.35 }, 220),
};
writeFileSync(join(root, 'src/avatar/worn.json'), `${JSON.stringify(sheets, null, 2)}\n`);
