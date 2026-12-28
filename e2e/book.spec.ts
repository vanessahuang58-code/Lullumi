import { expect, test } from '@playwright/test';

import { storageKey } from '../src/storage/key';

test.use({ viewport: { width: 1280, height: 800 }, timezoneId: 'Asia/Tokyo' });

// Each look of a book: a laptop's low, wide window shows the painting and all its words at once.
for (const bookLook of ['picture', 'open', 'chapter']) {
  test(`a page of a "${bookLook}" book fits a laptop without scrolling`, async ({ page }, info) => {
    test.skip(info.project.name !== 'tablet', 'The window is the same in every project.');
    await page.addInitScript(([key, settings]) => localStorage.setItem(key, settings), [
      storageKey('reader-settings'),
      JSON.stringify({ name: 'Maya', grade: '2', words: 'right', bookLook }),
    ] as const);
    await page.goto('read?book=super-sneeze');
    await page.getByRole('button', { name: /Open the book/ }).click();
    const painting = page.getByLabel(/^Page 1 /).first();
    await expect(painting).toBeInViewport();
    const hidden = () =>
      painting.evaluate((element) => {
        let scroller: Element | null = element;
        while (scroller && getComputedStyle(scroller).overflowY !== 'auto') {
          scroller = scroller.parentElement;
        }
        return scroller ? scroller.scrollHeight - scroller.clientHeight : Infinity;
      });
    await expect.poll(hidden).toBeLessThanOrEqual(1);
  });
}
