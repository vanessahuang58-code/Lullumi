import { expect, test, type Page } from '@playwright/test';

import { storageKey } from '../src/storage/key';

test.use({ timezoneId: 'Asia/Tokyo' });

test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'Where back leads is the same at every size.');
  await page.addInitScript(([key, settings]) => localStorage.setItem(key, settings), [
    storageKey('reader-settings'),
    JSON.stringify({ name: 'Maya', grade: '2' }),
  ] as const);
});

const at = (page: Page, path: string) =>
  expect.poll(() => page.url().replace(/^https?:\/\/[^/]+(\/Lullumi)?/, '')).toBe(path);

async function back(page: Page) {
  // The mouse starts in the corner, where it can open the side menu over the arrow.
  await page.mouse.move(200, 400);
  // Longer than a double tap.
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: 'Back', exact: true }).last().click();
}

const open = (page: Page, link: string | RegExp) =>
  page.getByRole('link', { name: link }).locator('visible=true').first().click();

test('back retraces the pages a family came through', async ({ page }) => {
  await page.goto('library');
  await open(page, /arcade/i);
  await at(page, '/arcade');
  await open(page, /Word Stars/i);
  await at(page, '/words');
  await back(page);
  await at(page, '/arcade');
  await back(page);
  await at(page, '/library');
});

test('back from a book leads to the learning shelf it was picked on', async ({ page }) => {
  await page.goto('arcade');
  await page.locator('a[href$="/learn"]').click();
  await at(page, '/learn');
  await page.locator('a[href*="/learn?book="]').first().click();
  await expect(page).toHaveURL(/learn\?book=/);
  await back(page);
  await at(page, '/learn');
  await back(page);
  await at(page, '/arcade');
});

test('back from one friend leads to the friend before', async ({ page }) => {
  await page.goto('friend?id=lumi');
  await open(page, /^Meet .* →$/);
  await expect(page).not.toHaveURL(/id=lumi$/);
  await back(page);
  await at(page, '/friend?id=lumi');
});

test('back still works after a refresh', async ({ page }) => {
  await page.goto('library');
  await open(page, /arcade/i);
  await at(page, '/arcade');
  await page.reload();
  await back(page);
  await at(page, '/library');
});

test('a page opened directly goes home, and home is not a step back to it', async ({ page }) => {
  await page.goto('library');
  await back(page);
  await at(page, '/');
});
