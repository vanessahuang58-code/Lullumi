import { expect, test, type Page } from '@playwright/test';

/** Opens "Match a book you love", answers the grown-up question and chooses a photo. */
async function matchPhoto(page: Page, file: string) {
  await page.goto('./make');
  await page.getByRole('button', { name: /Match a book you love/ }).click();
  const dialog = page.getByRole('dialog');
  const [, a, b] = /what is (\d+) × (\d+)/.exec(await dialog.innerText())!;
  await dialog.getByRole('textbox').fill(String(Number(a) * Number(b)));
  await dialog.getByRole('button', { name: 'Open' }).click();
  const chooser = page.waitForEvent('filechooser');
  await dialog.getByRole('button', { name: /Choose a photo/ }).click();
  await (await chooser).setFiles(file);
  await expect(dialog.getByTestId('photo-answer')).toBeVisible({ timeout: 20_000 });
  return dialog;
}

/** No part of the dialog runs past the sides of the screen. */
async function expectFits(page: Page) {
  const [wide, width] = await page.evaluate(() => {
    const edges = Array.from(document.querySelectorAll('[role="dialog"] *')).map(
      (el) => el.getBoundingClientRect().right,
    );
    return [Math.max(...edges), document.documentElement.clientWidth];
  });
  expect(wide).toBeLessThanOrEqual(width! + 0.5);
}

/**
 * A family can scroll to a button, holding the phone either way. Playwright's own click also
 * reaches what a finger can't, so this turns the wheel, which moves only what really scrolls.
 */
async function expectReach(page: Page, name: RegExp) {
  const upright = page.viewportSize()!;
  for (const size of [upright, { width: upright.height, height: upright.width }]) {
    await page.setViewportSize(size);
    await page.mouse.move(size.width / 2, size.height / 2);
    await page.mouse.wheel(0, 3000);
    const button = page.getByRole('dialog').getByRole('button', { name });
    await expect(button).toBeInViewport({ ratio: 1 });
  }
  await page.setViewportSize(upright);
}

test('a photo of a page in one of our looks finds that look', async ({ page }, info) => {
  const dialog = await matchPhoto(page, 'assets/style-samples/231.webp');
  await expect(dialog.getByTestId('photo-styles').getByRole('button').first()).toHaveAccessibleName(
    /Action Comic Halftone/,
  );
  await expectFits(page);
  await page.screenshot({ path: info.outputPath('close.png') });
  await expectReach(page, /Make a new look/);
  await dialog.getByRole('button', { name: /Make a new look/ }).click();
  await dialog.getByRole('button', { name: 'More…' }).click();
  await expectReach(page, /Use this new look/);
  await expectReach(page, /^Close$/);
  await dialog.getByTestId('photo-styles').getByRole('button').first().click();
  // The family sees that their tap picked it: its card leads the row.
  const card = page.getByTestId('style-231').first();
  await expect(card).toHaveAttribute('aria-checked', 'true');
  await expect(card).toBeInViewport({ ratio: 0.5 });
  // It stays there when they tap another one, so nothing moves under their finger.
  const row = page.getByTestId('style-picks').getByRole('radio');
  await row.nth(1).click();
  await expect(card).toHaveAttribute('aria-checked', 'false');
  await expect(row.first()).toHaveAttribute('data-testid', 'style-231');
});

test('a photo that can’t be opened takes the last answer away', async ({ page }) => {
  const dialog = await matchPhoto(page, 'assets/style-samples/231.webp');
  const chooser = page.waitForEvent('filechooser');
  await dialog.getByRole('button', { name: /Choose a photo/ }).click();
  await (
    await chooser
  ).setFiles({ name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('not a picture') });
  await expect(dialog.getByTestId('photo-failed')).toBeVisible();
  await expect(dialog.getByTestId('photo-answer')).toBeHidden();
});

test('choosing again and changing your mind keeps the photo being read', async ({ page }) => {
  const dialog = await matchPhoto(page, 'assets/style-samples/231.webp');
  const choose = async () => {
    const chooser = page.waitForEvent('filechooser');
    await dialog.getByRole('button', { name: /Choose a photo/ }).click();
    return chooser;
  };
  await (await choose()).setFiles('assets/style-samples/001.webp');
  await expect(dialog.getByTestId('photo-answer')).toBeHidden();
  await (await choose()).element().dispatchEvent('cancel');
  await expect(dialog.getByTestId('photo-answer')).toBeVisible({ timeout: 20_000 });
});

test('a photo unlike all our looks becomes a new look', async ({ page }, info) => {
  // Soft stripes of color: nothing in the library is painted like this.
  await page.goto('./make');
  const stripes = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 600;
    const pen = canvas.getContext('2d')!;
    ['#2a8b8b', '#f07f68', '#f3e8cf'].forEach((color, i) => {
      pen.fillStyle = color;
      pen.fillRect(i * 200, 0, 200, 600);
    });
    return canvas.toDataURL('image/png').split(',')[1]!;
  });
  const file = info.outputPath('stripes.png');
  await (await import('node:fs/promises')).writeFile(file, Buffer.from(stripes, 'base64'));
  const dialog = await matchPhoto(page, file);
  await expect(dialog.getByTestId('new-look')).toBeVisible();
  await dialog.getByRole('radio').nth(1).click();
  await expectFits(page);
  await page.screenshot({ path: info.outputPath('new.png') });
  await expectReach(page, /Use this new look/);
  await dialog.getByRole('button', { name: /Use this new look/ }).click();
  await expect(page.getByTestId('picked-new-look')).toBeVisible();
  // The story keeps the look's words for its pictures, and nothing of the photo.
  await page.getByRole('button', { name: /Make my story/ }).click();
  await page.waitForURL(/story=/);
  const saved = await page.evaluate(() => JSON.stringify({ ...localStorage }));
  expect(saved).toContain("Children's picture book illustration");
  expect(saved).not.toContain('data:image');
});
