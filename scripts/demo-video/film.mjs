// Films the demo video's clips in the real app, one frame at a time, so motion is always smooth.
// Usage: node scripts/demo-video/film.mjs <work dir> [clip ...]
//   PLAYWRIGHT_CHROMIUM_PATH: a Chromium to use instead of Playwright's own.
//   APP_URL (default https://lullumi.app/) is the site to film: a pull request's preview works too.
// Needs <work dir>/voice.json (voice.py), which sets how long each scene lasts. Writes
// <work dir>/frames/<clip>/00000.jpg ... and <work dir>/frames/<clip>.json, with the arrow's place.
//
// The page's clock is stopped and moved on by one frame between pictures, and so is every CSS
// animation. The app's account-only pages open with the made-up login the layout check uses, kept
// in this browser alone: no account is made and nothing is sent.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { chromium } from '@playwright/test';

import { supabaseUrl } from '../../src/account/config.ts';
import { promiseVersion } from '../../src/family/promise.ts';
import { storageKey } from '../../src/storage/key.ts';
import { clips } from './clips.mjs';
import { fps, sceneLength } from './timing.mjs';

const [work, ...only] = process.argv.slice(2);
const appUrl = new URL(process.env.APP_URL ?? 'https://lullumi.app/');
const voice = JSON.parse(readFileSync(join(work, 'voice.json'), 'utf8'));
const preview = /^\/pr-(\d+)\//.exec(appUrl.pathname)?.[1];
const loginKey = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`;
const screens = { wide: { width: 1280, height: 720 }, phone: { width: 390, height: 780 } };
/** Pages filmed at a time: each keeps about one processor busy. */
const atOnce = 4;

/** A pretend child, already set up. */
const family = {
  family: {
    name: 'Mia',
    birthMonth: 4,
    birthYear: 2021,
    goals: ['fun'],
    consentedAt: '2026-12-26T20:00:00.000Z',
    consentVersion: promiseVersion,
    done: true,
  },
  'reader-settings': { name: 'Mia', grade: '1', sameHelp: 2 },
  [loginKey]: JSON.stringify({
    access_token: 'demo-video',
    refresh_token: 'demo-video',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: 4102444800,
    user: { id: 'demo-video', email: 'grown-up@example.com', aud: 'authenticated' },
  }),
};

/** Runs in the page before the app: what is saved, the same luck every time, and smooth scrolls by the page's clock. */
function setTheStage({ saved, seed }) {
  // The test browser crashes when asked about its speech listener.
  delete window.SpeechRecognition;
  if (!sessionStorage.getItem('staged')) {
    sessionStorage.setItem('staged', '1');
    for (const [name, value] of saved) localStorage.setItem(name, JSON.stringify(value));
  }
  let luck = seed;
  Math.random = () => {
    luck = (luck + 0x6d2b79f5) | 0;
    let t = Math.imul(luck ^ (luck >>> 15), 1 | luck);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const jump = Element.prototype.scrollTo;
  const glide = (el, left, top) => {
    const from = [el.scrollLeft, el.scrollTop];
    const snap = el.style.scrollSnapType;
    el.style.scrollSnapType = 'none';
    const start = performance.now();
    const step = () => {
      const part = Math.min(1, (performance.now() - start) / 450);
      const eased = 1 - (1 - part) ** 3;
      jump.call(el, {
        left: from[0] + ((left ?? from[0]) - from[0]) * eased,
        top: from[1] + ((top ?? from[1]) - from[1]) * eased,
        behavior: 'instant',
      });
      if (part < 1) requestAnimationFrame(step);
      else el.style.scrollSnapType = snap;
    };
    step();
  };
  for (const name of ['scroll', 'scrollTo'])
    Element.prototype[name] = function (...to) {
      const [first] = to;
      if (first?.behavior === 'smooth') glide(this, first.left, first.top);
      else jump.apply(this, to);
    };
}

/** Films one clip in a browser window of its own. */
async function film(browser, name, clip) {
  const size = screens[clip.screen ?? 'wide'];
  const context = await browser.newContext({
    viewport: size,
    deviceScaleFactor: 2,
    timezoneId: 'America/Los_Angeles',
  });
  try {
    await filmIn(context, name, clip, size);
  } finally {
    await context.close();
  }
}

async function filmIn(context, name, clip, size) {
  const saved = Object.entries({ ...family, ...clip.saved }).map(([n, v]) => [
    storageKey(n, preview ?? ''),
    v,
  ]);
  await context.addInitScript(setTheStage, { saved, seed: clip.seed ?? 7 });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const loading = new Set();
  page.on('request', (r) => r.resourceType() === 'image' && loading.add(r));
  for (const ended of ['requestfinished', 'requestfailed'])
    page.on(ended, (r) => loading.delete(r));
  const settled = async () => {
    for (let i = 0; i < 60 && loading.size > 0; i++) await page.waitForTimeout(50);
  };

  await page.clock.install({ time: new Date(clip.time ?? '2026-12-27T10:00:00-08:00') });
  await page.goto(new URL(clip.path, appUrl).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3000);
  await settled();
  const box = async (target) => {
    const found = await target.first().boundingBox();
    if (!found) throw new Error(`nothing on screen for ${target}`);
    // A press on something scrolled out of sight or covered would do nothing.
    const seen = await target.first().evaluate((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      const top = document.elementFromPoint(x + width / 2, y + height / 2);
      return top !== null && (el.contains(top) || top.contains(el));
    });
    if (!seen) throw new Error(`out of sight: ${target}`);
    return found;
  };
  await clip.before?.(page);
  await page.waitForTimeout(500);
  await settled();
  await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000));

  const folder = join(work, 'frames', name);
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  const cdp = await context.newCDPSession(page);
  const length = Math.round(sceneLength(voice, clip.scene) * fps);
  const track = [];
  const arrow = { x: size.width * 0.6, y: size.height * 0.8, down: false, shown: false };

  const frame = async () => {
    if (track.length >= length) return;
    await page.clock.runFor(
      Math.round(((track.length + 1) * 1000) / fps) - Math.round((track.length * 1000) / fps),
    );
    await page.evaluate((ms) => {
      for (const move of document.getAnimations()) {
        if (move.playState === 'running') move.pause();
        if (move.playState !== 'paused') continue;
        const next = Number(move.currentTime ?? 0) + ms;
        const end = move.effect?.getComputedTiming().endTime ?? 0;
        if (next >= end) move.finish();
        else move.currentTime = next;
      }
    }, 1000 / fps);
    await settled();
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 92,
      optimizeForSpeed: true,
    });
    writeFileSync(join(folder, `${String(track.length).padStart(5, '0')}.jpg`), data, 'base64');
    track.push({ ...arrow });
  };
  const until = async (seconds) => {
    while (track.length < Math.min(length, Math.round(seconds * fps))) await frame();
  };
  const actor = {
    page,
    size,
    until,
    /** Moves the arrow to the middle of something, easing in and out. */
    async point(target, seconds = 0.4) {
      const b = await box(target);
      const from = { ...arrow };
      const to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      arrow.shown = true;
      const steps = Math.round(seconds * fps);
      for (let i = 1; i <= steps; i++) {
        const part = i / steps;
        const eased = part * part * (3 - 2 * part);
        arrow.x = from.x + (to.x - from.x) * eased;
        arrow.y = from.y + (to.y - from.y) * eased;
        await page.mouse.move(arrow.x, arrow.y);
        await frame();
      }
    },
    /** Scrolls the list something is in until it is in the middle. */
    async show(target) {
      await target.first().evaluate((el) => {
        let list = el.parentElement;
        while (
          list &&
          !(
            list.scrollHeight > list.clientHeight + 1 &&
            /auto|scroll/.test(getComputedStyle(list).overflowY)
          )
        )
          list = list.parentElement;
        const box = el.getBoundingClientRect();
        const around = list.getBoundingClientRect();
        const by = box.y + box.height / 2 - (around.y + around.height / 2);
        // Not `scrollTo`, which the app's lists replace with their own.
        list.scroll({ top: list.scrollTop + by, behavior: 'smooth' });
      });
      for (let i = 0; i < Math.round(0.5 * fps); i++) await frame();
    },
    /** Points at something and presses it. */
    async tap(target, seconds) {
      await actor.point(target, seconds);
      arrow.down = true;
      await page.mouse.down();
      await frame();
      await frame();
      await page.mouse.up();
      arrow.down = false;
      await frame();
    },
    /** Drags what is under the arrow to a place on the screen. */
    async drag(x, y, seconds = 0.8) {
      const from = { ...arrow };
      arrow.down = true;
      await page.mouse.down();
      const steps = Math.round(seconds * fps);
      for (let i = 1; i <= steps; i++) {
        const part = i / steps;
        const eased = part * part * (3 - 2 * part);
        arrow.x = from.x + (x - from.x) * eased;
        arrow.y = from.y + (y - from.y) * eased;
        await page.mouse.move(arrow.x, arrow.y);
        await frame();
      }
      await page.mouse.up();
      arrow.down = false;
      await frame();
    },
    async type(text, seconds) {
      for (const letter of text) {
        await page.keyboard.type(letter);
        const steps = Math.max(1, Math.round((seconds / text.length) * fps));
        for (let i = 0; i < steps; i++) await frame();
      }
    },
  };
  await clip.act(actor);
  await until(length / fps);
  writeFileSync(join(work, 'frames', `${name}.json`), JSON.stringify(track));
}

const unknown = only.filter((name) => !(name in clips));
if (unknown.length > 0) throw new Error(`No such clip: ${unknown.join(', ')}`);
const waiting = Object.entries(clips).filter(([name]) => only.length === 0 || only.includes(name));
mkdirSync(join(work, 'frames'), { recursive: true });
let failed = false;
await Promise.all(
  Array.from({ length: atOnce }, async () => {
    // Its own browser, so clips share nothing.
    const browser = await chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
    });
    while (waiting.length > 0) {
      const [name, clip] = waiting.shift();
      const start = Date.now();
      try {
        await film(browser, name, clip);
        console.log(`${name}: ${Math.round((Date.now() - start) / 1000)} s`);
      } catch (error) {
        failed = true;
        console.error(`${name}: ${error.message}`);
      }
    }
    await browser.close();
  }),
);
process.exit(failed ? 1 : 0);
