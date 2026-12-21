import { Asset } from 'expo-asset';

import { outlineInk } from './lineArt';
import { printDocument, type PrintedPage, type PrintOptions } from './printedBook';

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

/** Width the outlines are traced at: fine enough for paper, quick on a phone. */
const traceWidth = 480;

/** The picture's brightness, row after row, after a blur of `blur` pixels. */
function brightness(image: HTMLImageElement, width: number, height: number, blur: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.filter = `blur(${blur}px)`;
  context.drawImage(image, 0, 0, width, height);
  const rgba = context.getImageData(0, 0, width, height).data;
  const values = new Float32Array(width * height);
  for (let i = 0; i < values.length; i++) {
    values[i] = 0.299 * rgba[i * 4]! + 0.587 * rgba[i * 4 + 1]! + 0.114 * rgba[i * 4 + 2]!;
  }
  return values;
}

const outlines = new Map<number, Promise<string>>();

/** The picture as a coloring page (black outlines on white), as an image address. */
export function coloringPage(picture: number): Promise<string> {
  let made = outlines.get(picture);
  if (!made) {
    made = traceOutlines(picture);
    outlines.set(picture, made);
    made.catch(() => outlines.delete(picture));
  }
  return made;
}

async function traceOutlines(picture: number): Promise<string> {
  const image = await loadImage(pictureAddress(picture));
  const width = traceWidth;
  const height = Math.round((traceWidth * image.naturalHeight) / image.naturalWidth);
  const ink = outlineInk(
    brightness(image, width, height, 1),
    brightness(image, width, height, 3),
    width,
  );
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d')!;
  const pixels = context.createImageData(width, height);
  ink.forEach((dark, i) => {
    const value = dark ? 0 : 255;
    pixels.data.set([value, value, value, 255], i * 4);
  });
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

/** Resolves once every picture in the frame has loaded (or failed), so none print blank. */
function picturesLoaded(frame: Document): Promise<unknown> {
  return Promise.all(
    Array.from(frame.images).map((image) => image.decode().catch(() => undefined)),
  );
}

/**
 * Opens the printer's window for the book: pages laid out in a hidden frame,
 * pictures in color or as outlines to color in. Resolves once the window is open.
 */
export async function printBook(
  pages: readonly PrintedPage[],
  options: PrintOptions,
  title: string,
): Promise<void> {
  const ids = new Set<number>();
  for (const page of pages) {
    if ('picture' in page && page.picture !== undefined) ids.add(page.picture);
  }
  const addresses = new Map<number, string>();
  await Promise.all(
    Array.from(ids, async (id) => {
      addresses.set(
        id,
        options.pictures === 'coloring' ? await coloringPage(id) : pictureAddress(id),
      );
    }),
  );
  const html = printDocument(pages, options, (id) => addresses.get(id)!, {
    title,
    fontCss: fontCss(),
  });

  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  frame.srcdoc = html;
  document.body.appendChild(frame);
  await loaded;
  const printed = frame.contentWindow!;
  await Promise.all([picturesLoaded(printed.document), printed.document.fonts.ready]);
  printed.addEventListener('afterprint', () => frame.remove(), { once: true });
  printed.focus();
  printed.print();
}
