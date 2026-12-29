// Turns the pictures drawn as .svg here into the app's: `node scripts/drawings/draw.mjs`
// makes assets/<folder>/<name>.png for each one.
import { readFile } from 'node:fs/promises';

import { chromium } from '@playwright/test';

const pictures = {
  streak: { gift: 440, star: 240, place: 240 },
  'story-kinds': {
    silly: 256,
    mystery: 256,
    teamwork: 256,
    galaxy: 256,
    bedtime: 256,
    surprise: 256,
  },
};

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
});
const page = await browser.newPage();
for (const [folder, widths] of Object.entries(pictures)) {
  for (const [name, width] of Object.entries(widths)) {
    const svg = await readFile(new URL(`${folder}/${name}.svg`, import.meta.url), 'utf8');
    await page.setContent(
      `<body style="margin:0"><style>svg{display:block;width:${width}px;height:auto}</style>${svg}`,
    );
    await page.locator('svg').screenshot({
      omitBackground: true,
      path: new URL(`../../assets/${folder}/${name}.png`, import.meta.url).pathname,
    });
  }
}
await browser.close();
