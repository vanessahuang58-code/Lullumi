import { Asset } from 'expo-asset';

import { lineArt } from './lineArt';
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

/** Width the outlines are traced at: plenty for bold outlines, and quick. */
const traceWidth = 640;

/** The picture's brightness (0–255), row after row. */
function brightness(image: HTMLImageElement, width: number, height: number): Float32Array {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, width, height);
  const rgba = context.getImageData(0, 0, width, height).data;
  const values = new Float32Array(width * height);
  for (let i = 0; i < values.length; i++) {
    values[i] = 0.299 * rgba[i * 4]! + 0.587 * rgba[i * 4 + 1]! + 0.114 * rgba[i * 4 + 2]!;
  }
  return values;
}

/** The picture as a coloring page (black outlines on white), as an image address. */
export async function coloringPage(picture: number): Promise<string> {
  const image = await loadImage(pictureAddress(picture));
  const width = traceWidth;
  const height = Math.round((traceWidth * image.naturalHeight) / image.naturalWidth);
  const ink = lineArt(brightness(image, width, height), width);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d')!;
  const pixels = context.createImageData(width, height);
  // Black or white, fully opaque; written in place, with no new array for each of the many pixels.
  for (let i = 0; i < ink.length; i++) {
    const value = ink[i] ? 0 : 255;
    pixels.data.fill(value, i * 4, i * 4 + 3);
    pixels.data[i * 4 + 3] = 255;
  }
  context.putImageData(pixels, 0, 0);
  return canvas.toDataURL('image/png');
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
