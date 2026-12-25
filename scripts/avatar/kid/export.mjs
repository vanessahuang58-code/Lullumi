// Draws every layer of the kids and what they wear, for pack.py to put into the
// app. Run `python3 scripts/avatar/kid/pack.py`, which runs this first.
//
// A sheet is a file of equal frames. A frame is a colour's white mask, tinted
// in the app, or an `over`: the light, shade and ink that go over the colours.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { bareArm, body, hands } from './body.mjs';
import { bare, colors, outfits, shoeColors, shoes } from './clothes.mjs';
import { headAt, styles, stylesOf } from './hair.mjs';
import { blush, face, features, glowing, heads, lashes, lids, smiles } from './head.mjs';
import { inside, maskOf, overlayOf } from './pen.mjs';
import { held, onHead, onNeck } from './wear.mjs';

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const slug = (s) => s.toLowerCase().replaceAll(' ', '-');

const sheets = [];
let count = 0;
/** Draws one sheet. `frames` are [role, marks]; no role means everything over the colours. */
function sheet(file, box, scale, frames, extra = {}) {
  const names = frames.map(([role, marks]) => {
    const { p, w, h } = role ? maskOf(marks, role, box, scale) : overlayOf(marks, box, scale);
    const name = `${count++}.rgba`;
    writeFileSync(join(out, name), p);
    return { name, w, h };
  });
  sheets.push({ file, box, scale, frames: names, ...extra });
  return file;
}

/** What shows of the hair under a hat: all below its band. */
const underHat = (marks) =>
  inside(
    [
      [-200, 86, 1],
      [203, 42, 1],
      [600, -10, 1],
      [600, 900, 1],
      [-200, 900, 1],
    ],
    [marks],
  );

const kids = {};
for (const k of ['girl', 'boy']) {
  const { neck, scale } = heads[k];
  const res = k === 'girl' ? 2 : 1.65;
  const place = (marks) => ({ move: `translate(${neck}) scale(${scale})`, marks });
  const headed = (marks) => ({ move: `translate(${headAt[k]})`, marks });
  const all = k === 'girl' ? [-60, -80, 540, 660] : [-100, -80, 580, 820];
  const at = (name) => `${k}/${name}`;
  kids[k] = {
    neck,
    scale,
    head: headAt[k],
    shoeColor: shoeColors[k],
    hair: stylesOf[k].map((name) => {
      const { back, front } = styles[name];
      const frames = (cut) => [
        ['hair', headed(cut(back))],
        [null, headed(cut(back))],
        ['hair', headed(cut(front))],
        [null, headed(cut(front))],
      ];
      return {
        name,
        sheet: sheet(
          at(`hair-${slug(name)}`),
          all,
          res,
          frames((m) => m),
        ),
        hat: sheet(at(`hair-${slug(name)}-hat`), all, res, frames(underHat)),
      };
    }),
    face: sheet(at('face'), all, res, [
      ['skin', face(k)],
      [null, face(k)],
      [null, blush(k)],
      ['iris', features(k)],
      [null, features(k)],
      ['skin', lids(k)],
      [null, lashes(k)],
      [null, glowing(k)],
    ]),
    body: sheet(at('body'), all, res, [
      ['skin', place(body)],
      ['socks', place(body)],
      [null, place(body)],
    ]),
    hands: sheet(at('hands'), all, res, [
      ['skin', place(hands(false))],
      [null, place(hands(false))],
      ['skin', place(hands(false, 'far'))],
      [null, place(hands(false, 'far'))],
    ]),
    shoes: (() => {
      const marks = place(shoes[k === 'girl' ? 'strap' : 'sneaker']);
      return sheet(
        at('shoes'),
        all,
        res,
        [
          ['shoes', marks],
          [null, marks],
        ],
        {
          patterns: { shoes: 0 },
        },
      );
    })(),
    outfits: Object.keys(outfits[k]).map((name) => {
      const [top, bottom] = colors[k][name];
      const pose = (up) => {
        const marks = place(outfits[k][name](up));
        return sheet(
          at(`outfit-${slug(name)}${up ? '-up' : ''}`),
          all,
          res,
          [
            ['skin', marks],
            ['top', marks],
            ['bottom', marks],
            [null, marks],
          ],
          { patterns: { top: 1, bottom: 2 } },
        );
      };
      return { name, top, bottom, bare: bare.includes(name), sheet: pose(false), up: pose(true) };
    }),
  };
}

const things = {};
const drawn = (marks) => marks && [marks].flat(9).filter(Boolean).length > 0;
/** One sheet per thing, with a frame for each layer it has. */
function thing(name, on, box, layers, extra = {}) {
  const kept = Object.entries(layers).filter(([, marks]) => drawn(marks));
  sheet(
    `things/${slug(name)}`,
    box,
    2,
    kept.map(([, marks]) => [null, marks]),
  );
  things[name] = {
    on,
    sheet: `things/${slug(name)}`,
    layers: kept.map(([layer]) => layer),
    ...extra,
  };
}
for (const [name, { behind, under, over, pulse, tuck }] of Object.entries(onHead))
  thing(
    name,
    'head',
    [-40, -180, 500, 460],
    { behind, under, over, pulseA: pulse?.[0], pulseB: pulse?.[1] },
    tuck && { hat: true },
  );
const byNeck = [-130, -60, 260, 320];
for (const [name, { behind, back, front }] of Object.entries(onNeck))
  thing(name, 'neck', byNeck, { behind, back, front });
for (const [name, { marks, alone, up }] of Object.entries(held)) {
  sheet(`things/${slug(name)}`, byNeck, 2, [
    ['skin', marks],
    [null, marks],
    [null, alone],
  ]);
  things[name] = {
    on: 'hand',
    sheet: `things/${slug(name)}`,
    layers: ['skin', 'over', 'alone'],
    ...(up && { up: true }),
  };
}
sheet('things/bare-arm', byNeck, 2, [
  ['skin', bareArm(-1, 86)],
  [null, bareArm(-1, 86)],
]);
sheet(
  'things/smiles',
  [180, 120, 120, 80],
  3,
  Object.values(smiles).map((s) => [null, s]),
);

writeFileSync(
  join(out, 'sheets.json'),
  JSON.stringify({ sheets, kids, things, smiles: Object.keys(smiles) }),
);
