// Paints the Meet the Crew portraits, one per friend in assets/crew/<id>.webp, for
// friends with no low-poly painting yet. They reuse the cover
// drawings, so a friend looks the same here as on their books. Never edit the
// pictures by hand: change the specs here, then run `node scripts/crew/render.mjs`.
// With a Chromium other than Playwright's own, set PLAYWRIGHT_CHROMIUM_PATH.
import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

import { cover } from '../covers/compose.mjs';
import { look } from '../covers/friends-specs.mjs';
import { S, luna } from '../covers/shorthands.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'assets/crew');
mkdirSync(out, { recursive: true });

/** Friends who have no book of their own yet, so no look in friends-specs.mjs. */
const extra = {
  stretch: { kind: 'giraffe' },
  rascal: { kind: 'raccoon' },
  fizz: { kind: 'dragon', color: '#e46b6b', wingColor: '#f6a0a0' },
  opal: { kind: 'unicorn' },
  hypa: { kind: 'whale', color: '#7fa9c9', spout: true },
  nori: { kind: 'whale', color: '#b7c6d6', spout: false },
};
const looks = { ...look, ...extra };
const one = (who, o = {}) => [S(looks[who].kind, 300, 470, 1.3, { ...looks[who], ...o })];

/** Each portrait: who stands in it, and the ground under them (the sea for the whales, snow for Pip). */
const portraits = {
  lumi: { subjects: one('lumi', { mouth: 'smile' }) },
  luna: { subjects: [luna(300, 470, 1.3, { mouth: 'smile' })] },
  dream: { subjects: one('dream', { mouth: 'smile' }) },
  nova: { subjects: one('nova') },
  moonmoths: {
    subjects: [
      S('moth', 300, 380, 0.85, { float: true }),
      S('moth', 150, 520, 0.78, { float: true }),
      S('moth', 450, 520, 0.78, { float: true }),
    ],
  },
  barnaby: { subjects: one('barnaby') },
  cheddar: { subjects: one('cheddar', { mouth: 'open' }) },
  braille: { subjects: one('braille', { mouth: 'smile' }) },
  merlin: { subjects: one('merlin') },
  stretch: { subjects: [S('giraffe', 300, 450, 1.05, extra.stretch)] },
  rascal: { subjects: one('rascal', { mouth: 'smile' }) },
  rory: { subjects: one('rory', { mouth: 'open' }) },
  hazel: { subjects: one('hazel') },
  homer: { subjects: one('homer', { mouth: 'smile' }) },
  pip: { subjects: one('pip'), ground: 'snow' },
  maple: { subjects: one('maple', { mouth: 'smile' }) },
  mochi: { subjects: one('mochi') },
  mimi: { subjects: one('mimi') },
  bramble: { subjects: one('bramble') },
  gumdrop: { subjects: one('gumdrop') },
  lulu: { subjects: one('lulu', { float: true }) },
  hypa: { subjects: one('hypa'), ground: 'sea' },
  nori: { subjects: one('nori'), ground: 'sea' },
  tiny: { subjects: one('tiny', { mouth: 'smile' }) },
  fizz: { subjects: one('fizz', { float: true, mouth: 'smile' }) },
  opal: { subjects: one('opal', { mouth: 'smile' }) },
};

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH });
const page = await browser.newPage();
await page.setContent('<html><body style="margin:0"><canvas id="c"></canvas></body></html>');

/** Draws a spec, keeps the part [sx, sy, sw, sh] of the 600 x 800 drawing, at `scale`, and saves it. */
async function paint(id, spec, [sx, sy, sw, sh], scale, file) {
  const svg = cover(id, spec);
  const data = await page.evaluate(
    async ({ text, sx, sy, sw, sh, scale }) => {
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
      await img.decode();
      const canvas = document.getElementById('c');
      canvas.width = sw * scale;
      canvas.height = sh * scale;
      // Draw the whole picture big, then shift it so only the kept part shows.
      canvas.getContext('2d').drawImage(img, -sx * scale, -sy * scale, 600 * scale, 800 * scale);
      return canvas.toDataURL('image/webp', 0.85);
    },
    { text: svg, sx, sy, sw, sh, scale },
  );
  writeFileSync(join(out, file), Buffer.from(data.split(',')[1], 'base64'));
}

for (const [id, spec] of Object.entries(portraits))
  await paint(
    `crew-${id}`,
    { sky: 'deepnight', ground: 'clouds', props: ['stardust'], ...spec },
    [0, 190, 600, 600],
    1,
    `${id}.webp`,
  );
await browser.close();
