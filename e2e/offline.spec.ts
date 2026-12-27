import { expect, test } from '@playwright/test';

test('without internet, any page is the star game, until the internet is back', async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== 'phone', 'the same on every screen');
  await page.goto('./library');
  // The game is on the device once public/sw.js has it.
  await page.waitForFunction(async () => {
    const { scope } = await navigator.serviceWorker.ready;
    return Boolean(await caches.match(new URL('offline', scope)));
  });

  await context.setOffline(true);
  await page.goto('./arcade');
  await expect(page.getByText('Catch all the stars!')).toBeVisible();
  // A star is out of reach while it hides: a tap in the middle of a cloud catches nothing.
  const cloud = (await page.locator('.star-tap-cloud').first().boundingBox())!;
  await page.mouse.click(cloud.x + cloud.width / 2, cloud.y + cloud.height * 0.6);
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
  const picture = page.locator('.star-tap-kid img').first();
  expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  for (const star of await page.getByRole('checkbox').all()) await star.dispatchEvent('click');
  await expect(page.getByText('You caught them all!')).toBeVisible();
  await page.getByRole('button', { name: 'Again!' }).click();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);

  await context.setOffline(false);
  await expect(page.getByRole('heading', { name: /Star Arcade/ })).toBeVisible();
});
