// Draws SVG pictures with Chromium and saves them as WebP, for the cover scripts.
import { Buffer } from 'node:buffer';
import { writeFileSync } from 'node:fs';

import { chromium } from '@playwright/test';

/**
 * Opens a Chromium page that paints one 600x800 SVG at a time; call `paint`
 * for each picture, then `close`. `width` and `height` save it smaller, and
 * `quality` sets the WebP quality. With a Chromium other than Playwright's own,
 * set PLAYWRIGHT_CHROMIUM_PATH (as for the layout check).
 */
export async function openPainter({ width = 600, height = 800, quality = 0.82 } = {}) {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH });
  const page = await browser.newPage();
  await page.setContent(
    `<html><body style="margin:0"><canvas id="c" width="${width}" height="${height}"></canvas></body></html>`,
  );
  return {
    page,
    /** Paints `svg` and writes it to `file` as WebP. */
    async paint(svg, file) {
      const data = await page.evaluate(
        async ({ text, quality }) => {
          const img = new Image();
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
          await img.decode();
          const canvas = document.getElementById('c');
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL('image/webp', quality);
        },
        { text: svg, quality },
      );
      writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
    },
    close: () => browser.close(),
  };
}
