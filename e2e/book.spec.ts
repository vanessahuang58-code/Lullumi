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

test('a drifting painting always fills its frame', async ({ page }, info) => {
  test.skip(info.project.name !== 'tablet', 'The window is the same in every project.');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('read?book=super-sneeze');
  const frame = page
    .getByRole('img')
    .filter({ has: page.locator('img') })
    .first();
  await expect(frame).toBeInViewport();
  // The corners of the frame, seen from the painting: outside it, there is a gap.
  const furthest = await frame.evaluate((element) => {
    const painting = element.firstElementChild as HTMLElement;
    const [drift] = painting.getAnimations();
    if (!drift) throw new Error('The painting does not drift.');
    drift.pause();
    const { duration } = drift.effect!.getComputedTiming();
    const { offsetWidth: width, offsetHeight: height } = painting;
    const corners = [-1, 1].flatMap((x) => [-1, 1].map((y) => ({ x, y })));
    return Math.max(
      ...[0, 0.25, 0.5, 0.75, 0.999].flatMap((share) => {
        drift.currentTime = Number(duration) * share;
        const back = new DOMMatrix(getComputedStyle(painting).transform).inverse();
        return corners.flatMap(({ x, y }) => {
          const at = back.transformPoint({
            x: (x * element.clientWidth) / 2,
            y:
              (y * element.clientHeight) / 2 +
              element.clientHeight / 2 -
              painting.offsetTop -
              height / 2,
          });
          return [Math.abs(at.x) / (width / 2), Math.abs(at.y) / (height / 2)];
        });
      }),
    );
  });
  expect(furthest).toBeLessThan(1);
});
