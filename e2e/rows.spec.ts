import { expect, test } from '@playwright/test';

/** Windows from a small phone to a big desktop, in between the layouts' own changes too. */
const widths = [320, 390, 600, 768, 1024, 1100, 1199, 1280, 1571, 1920, 2560];

test('front page books stay in one row of whole books at every width', async ({ page }, info) => {
  test.skip(info.project.name !== 'tablet', 'sets its own window sizes');
  await page.goto('./');
  await page.getByRole('button', { name: 'Skip the opening' }).click();
  const bed = page.getByRole('radio', { name: /Time for bed/ });
  // A tap on the prebuilt page is lost until its script runs, so tap until it takes.
  await expect(async () => {
    await bed.click();
    await expect(bed).toBeChecked({ timeout: 500 });
  }).toPass();
  const row = page.getByLabel(/^Time for bed, \d+ stories$/);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const next = page.getByRole('button', { name: 'More books in Time for bed' });
    await expect(next, `arrow at ${width}`).toBeVisible();
    await expect
      .poll(
        () =>
          row.evaluate((element) => {
            const frame = element.getBoundingClientRect();
            const books = Array.from(element.querySelectorAll('a'), (a) =>
              a.getBoundingClientRect(),
            );
            const shown = books.filter((b) => b.right > frame.left + 1 && b.left < frame.right - 1);
            return {
              lines: new Set(books.map((b) => Math.round(b.top))).size,
              cut: shown.filter((b) => b.left < frame.left - 2 || b.right > frame.right + 2).length,
              several: shown.length > 1,
            };
          }),
        `books at ${width}`,
      )
      .toEqual({ lines: 1, cut: 0, several: true });
  }
});
