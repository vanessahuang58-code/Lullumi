import { Asset } from 'expo-asset';

import type { Picture } from '@/reader/books';
import { pageSide, type Scene } from '@/reader/starring';
import { headSteps, stickerLayers, type StickerLook } from '@/reader/stickerLayers';
import { paper } from '@/theme/palette';

import { printDocument, printedPictures, type PrintedPage, type PrintOptions } from './printedBook';

/** The browser prints; the iPhone app doesn't yet (see `printBook.ts`). */
export const canPrint = true;

/** A picture's full address, so the print frame can load it. */
function pictureAddress(picture: Picture): string {
  return new URL(
    typeof picture === 'string' ? picture : Asset.fromModule(picture).uri,
    document.baseURI,
  ).href;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Couldn't load the picture ${src}`));
    image.src = src;
  });
}

/** Width the outline finder looks at: enough to see a small child's face, and a few seconds of work. */
const findWidth = 768;
/** The tallest the finder looks at, as a share of its width; a taller picture is shown smaller, on white. */
const tallest = 2;

/** About three screen frames: long enough for the screen to draw, too short to notice. */
const pauseMs = 50;

/**
 * A short pause, so the screen draws its progress before a long piece of
 * work. A timer, not the next frame: frames stop in a hidden tab.
 */
function pause(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, pauseMs));
}

/** The picture as a coloring page (black outlines on white), as an image address. */
export async function coloringPage(picture: Picture): Promise<string> {
  // The outline finder's code and trained numbers load only when someone colors.
  const [image, { lineArt }, { outlineStrength }, { smoothBrushwork }] = await Promise.all([
    loadImage(pictureAddress(picture)),
    import('./lineArt'),
    import('./outlineModel'),
    import('./brushwork'),
  ]);
  // The finding below holds the page for several seconds: let the screen show it is working.
  await pause();
  const width = findWidth;
  const heightPerWidth = image.naturalHeight / image.naturalWidth;
  // The finder works in blocks of 8 pixels.
  const height = Math.max(8, Math.round((width * Math.min(tallest, heightPerWidth)) / 8) * 8);
  // The picture at its own proportions, as large as fits.
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const reading = canvas.getContext('2d', { willReadFrequently: true })!;
  // On white, so see-through parts of a picture read as paper, not as black.
  reading.fillStyle = paper.sheet;
  reading.fillRect(0, 0, width, height);
  reading.drawImage(
    image,
    (width - drawnWidth) / 2,
    (height - drawnHeight) / 2,
    drawnWidth,
    drawnHeight,
  );
  const rgba = smoothBrushwork(reading.getImageData(0, 0, width, height).data, width, height);
  const art = lineArt(outlineStrength(rgba, width, height), width);

  const page = document.createElement('canvas');
  page.width = art.width;
  page.height = art.height;
  const context = page.getContext('2d')!;
  context.fillStyle = paper.sheet;
  context.fillRect(0, 0, art.width, art.height);
  context.strokeStyle = paper.outline;
  context.lineWidth = art.pen;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.beginPath();
  for (const points of art.strokes) {
    context.moveTo(points[0]!, points[1]!);
    for (let i = 2; i < points.length; i += 2) context.lineTo(points[i]!, points[i + 1]!);
    // A stroke of one point still draws as a dot.
    if (points.length === 2) context.lineTo(points[0]!, points[1]!);
  }
  context.stroke();
  return page.toDataURL('image/png');
}

/**
 * A starring book's page with the child in it, as one picture for the printer:
 * the same drawings `StickerHero` lays over each other on the screen.
 */
export async function pictureWithChild(scene: Scene, look: StickerLook): Promise<string> {
  const layers = stickerLayers(scene, look);
  const sources = [...new Set([scene.page, ...layers.map((layer) => layer.source)])];
  const sheets = new Map(
    await Promise.all(
      sources.map(async (source) => [source, await loadImage(pictureAddress(source))] as const),
    ),
  );
  const canvas = document.createElement('canvas');
  canvas.width = pageSide;
  canvas.height = pageSide;
  const page = canvas.getContext('2d')!;
  page.drawImage(sheets.get(scene.page)!, 0, 0, pageSide, pageSide);
  for (const { source, box, count, index, tint, head } of layers) {
    const [x, y, w, h] = box as [number, number, number, number];
    const sheet = sheets.get(source)!;
    const frameHeight = sheet.naturalHeight / count;
    // Each frame is cut out and tinted on its own before it goes on the page.
    const frame = document.createElement('canvas');
    frame.width = sheet.naturalWidth;
    frame.height = Math.round(frameHeight);
    const cut = frame.getContext('2d')!;
    cut.drawImage(sheet, 0, -index * frameHeight);
    if (tint !== undefined) {
      cut.globalCompositeOperation = 'source-in';
      cut.fillStyle = tint;
      cut.fillRect(0, 0, frame.width, frame.height);
    }
    page.save();
    if (head) {
      const steps = headSteps(head);
      page.translate(steps.x, steps.y);
      page.rotate(steps.turn);
      page.scale(steps.scaleX, steps.scaleY);
    }
    page.drawImage(frame, x, y, w, h);
    page.restore();
  }
  return canvas.toDataURL('image/jpeg', 0.92);
}

/** The app's @font-face rules, so the printed book uses its letters. */
function fontCss(): string {
  const rules: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      for (const rule of Array.from(sheet.cssRules)) {
        if (rule instanceof CSSFontFaceRule) rules.push(rule.cssText);
      }
    } catch {
      // A style sheet from another site can't be read; it has none of ours.
    }
  }
  return rules.join('');
}

/**
 * Opens the printer's window for the book. `finished` gives each picture as it
 * prints: with the child in it, and as outlines for a coloring book. Resolves
 * once the window is open.
 */
export async function printBook(
  pages: readonly PrintedPage[],
  options: PrintOptions,
  title: string,
  finished: (picture: Picture) => Promise<Picture>,
): Promise<void> {
  const pictures = printedPictures(pages);
  const addresses = new Map<Picture, string>();
  // One at a time: each coloring page holds the screen for a moment, and the screen draws between them.
  for (const picture of pictures) {
    addresses.set(picture, pictureAddress(await finished(picture)));
  }
  const html = printDocument(pages, options, (picture) => addresses.get(picture)!, {
    title,
    fontCss: fontCss(),
  });
  await printInFrame(html);
}

/** Prints a page from a hidden frame, once its pictures and letters have loaded. */
async function printInFrame(html: string): Promise<void> {
  // A browser that never says printing ended leaves the last frame behind: clear it first.
  document.querySelectorAll('iframe[data-print-book]').forEach((old) => old.remove());
  const frame = document.createElement('iframe');
  frame.dataset.printBook = '';
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  frame.srcdoc = html;
  document.body.appendChild(frame);
  await loaded;
  const printed = frame.contentWindow!;
  await Promise.all([
    ...Array.from(printed.document.images, (image) => image.decode().catch(() => undefined)),
    printed.document.fonts.ready,
  ]);
  printed.addEventListener('afterprint', () => frame.remove(), { once: true });
  printed.focus();
  printed.print();
}
