// Draws SVG pictures with Chromium and saves them as WebP, for the cover scripts.
import { Buffer } from 'node:buffer';
import { writeFileSync } from 'node:fs';

import { chromium } from '@playwright/test';

/**
 * Opens a Chromium page that paints one 600x800 SVG at a time; call `paint`
 * for each picture, then `close`. With a Chromium other than Playwright's own,
 * set PLAYWRIGHT_CHROMIUM_PATH (as for the layout check).
 */
export async function openPainter() {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH });
  const page = await browser.newPage();
  await page.setContent(
    '<html><body style="margin:0"><canvas id="c" width="600" height="800"></canvas></body></html>',
  );
  return {
    page,
    /** Paints `svg` and writes it to `file` as WebP. */
    async paint(svg, file) {
      const data = await page.evaluate(async (text) => {
        const img = new Image();
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
        await img.decode();
        const canvas = document.getElementById('c');
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 600, 800);
        ctx.drawImage(img, 0, 0, 600, 800);
        return canvas.toDataURL('image/webp', 0.82);
      }, svg);
      writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
    },
    close: () => browser.close(),
  };
}

/** A camelCase import name for a picture id, so Metro bundles each picture as its own file. */
export const importName = (prefix, id) =>
  `${prefix}${id.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}`;
