// Draws SVG pictures with Chromium and saves them as WebP, for the cover scripts.
import { Buffer } from 'node:buffer';
import { writeFileSync } from 'node:fs';

import { chromium } from '@playwright/test';

/**
 * Opens a Chromium page that paints one SVG at a time, 600x800 unless told; call `paint`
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
    async paint(svg, file, { width = 600, height = 800 } = {}) {
      const data = await page.evaluate(
        async ([text, w, h]) => {
          const img = new Image();
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
          await img.decode();
          const canvas = document.getElementById('c');
          // Setting the size clears the last picture.
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          return canvas.toDataURL('image/webp', 0.82);
        },
        [svg, width, height],
      );
      writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
    },
    close: () => browser.close(),
  };
}

/** A camelCase import name for a picture id ("ocean-day": oceanDay), so Metro bundles each picture as its own file. */
export const importName = (id) => id.replace(/-(\w)/g, (_, c) => c.toUpperCase());
