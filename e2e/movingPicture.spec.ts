import { expect, test } from '@playwright/test';

test('a drifting painting always fills its frame', async ({ page }) => {
  await page.goto('read?book=night-the-stars-fell-down');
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
