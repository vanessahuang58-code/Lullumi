import { heroPageSide, type HeroLayer } from '@/heroes/heroArt';
import type { Picture } from '@/reader/books';
import { pageSide, type Scene } from '@/reader/starring';
import { drawStickers, stickerSources } from '@/reader/stickerCanvas';
import type { StickerLook } from '@/reader/stickerLayers';
import { paper } from '@/theme/palette';
import { loadImage, pictureAddress } from '@/ui/loadImage';

import {
  fitWords,
  printDocument,
  printedPictures,
  type PrintedPage,
  type PrintOptions,
  type PrintSteps,
  type SheetLayout,
} from './printedBook';

/** The browser prints; the iPhone app doesn't yet (see `printBook.ts`). */
export const canPrint = true;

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
    loadImage(picture),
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
  const sources = [scene.page, ...stickerSources(scene, look)];
  const sheets = new Map(
    await Promise.all(sources.map(async (source) => [source, await loadImage(source)] as const)),
  );
  const canvas = document.createElement('canvas');
  canvas.width = pageSide;
  canvas.height = pageSide;
  const page = canvas.getContext('2d')!;
  page.drawImage(sheets.get(scene.page)!, 0, 0, pageSide, pageSide);
  drawStickers(page, scene, look, sheets);
  return canvas.toDataURL('image/jpeg', 0.92);
}

/** A page with the visitor's own child in it, as one picture for the printer: `HeroLayers` drawn on a canvas. */
export async function pictureOfLayers(layers: readonly HeroLayer[]): Promise<string> {
  const images = await Promise.all(layers.map((layer) => loadImage(layer.source)));
  const canvas = document.createElement('canvas');
  canvas.width = heroPageSide;
  canvas.height = heroPageSide;
  const page = canvas.getContext('2d')!;
  page.scale(heroPageSide, heroPageSide);
  layers.forEach(({ x, y, width, height, turn, mirrored }, i) => {
    page.save();
    page.translate(x + width / 2, y + height / 2);
    page.rotate((turn * Math.PI) / 180);
    if (mirrored) page.scale(-1, 1);
    page.drawImage(images[i]!, -width / 2, -height / 2, width, height);
    page.restore();
  });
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
 * Opens the printer's window for the book, and resolves once it is open; or
 * resolves with no window as soon as the book is no longer `wanted`.
 */
export async function printBook(
  pages: readonly PrintedPage[],
  options: PrintOptions,
  title: string,
  { finished, wanted }: PrintSteps,
): Promise<void> {
  const pictures = printedPictures(pages);
  const addresses = new Map<Picture, string>();
  // One at a time: each coloring page holds the screen for a moment, and the screen draws between them.
  for (const picture of pictures) {
    if (!wanted()) return;
    addresses.set(picture, pictureAddress(await finished(picture)));
  }
  const html = printDocument(pages, options, (picture) => addresses.get(picture)!, {
    title,
    fontCss: fontCss(),
  });
  await printInFrame(html, options.layout, wanted);
}

/** Prints a page from a hidden frame, once its pictures and letters have loaded. */
async function printInFrame(
  html: string,
  layout: SheetLayout,
  wanted: () => boolean,
): Promise<void> {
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
  if (!wanted()) {
    frame.remove();
    return;
  }
  fitWords(printed.document, layout);
  printed.addEventListener('afterprint', () => frame.remove(), { once: true });
  printed.focus();
  printed.print();
}
