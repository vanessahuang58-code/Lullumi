import { expect, test } from '@playwright/test';

import { storageKey } from '../src/storage/key';

/** The book with the longest pages on the shelf, at the hardest words. */
const longestBook = 'garden-where-you-mustnt-sneeze';

/** What a printed document shows on paper, as the frame sees it. */
interface Printed {
  /** Pages whose words or picture reach past the sheet. */
  readonly spilling: number;
  readonly pages: number;
  /** Every picture square's width, once each: one size beside the cover's own. */
  readonly pictureSizes: readonly number[];
}

declare global {
  interface Window {
    printed?: Printed;
  }
}

for (const layout of [
  '📖 Fold into a book',
  '📖 Fold into a book, both sides',
  '📄 One page, upright',
]) {
  test(`the longest pages fit their sheet: ${layout}`, async ({ page }, { project }) => {
    test.skip(project.name !== 'tablet', 'Paper is the same size whatever the screen');
    await page.addInitScript(
      ([key, settings]) => {
        localStorage.setItem(key, settings);
        // The printer's window can't open here: measure what it would have been given.
        window.print = () => {
          // As wide as Letter's printed room, sideways or upright.
          const sideways = document.head.innerHTML.includes('size: landscape');
          document.body.style.width = sideways ? '10.3in' : '7.5in';
          const pages = Array.from(document.querySelectorAll('.page'));
          const inside = pages.filter((p) => p.getAttribute('data-kind') !== 'cover');
          const squares = inside.flatMap((p) => Array.from(p.querySelectorAll('.picture, .frame')));
          window.top!.printed = {
            spilling: pages.filter((p) => p.scrollHeight > p.clientHeight).length,
            pages: pages.length,
            pictureSizes: [
              ...new Set(squares.map((square) => Math.round(square.getBoundingClientRect().width))),
            ],
          };
        };
      },
      [storageKey('reader-settings'), JSON.stringify({ name: 'Maximilian', grade: '5' })] as const,
    );
    await page.goto(`read?book=${longestBook}`);
    await page.getByRole('button', { name: /Print/ }).click();
    await page.getByRole('radio', { name: layout, exact: true }).click();
    await page.getByRole('button', { name: '🖨️ Print', exact: true }).click();
    await page.waitForFunction(() => window.printed !== undefined);
    const printed = (await page.evaluate(() => window.printed))!;
    expect(printed.pages).toBeGreaterThan(30);
    expect(printed.spilling).toBe(0);
    expect(printed.pictureSizes).toHaveLength(1);
  });
}
