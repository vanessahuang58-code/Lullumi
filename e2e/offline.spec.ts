import { expect, test, type Page } from '@playwright/test';

/** Keeps the whole-page wait on the device, as a first visit does, and goes offline. */
async function loseInternet(page: Page, time: 'day' | 'night') {
  await page.addInitScript(
    (choice) => localStorage.setItem('lullumi:mode-settings', JSON.stringify({ choice })),
    time,
  );
  await page.goto('./library');
  // It is on the device once public/sw.js has it.
  await page.waitForFunction(async () => {
    const { scope } = await navigator.serviceWorker.ready;
    return Boolean(await caches.match(new URL('offline', scope)));
  });
  await page.context().setOffline(true);
  await page.goto('./arcade');
}

test('without internet, any page by day is the star game, until the internet is back', async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== 'phone', 'the same on every screen');
  await loseInternet(page, 'day');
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

  const picture = page.locator('.star-tap-kid img').first();
  expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  // One of the first round's 8 is caught already. Each round won brings a faster one, with more stars. Only the round's own can be caught.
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

  await context.setOffline(false);
  // The game looks for the internet every few seconds, and then the whole app loads again.
  await expect(page.getByRole('heading', { name: /Star Arcade/ })).toBeVisible({ timeout: 20_000 });
});

test('without internet, any page by night is a friend on a cloud', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'the same on every screen');
  await loseInternet(page, 'night');
  const friend = page.locator('.night-friend-self').filter({ visible: true });
  await expect(friend).toHaveCSS('opacity', '1');
  await expect(page.locator('.night-friend > span')).toHaveText(/^No internet right now/);
  await expect(page.getByText('Catch all the stars!')).toBeHidden();
});
