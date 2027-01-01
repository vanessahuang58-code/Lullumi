import { expect as plainExpect, test, type Page } from '@playwright/test';

import { storageKey } from '../src/storage/key';

// The learning shelf takes seconds to draw on a busy machine.
const expect = plainExpect.configure({ timeout: 15_000 });

test.use({ timezoneId: 'Asia/Tokyo' });

test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'Where back leads is the same at every size.');
  await page.addInitScript(([key, settings]) => localStorage.setItem(key, settings), [
    storageKey('reader-settings'),
    JSON.stringify({ name: 'Maya', grade: '2' }),
  ] as const);
});

/** Opens a page, then takes the mouse out of the corner, where it can open the side menu over the page. */
async function start(page: Page, path: string) {
  await page.goto(path);
  await page.mouse.move(200, 400);
}

const at = (page: Page, path: string) =>
  expect.poll(() => page.url().replace(/^https?:\/\/[^/]+(\/Lullumi)?/, '')).toBe(path);

async function back(page: Page) {
  // Longer than a double tap.
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: 'Back', exact: true }).last().click();
}

const open = (page: Page, link: string | RegExp) =>
  page.getByRole('link', { name: link }).locator('visible=true').first().click();

test('back retraces the pages a family came through', async ({ page }) => {
  await start(page, 'library');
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
  await start(page, 'arcade');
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
  await start(page, 'friend?id=lumi');
  await open(page, /^Meet .* →$/);
  await expect(page).not.toHaveURL(/id=lumi$/);
  await back(page);
  await at(page, '/friend?id=lumi');
});

test('back still works after a refresh', async ({ page }) => {
  await start(page, 'library');
  await open(page, /arcade/i);
  await at(page, '/arcade');
  await page.reload();
  await back(page);
  await at(page, '/library');
});

test('a page opened directly goes home, and home is not a step back to it', async ({ page }) => {
  await start(page, 'library');
  await back(page);
  await at(page, '/');
});

for (const [shelf, cover] of [
  ['learn', 'a[href*="/learn?book="]'],
  ['library', 'a[href*="/read?book="]'],
] as const) {
  test(`a double tap on a book in /${shelf} opens it once`, async ({ page }) => {
    await start(page, shelf);
    await page.locator(cover).first().dblclick();
    await expect(page).toHaveURL(/\?book=/);
    await back(page);
    await at(page, `/${shelf}`);
  });
}

test('back steps through the screens of one page', async ({ page }) => {
  // A book that stars the child: making the hero, then the cover.
  await start(page, 'library');
  await page.locator('a[href*="/read?book=forest-that-forgot-to-glow"]').first().click();
  const maker = page.getByRole('heading', { name: 'Who’s the hero?' });
  const change = page.getByRole('button', { name: 'Change my hero' });
  await page.getByRole('button', { name: /how to read it/ }).click();
  await change.click();
  await expect(maker).toBeVisible();
  await back(page);
  await expect(change).toBeVisible();
  await back(page);
  await expect(maker).toBeVisible();
  await back(page);
  await at(page, '/library');

  // A game with topics.
  await start(page, 'play?game=picture-match');
  const animals = page.getByRole('button', { name: 'Animals' });
  await animals.click();
  await expect(animals).toBeHidden();
  await back(page);
  await expect(animals).toBeVisible();
});

test('back from changing the hero keeps the look, and never leaves the cover without a name', async ({
  page,
}) => {
  await start(page, 'read?book=forest-that-forgot-to-glow');
  const next = page.getByRole('button', { name: /how to read it/ });
  const change = page.getByRole('button', { name: 'Change my hero' });
  const name = page.getByLabel('Child’s first name');
  await next.click();
  await change.click();
  await page.getByRole('radio', { name: 'Red', exact: true }).click();
  await name.fill('');
  await back(page);
  await expect(page.getByText(/Starring Maya/)).toBeVisible();
  await change.click();
  await expect(page.getByRole('radio', { name: 'Red', exact: true })).toBeChecked();

  // The child sees Lumi's kind note first; the next tap leaves.
  await name.fill('I want to die');
  await back(page);
  await expect(page.getByText(/grown-up/i).first()).toBeVisible();
  await expect(next).toBeVisible();
  await back(page);
  await expect(page.getByText(/Starring Maya/)).toBeVisible();
});

test('back skips a second copy of the page it is on after a refresh', async ({ page }) => {
  await start(page, 'arcade');
  await open(page, /Word Stars/i);
  await at(page, '/words');
  await page.reload();
  await page.evaluate(() => history.pushState(null, '', location.href));
  await page.reload();
  await back(page);
  await at(page, '/arcade');
});
