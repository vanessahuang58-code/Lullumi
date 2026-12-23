import { expect, test, type Page } from '@playwright/test';

import { storageKey } from '../src/storage/key';

import { pages } from './pages';

/** Boxes of visible leaf elements (text and images), in page coordinates. */
async function leafBoxes(page: Page) {
  return page.evaluate(() => {
    const out: {
      tag: string;
      text: string;
      x: number;
      y: number;
      w: number;
      h: number;
      clipped: boolean;
    }[] = [];
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      // Text kept only for screen readers is out of sight by design.
      if (el.closest('[data-testid="sr-only"]')) continue;
      // A picture made of layered parts (a character on a stage) is one picture: only its frame counts.
      if (el.parentElement?.closest('[role="img"]')) continue;
      const isText = Array.from(el.childNodes).some(
        (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
      );
      const isImage = el.tagName === 'IMG' || el.getAttribute('role') === 'img';
      if (!isText && !isImage) continue;
      // Only the part a clipping ancestor lets through shows (a moving picture inside its frame).
      const r = el.getBoundingClientRect();
      let [left, top, right, bottom] = [r.left, r.top, r.right, r.bottom];
      for (let a = el.parentElement; a; a = a.parentElement) {
        const s = getComputedStyle(a);
        const c = a.getBoundingClientRect();
        const hides = (o: string) => o === 'hidden' || o === 'clip';
        // A page that scrolls is checked whole. A row to swipe, or a list that scrolls in part of
        // the screen, shows only what is inside it: the rest is out of sight, not over its neighbours.
        const partOfScreen = s.overflowY !== 'visible' && c.height < window.innerHeight * 0.8;
        if (!(hides(s.overflowX) && hides(s.overflowY)) && !partOfScreen) continue;
        [left, top] = [Math.max(left, c.left), Math.max(top, c.top)];
        [right, bottom] = [Math.min(right, c.right), Math.min(bottom, c.bottom)];
      }
      if (right - left <= 0 || bottom - top <= 0) continue;
      out.push({
        tag: el.tagName,
        text: (el.textContent ?? '').trim().slice(0, 40),
        x: left + window.scrollX,
        y: top + window.scrollY,
        w: right - left,
        h: bottom - top,
        // Text overflowing a box that hides its overflow is cut off.
        clipped:
          isText &&
          (style.overflowX !== 'visible' || style.overflowY !== 'visible') &&
          (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1),
      });
    }
    return out;
  });
}

// Set up as a family that has finished the welcome steps, so the home page stays put.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    storageKey('family'),
    JSON.stringify({ name: 'Mia', birthMonth: 4, birthYear: 2021, goals: ['fun'], done: true }),
  ] as const);
});

for (const path of pages) {
  test(`"/${path}" fits the screen`, async ({ page }) => {
    await page.goto(`./${path}`);
    await page.evaluate(() => document.fonts.ready);
    // Pages that need the address or saved data show "waiting" until they've read them.
    await expect(page.getByTestId('waiting')).toHaveCount(0);

    const width = page.viewportSize()!.width;
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, 'page scrolls sideways').toBeLessThanOrEqual(width);

    const boxes = await leafBoxes(page);
    expect(boxes.length, 'page shows something').toBeGreaterThan(0);
    for (const b of boxes) {
      expect(b.x, `"${b.text || b.tag}" starts off screen`).toBeGreaterThanOrEqual(0);
      expect(b.x + b.w, `"${b.text || b.tag}" ends off screen`).toBeLessThanOrEqual(width + 0.5);
      expect(b.clipped, `"${b.text || b.tag}" is clipped`).toBe(false);
    }
    // No two leaves overlap, unless one contains the other (nested text).
    for (const [i, a] of boxes.entries()) {
      for (const b of boxes.slice(i + 1)) {
        const overlap =
          a.x < b.x + b.w - 0.5 &&
          b.x < a.x + a.w - 0.5 &&
          a.y < b.y + b.h - 0.5 &&
          b.y < a.y + a.h - 0.5;
        const nested =
          (a.x <= b.x && a.y <= b.y && a.x + a.w >= b.x + b.w && a.y + a.h >= b.y + b.h) ||
          (b.x <= a.x && b.y <= a.y && b.x + b.w >= a.x + a.w && b.y + b.h >= a.y + a.h);
        expect(overlap && !nested, `"${a.text || a.tag}" overlaps "${b.text || b.tag}"`).toBe(
          false,
        );
      }
    }
  });
}
