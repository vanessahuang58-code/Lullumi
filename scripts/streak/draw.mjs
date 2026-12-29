// Draws the reading stars' pictures: node scripts/streak/draw.mjs turns each .svg here into assets/streak/*.png.
import { readFile } from 'node:fs/promises';

import { chromium } from '@playwright/test';

const widths = { gift: 440, star: 240, place: 240 };

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
});
const page = await browser.newPage();
for (const [name, width] of Object.entries(widths)) {
  const svg = await readFile(new URL(`${name}.svg`, import.meta.url), 'utf8');
  await page.setContent(
    `<body style="margin:0"><style>svg{display:block;width:${width}px}</style>${svg}`,
  );
  await page.locator('svg').screenshot({
    omitBackground: true,
    path: new URL(`../../assets/streak/${name}.png`, import.meta.url).pathname,
  });
}
await browser.close();
