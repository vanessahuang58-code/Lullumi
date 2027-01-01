import { expect, test, type Page } from '@playwright/test';

import { storageKey } from '../src/storage/key';
import { supabaseUrl } from '../src/account/config';
import { accountsReady } from '../src/account/session';
import { tipsSeen } from '../src/dashboard/tipsSeen';
import { promiseVersion } from '../src/family/promise';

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
      /** The first word that breaks onto a second line in the middle, if any. */
      broken?: string;
    }[] = [];
    const brokenWord = (el: Element) => {
      for (const node of Array.from(el.childNodes)) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        for (const word of node.textContent!.matchAll(/[\p{L}\p{N}'’]+/gu)) {
          const range = document.createRange();
          range.setStart(node, word.index);
          range.setEnd(node, word.index + word[0].length);
          const [first, ...rest] = Array.from(range.getClientRects());
          if (first && rest.some((line) => line.top > first.top + 4)) return word[0];
        }
      }
    };
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      // Text kept only for screen readers is out of sight by design.
      if (el.closest('[data-testid="sr-only"]')) continue;
      // A picture made of layered parts (a hero in a painting) is one picture: only its frame counts.
      if (el.parentElement?.closest('[role="img"]')) continue;
      // See-through lights and vines over what's near them, the day behind it, and planets round a galaxy, by design.
      if (
        el.closest(
          '[data-testid="star-frame"], [data-testid="twinkle"], [data-testid="vine-column"], [data-testid="daylight"], [data-testid="lumiverse"], [data-testid="sky-life"], [data-testid="goal-light"]',
        )
      )
        continue;
      // A bouncy heading counts as one box: its tilted letters lean into each other by design.
      const bouncy = el.closest('[data-testid="bouncy-heading"]');
      if (bouncy && bouncy !== el) continue;
      const isText =
        el === bouncy ||
        Array.from(el.childNodes).some(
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
        broken: brokenWord(el),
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
  // The test browser crashes when asked about its speech listener, so pages open as on a
  // browser without one, which is what an iPhone has.
  await page.addInitScript(() => Reflect.deleteProperty(window, 'SpeechRecognition'));
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    storageKey('family'),
    JSON.stringify({
      name: 'Mia',
      birthMonth: 4,
      birthYear: 2021,
      goals: ['fun'],
      consentedAt: '2026-12-19T20:00:00.000Z',
      consentVersion: promiseVersion,
      done: true,
    }),
  ] as const);
});

/** The dashboard's first-visit tips count as seen, so what they cover is checked. */
const tipsKey = storageKey(tipsSeen);

/** Pages only a signed-in grown-up sees; the check opens them with a made-up login. */
const accountOnly = ['avatar', 'dashboard', 'stories'];

/** A login the account service accepts from storage without asking the network. */
function madeUpLogin() {
  const user = {
    id: 'layout-check',
    email: 'grown-up@example.com',
    aud: 'authenticated',
    // Without the grown-up's OK, every account page sends them to sign-up instead.
    user_metadata: { consentedAt: '2026-12-19T20:00:00.000Z', consentVersion: promiseVersion },
  };
  return JSON.stringify({
    access_token: 'layout-check',
    refresh_token: 'layout-check',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: 4102444800, // 2100
    user,
  });
}

async function logIn(page: Page) {
  const key = storageKey(`sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`);
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [
    key,
    // Saved the app's way: the account service's text, inside the app's own JSON.
    JSON.stringify(madeUpLogin()),
  ] as const);
}

/** What each of the dashboard's tips is about, in order; `undefined` points at nothing. */
const tipTargets = [
  'Dress up my character',
  'My Library',
  'Make a Story',
  undefined,
  'Lumiverse Stories',
  'Games & Learning',
  'Star Shop',
  /^My goals/,
  'Parent controls',
];

/** Besides the phones and the tablet: a small iPhone in Safari, and low, wide windows. */
const lowScreens = [
  { width: 375, height: 548 },
  { width: 768, height: 560 },
  { width: 1024, height: 560 },
];

test("the dashboard's first-visit tips fit the screen", async ({ page }) => {
  await walkThroughTips(page);
});

for (const size of lowScreens) {
  test(`the tips fit a ${size.width} by ${size.height} screen`, async ({ page }, { project }) => {
    test.skip(project.name !== 'phone', 'The size is its own, so one device is enough.');
    await page.setViewportSize(size);
    await walkThroughTips(page);
  });
}

async function walkThroughTips(page: Page) {
  if (accountsReady) await logIn(page);
  await page.goto('./dashboard');
  const { width, height } = page.viewportSize()!;
  const shown = page.getByTestId('tips');
  await expect(shown).toBeVisible();
  for (const name of tipTargets) {
    const [box, light] = [page.getByTestId('tip-words'), page.getByTestId('tip-light')];
    // Once the words have popped up and the light has moved there.
    for (const moving of name ? [box, light] : [box])
      await moving.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    const words = (await box.boundingBox())!;
    expect(words.x).toBeGreaterThanOrEqual(0);
    expect(words.y).toBeGreaterThanOrEqual(0);
    expect(words.x + words.width).toBeLessThanOrEqual(width);
    expect(words.y + words.height).toBeLessThanOrEqual(height);
    // A tap on a corner of the screen is enough: anywhere shows the next.
    const next = () => page.mouse.click(5, height / 2);
    if (!name) {
      await next();
      continue;
    }
    // The light is on the thing itself.
    const lit = (await light.boundingBox())!;
    const about = page.getByRole(name instanceof RegExp ? 'button' : 'link', { name });
    const thing = (await about.boundingBox())!;
    const [x, y] = [thing.x + thing.width / 2, thing.y + thing.height / 2];
    expect(x > lit.x && x < lit.x + lit.width, `${name} is lit`).toBe(true);
    expect(y > lit.y && y < lit.y + lit.height, `${name} is lit`).toBe(true);
    // They never cover what they are about.
    expect(words.y >= lit.y + lit.height || words.y + words.height <= lit.y).toBe(true);
    await next();
  }
  await expect(shown).toBeHidden();
}

for (const path of pages) {
  test(`"/${path}" fits the screen`, async ({ page }) => {
    const needsLogin = accountsReady && accountOnly.includes(path.split('?')[0]!);
    if (needsLogin) await logIn(page);
    await page.addInitScript((key) => localStorage.setItem(key, 'true'), tipsKey);
    await page.goto(`./${path}`);
    if (needsLogin) await expect(page).toHaveURL(new RegExp(path.split('?')[0]!));
    await page.evaluate(() => document.fonts.ready);
    // Pages that need the address or saved data show "waiting" until they've read them.
    await expect(page.getByTestId('waiting')).toHaveCount(0);
    if (needsLogin) expect(page.url(), 'sent to sign up instead').not.toContain('signup');
    // The crew hop over the words beside them as they arrive, so measure once they have landed.
    if (path === 'crew') {
      await page.evaluate(() =>
        Promise.allSettled(
          document
            .getAnimations()
            .filter((each) => Number.isFinite(each.effect?.getComputedTiming().endTime))
            .map((each) => each.finished),
        ),
      );
    }

    // An image tinted by the browser holds its whole sheet once more in an iPhone's memory,
    // which crashed "Try your own story". `SheetPart` tints on a canvas instead.
    await expect(page.locator('[style*="expo-image-tint"]')).toHaveCount(0);

    const width = page.viewportSize()!.width;
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, 'page scrolls sideways').toBeLessThanOrEqual(width);

    const boxes = await leafBoxes(page);
    expect(boxes.length, 'page shows something').toBeGreaterThan(0);
    for (const b of boxes) {
      expect(b.x, `"${b.text || b.tag}" starts off screen`).toBeGreaterThanOrEqual(0);
      expect(b.x + b.w, `"${b.text || b.tag}" ends off screen`).toBeLessThanOrEqual(width + 0.5);
      expect(b.clipped, `"${b.text || b.tag}" is clipped`).toBe(false);
      expect.soft(b.broken, `"${b.text}" breaks a word`).toBeUndefined();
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
