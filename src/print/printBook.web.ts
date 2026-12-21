import { Asset } from 'expo-asset';

import { lineArt } from './lineArt';
import { outlineStrength } from './outlineModel';
import { pagePicture, printDocument, type PrintedPage, type PrintOptions } from './printedBook';

/** The browser prints; the iPhone app doesn't yet (see `printBook.ts`). */
export const canPrint = true;

/** A picture's full address, so the print frame can load it. */
function pictureAddress(picture: number): string {
  return new URL(Asset.fromModule(picture).uri, document.baseURI).href;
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

/** Width the outline finder looks at: enough to see faces, and about two seconds of work. */
const findWidth = 512;

/** The picture as a coloring page (black outlines on white), as an image address. */
export async function coloringPage(picture: number): Promise<string> {
  const image = await loadImage(pictureAddress(picture));
  // The finding below holds the page for a moment: let the screen show progress first.
  await new Promise((resolve) => setTimeout(resolve, 0));
  const width = findWidth;
  // The finder works in blocks of 8 pixels.
  const height = Math.max(
    8,
    Math.round((findWidth * image.naturalHeight) / image.naturalWidth / 8) * 8,
  );
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const reading = canvas.getContext('2d', { willReadFrequently: true })!;
  reading.drawImage(image, 0, 0, width, height);
  const rgba = reading.getImageData(0, 0, width, height).data;
  const art = lineArt(outlineStrength(rgba, width, height), width);

  const page = document.createElement('canvas');
  page.width = art.width;
  page.height = art.height;
  const context = page.getContext('2d')!;
  context.fillStyle = '#fff';
  context.fillRect(0, 0, art.width, art.height);
  context.strokeStyle = '#000';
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
 * Opens the printer's window for the book: pictures in color, or as outlines
 * to color in (`outlines` gives a picture's coloring page). Resolves once the
 * window is open.
 */
export async function printBook(
  pages: readonly PrintedPage[],
  options: PrintOptions,
  title: string,
  outlines: (picture: number) => Promise<string>,
): Promise<void> {
  const pictures = new Set(pages.map(pagePicture).filter((picture) => picture !== undefined));
  const addresses = new Map(
    await Promise.all(
      Array.from(pictures, async (picture) => {
        const address =
          options.pictures === 'coloring' ? await outlines(picture) : pictureAddress(picture);
        return [picture, address] as const;
      }),
    ),
  );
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
