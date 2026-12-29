/**
 * Draws the art for The Sock Monster Who Wanted a Pair, whose hero is the
 * child's own character in the book's sticker style:
 *
 *   node scripts/starring/make.mjs <folder with a1..a8.webp and m1..m8.png>
 *
 * a<N> is a finished page whose child has no hair. m<N> marks it: red is the
 * skin, green the pajamas, blue what stands in front of the hair (over 200) or
 * just isn't the background (over 60). The folder is in the project's files,
 * under custom-books/page/art.
 *
 * Skin, pajamas and hair come out as white shapes for the app to tint, with
 * their lines and shading in a frame of their own.
 * Then run `python scripts/starring/darker.py`, which draws the lines for dark skin.
 */
import { Buffer } from 'node:buffer';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { chromium } from '@playwright/test';

import { stickers } from './stickers.mjs';

const from = process.argv[2];
if (!from) throw new Error('Say which folder holds a1..a8.webp and m1..m8.png');
const root = join(import.meta.dirname, '../..');
const pagesOut = join(root, 'assets/starring/sock-monster-who-wanted-a-pair');
const partsOut = join(root, 'assets/starring/stickers');
mkdirSync(partsOut, { recursive: true });

/** Where the head of page 4, which all hair is drawn on, sits on each page. */
const heads = [
  [0.8922, -0.1184, 0.1184, 0.8922, 229.2426, 54.3831],
  [0.8837, -0.0309, 0.0309, 0.8837, 19.9643, 28.4447],
  [1.0083, -0.0656, 0.0656, 1.0083, -38.024, 211.1456],
  [1, 0, 0, 1, 0, 0],
  [0.8612, 0.0053, -0.0053, 0.8612, 140.9199, 10.4879],
  [-0.6732, -0.1143, -0.1143, 0.6732, 1223.5975, 89.4292],
  [-0.8985, -0.0453, -0.0453, 0.8985, 1385.3626, 79.8414],
  [0.8837, -0.0309, 0.0309, 0.8837, 125.9643, 34.4447],
];
/** What the hair and the worn things are drawn in, around page 4's head. */
const partBox = [76, -12, 720, 784];

const url = (file, type) => `data:image/${type};base64,${readFileSync(file).toString('base64')}`;
const save = (file, data) => writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH });
const tab = await browser.newPage();
await tab.evaluate((source) => {
  const canvas = (w, h) => {
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    return c.getContext('2d', { willReadFrequently: true });
  };
  /**
   * What must lie over a flat `base` to give the colour `v` back: as clear as
   * can be, but at least `least` solid. Tiny differences are only the painting's grain.
   */
  const over = (v, base, least) => {
    let a = 0;
    for (let k = 0; k < 3; k++) {
      const d = v[k] - base[k];
      a = Math.max(a, d < 0 ? -d / base[k] : d / Math.max(40, 255 - base[k]));
    }
    a = Math.max(least, a < 0.04 ? 0 : a);
    return a === 0 ? [0, 0, 0, 0] : [...v.map((c, k) => (c - (1 - a) * base[k]) / a), a];
  };
  window.kit = { canvas, over, draw: new Function(`return ${source}`)()() };
}, stickers.toString());

const scenes = await Promise.all(
  heads.map(async (head, i) => {
    const art = [
      url(join(from, `a${i + 1}.webp`), 'webp'),
      url(join(from, `m${i + 1}.png`), 'png'),
    ];
    const made = await tab.evaluate(
      async ([art, head, [px, py, pw, ph]]) => {
        const { canvas, over } = window.kit;
        const N = 1400;
        const scale = 6 / 7;
        const read = async (src) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          const c = canvas(N, N);
          c.drawImage(image, 0, 0, N, N);
          return c.getImageData(0, 0, N, N).data;
        };
        const [a, m] = await Promise.all(art.map(read));
        // Everything the child or their hair can touch.
        const xs = [];
        const ys = [];
        for (const [x, y] of [
          [px, py],
          [px + pw, py],
          [px, py + ph],
          [px + pw, py + ph],
        ]) {
          xs.push(head[0] * x + head[2] * y + head[4]);
          ys.push(head[1] * x + head[3] * y + head[5]);
        }
        for (let i = 0; i < m.length; i += 4) {
          if (m[i] < 40 && m[i + 1] < 40) continue;
          xs.push((i / 4) % N);
          ys.push(Math.floor(i / 4 / N));
        }
        const low = (v) => Math.max(0, Math.floor(v.reduce((p, q) => Math.min(p, q)) / 7) * 7);
        const high = (v) => Math.min(N, Math.ceil(v.reduce((p, q) => Math.max(p, q)) / 7) * 7);
        const box = [low(xs), low(ys)];
        box.push(high(xs) - box[0], high(ys) - box[1]);
        const [x0, y0, w, h] = box;
        const caramel = [217, 152, 113];
        const yellow = [253, 242, 174];
        // Head skin, head lines; then the same with pajamas for all in front of the hair.
        const frames = [0, 1, 2, 3, 4].map(() => new ImageData(w, h));
        const put = (frame, at, c, alpha) => {
          const d = frames[frame].data;
          for (let k = 0; k < 3; k++) d[at + k] = c[k];
          d[at + 3] = alpha * 255;
        };
        const white = [255, 255, 255];
        /** Whether pajamas are close by on every side, as around a printed star. */
        const onCloth = (x, y) =>
          [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].every(([dx, dy]) => {
            for (let step = 1; step <= 34; step++) {
              if (m[((y + dy * step) * N + x + dx * step) * 4 + 1] > 128) return true;
            }
            return false;
          });
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = ((y + y0) * N + x + x0) * 4;
            const at = (y * w + x) * 4;
            if (m[i + 2] <= 60) continue;
            const v = [a[i], a[i + 1], a[i + 2]];
            const skin = m[i] / 255;
            // The mask cuts wide around the stars printed on the pajamas: keep their colour, not the cloth's.
            const printed = m[i + 1] < 128 && skin === 0 && onCloth(x + x0, y + y0);
            const off = Math.max(...yellow.map((c, k) => Math.abs(a[i + k] - c)));
            const wear = printed ? 1 : m[i + 1] / 255;
            const front = m[i + 2] > 200;
            // The part in front of the hair is drawn under it too, so no seam shows between them.
            if (skin > 0 && skin >= wear) {
              const [r, g, b, s] = over(v, caramel, 1 - skin);
              put(0, at, white, 1);
              put(1, at, [r, g, b], s);
              if (front) {
                put(2, at, white, 1);
                put(4, at, [r, g, b], s);
              }
            } else if (wear > 0) {
              put(3, at, white, 1);
              const [r, g, b, s] = over(v, yellow, printed ? Math.min(1, off / 45) : 1 - wear);
              put(4, at, [r, g, b], s);
            } else put(front ? 4 : 1, at, v, 1);
          }
        }
        const sheet = canvas(w * scale, h * scale * frames.length);
        sheet.imageSmoothingQuality = 'high';
        frames.forEach((frame, i) => {
          const c = canvas(w, h);
          c.putImageData(frame, 0, 0);
          sheet.drawImage(c.canvas, 0, i * h * scale, w * scale, h * scale);
        });
        const whole = canvas(N * scale, N * scale);
        whole.imageSmoothingQuality = 'high';
        const image = new Image();
        image.src = art[0];
        await image.decode();
        whole.drawImage(image, 0, 0, N * scale, N * scale);
        return {
          box,
          kid: sheet.canvas.toDataURL('image/webp', 0.9),
          whole: whole.canvas.toDataURL('image/webp', 0.86),
        };
      },
      [art, head, partBox],
    );
    save(join(pagesOut, `kid-0${i + 1}.webp`), made.kid);
    save(join(pagesOut, `page-0${i + 1}.webp`), made.whole);
    return { box: made.box, head };
  }),
);

const parts = await tab.evaluate(([x, y, w, h]) => {
  const { canvas, over, draw } = window.kit;
  const scale = 0.75;
  const brown = { base: '#96603a', shade: '#7b4a2e', line: '#5b2f1f', light: '#c48f62' };
  const base = [150, 96, 58];
  const layer = (paint) => {
    const c = canvas(w * scale, h * scale);
    c.scale(scale, scale);
    c.translate(-x, -y);
    paint(c);
    return c;
  };
  const border = (paint) => {
    const flat = layer(paint);
    const c = canvas(w * scale, h * scale);
    c.shadowColor = 'rgba(90,50,90,.22)';
    c.shadowBlur = 7;
    c.shadowOffsetY = 3;
    c.drawImage(flat.canvas, 0, 0);
    return c;
  };
  /** Splits brown hair into its shape, for tinting, and its lines and shading. */
  const split = (c) => {
    const image = c.getImageData(0, 0, c.canvas.width, c.canvas.height);
    const shape = new ImageData(image.width, image.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const d = image.data;
      if (d[i + 3] === 0) continue;
      shape.data.set([255, 255, 255, d[i + 3]], i);
      const [r, g, b, a] = over([d[i], d[i + 1], d[i + 2]], base, 0);
      d.set([r, g, b, a * d[i + 3]], i);
    }
    return [shape, image].map((frame) => {
      const out = canvas(image.width, image.height);
      out.putImageData(frame, 0, 0);
      return out;
    });
  };
  const sheet = (frames) => {
    const c = canvas(w * scale, h * scale * frames.length);
    frames.forEach((frame, i) => c.drawImage(frame.canvas, 0, i * h * scale));
    return c.canvas.toDataURL('image/webp', 0.9);
  };
  const out = {};
  for (const name of Object.keys(draw.styles)) {
    out[`hair-${name}`] = sheet([
      border((c) => draw.border(c, name)),
      ...split(layer((c) => draw.back(c, name, brown))),
      ...split(layer((c) => draw.front(c, name, brown))),
    ]);
  }
  for (const name of Object.keys(draw.things)) {
    out[`worn-${name}`] = sheet([
      border((c) => draw.wearBorder(c, name)),
      layer((c) => draw.wear(c, name)),
    ]);
  }
  return out;
}, partBox);
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
for (const [name, data] of Object.entries(parts)) save(join(partsOut, `${kebab(name)}.webp`), data);

writeFileSync(
  join(root, 'src/reader/sticker-scenes.json'),
  JSON.stringify({ partBox, scenes }, null, 2),
);
await browser.close();
