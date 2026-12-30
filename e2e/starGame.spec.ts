import { expect, test } from '@playwright/test';

test('by day a child can play the star game while a book is still on its way', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'the same on every screen');
  await page.addInitScript(() =>
    localStorage.setItem('lullumi:mode-settings', JSON.stringify({ choice: 'day' })),
  );
  // On slow internet most of the wait is for the app's scripts, so the game can't need them.
  let arrive = () => {};
  const arrived = new Promise<void>((resolve) => (arrive = resolve));
  await page.route('**/*.js', async (route) => {
    await arrived;
    await route.continue();
  });
  await page.goto('./read?book=night-bakery', { waitUntil: 'commit' });
  await expect(page.getByText('Catch all the stars!')).toBeVisible();

  // A star is out of reach while it hides behind its cloud, and can be caught once it peeks out.
  const starsAt = (seconds: number) =>
    page.evaluate((ms) => {
      for (const star of document.querySelectorAll('.star-tap-peek, .star-tap-zoom')) {
        for (const move of star.getAnimations()) {
          move.pause();
          move.currentTime = ms;
        }
      }
    }, seconds * 1000);
  const caught = page.getByRole('checkbox', { checked: true });
  const cloud = (await page.locator('.star-tap-cloud').first().boundingBox())!;
  await starsAt(0);
  await page.mouse.click(cloud.x + cloud.width / 2, cloud.y + cloud.height / 2);
  await expect(caught).toHaveCount(0);
  await starsAt(3);
  const star = (await page.getByRole('checkbox').first().boundingBox())!;
  // Close doesn't count: this is the star's glow.
  await page.mouse.click(star.x + star.width * 0.06, star.y + star.height / 2);
  await expect(caught).toHaveCount(0);
  // Right on it does, even when the pointer slides off before letting go.
  await page.mouse.move(star.x + star.width / 2, star.y + star.height / 2);
  await page.mouse.down();
  await page.mouse.move(star.x + star.width * 1.1, star.y + star.height / 2);
  await page.mouse.up();
  await expect(caught).toHaveCount(1);

  // One of the first round's 8 is caught already. Each round won brings a faster one, with more
  // stars. Only the round's own can be caught.
  for (const left of [7, 9, 10, 11, 12]) {
    await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(left);
    await page.evaluate(() => {
      const visible = [...document.querySelectorAll<HTMLInputElement>('.star-tap input')].filter(
        (star) => star.checkVisibility() && !star.checked,
      );
      visible.forEach((star) => star.click());
    });
  }
  await expect(page.getByText('You caught them all!')).toBeVisible();
  await page.getByRole('button', { name: 'Again!' }).click();
  await expect(caught).toHaveCount(0);

  arrive();
  await expect(page.getByRole('button', { name: /Open the book/ })).toBeVisible();
  await expect(page.locator('.star-tap')).toHaveCount(0);
});

test('by night a book opens from a friend who changes each time, without the game', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'the same on every screen');
  await page.addInitScript(() =>
    localStorage.setItem('lullumi:mode-settings', JSON.stringify({ choice: 'night' })),
  );
  let arrive = () => {};
  const arrived = new Promise<void>((resolve) => (arrive = resolve));
  // The book's own words come even later, once the app itself runs.
  await page.route('**/*.js', async (route) => {
    await arrived;
    if (route.request().url().includes('/night-bakery')) await page.waitForTimeout(3000);
    await route.continue();
  });
  await page.goto('./read?book=night-bakery', { waitUntil: 'commit' });
  const seesFriend = async (name: string, line: RegExp) => {
    await page.waitForTimeout(2500);
    const card = page.locator('.night-friend-card').filter({ visible: true });
    await expect(card).toHaveCount(1);
    await expect(card).toContainText(name);
    await expect(card).toContainText(line);
    const picture = page.locator('.night-friend-card .night-friend-self').filter({ visible: true });
    expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(picture).toHaveCSS('opacity', '1');
    await expect(page.getByText('Catch all the stars!')).toBeHidden();
    await expect(page.getByRole('checkbox')).toHaveCount(0);
  };
  await seesFriend('Lumi', /His tail glows/);
  // Dark already, on a device with the light look.
  await expect(page.locator('html')).toHaveClass(/opened-at-night/);
  const [red] = await page
    .getByTestId('waiting')
    .evaluate((waiting) => getComputedStyle(waiting).backgroundColor.match(/\d+/g)!.map(Number));
  expect(red).toBeLessThan(60);
  arrive();
  await expect(page.locator('.star-tap-night')).toHaveCount(1);
  await seesFriend('Lumi', /His tail glows/);

  // A friend whose picture is still coming in isn't drawn yet, so never by half.
  let showLuna = () => {};
  const lunaCame = new Promise<void>((resolve) => (showLuna = resolve));
  await page.route('**/luna*.webp', async (route) => {
    await lunaCame;
    await route.continue();
  });
  await page.reload({ waitUntil: 'commit' });
  await expect(page.locator('.night-friend-1 .night-friend-self')).toHaveCSS('opacity', '0');
  showLuna();
  await seesFriend('Luna', /nobody gets left behind/);
  await expect(page.getByRole('button', { name: /Open the book/ })).toBeVisible();
  await expect(page.locator('.star-tap')).toHaveCount(0);
});
