import { type Cutter, cutterSide, loadCutter } from './cutter';
import { holdPoint, liftOff, paintToy, type Pixels, tidyMask } from './paint';
import { askPainter, NotAToy } from './painter';
import type { ToyValues } from './toy';

/** A place on the photo, as parts of its width and height. */
export type Place = readonly [x: number, y: number];

/** A drawn toy's longest side: about three times the largest it shows, so it stays crisp. */
const keptSide = 520;
/** The same for a toy this device draws, where more pixels only take longer. */
const toySide = 340;
/** Room around the toy for its outline, in pixels. */
const room = 5;
/** The page our painter gets the toy on: it takes pictures under 512 pixels a side. */
const pageSide = 480;
/** How wide the child's coloring is to the cutter, in its pixels. */
export const brush = 16;

/** A toy before the child names it. */
export type DrawnToy = Omit<ToyValues, 'name'>;

/** A toy found in a photo. */
export interface FoundToy {
  /** A see-through veil over everything that isn't the toy, as a data address. */
  readonly veil: string;
  /** Draws it: our painter does, or this device when the painter can't. */
  readonly draw: () => Promise<DrawnToy>;
}

/** A photo to cut a toy out of. */
export interface Cutting {
  /** The photo's height for each unit of its width. */
  readonly shape: number;
  /** Finds the toy under everything colored so far, or null when there is none. */
  readonly find: (strokes: readonly (readonly Place[])[]) => Promise<FoundToy | null>;
}

function canvas(width: number, height: number) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  const context = element.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('This browser cannot draw');
  return { element, context };
}

async function loadPhoto(photo: string): Promise<HTMLImageElement> {
  const image = new window.Image();
  image.src = photo;
  await image.decode();
  return image;
}

/** Gets a photo ready to cut a toy out of. All of it happens in the browser. */
export async function startCutting(photo: string): Promise<Cutting> {
  const [image, cut] = await Promise.all([loadPhoto(photo), loadCutter()]);
  const side = cutterSide;
  const square = canvas(side, side);
  square.context.drawImage(image, 0, 0, side, side);
  const seen = square.context.getImageData(0, 0, side, side).data;

  return {
    shape: image.naturalHeight / image.naturalWidth,
    async find(strokes) {
      const colored = color(strokes, side);
      const mask = await look(cut, seen, colored);
      if (!mask) return null;
      const veil = canvas(side, side);
      const pixels = veil.context.createImageData(side, side);
      for (let i = 0; i < mask.length; i++) {
        pixels.data.set([20, 14, 58], i * 4);
        pixels.data[i * 4 + 3] = 205 * (1 - mask[i]!);
      }
      veil.context.putImageData(pixels, 0, 0);
      return { veil: veil.element.toDataURL(), draw: () => drawFrom(image, mask) };
    },
  };
}

/** Draws one stroke of the child's coloring across a `width` by `height` picture. */
export function drawStroke(
  context: CanvasRenderingContext2D,
  stroke: readonly Place[],
  width: number,
  height: number,
) {
  const [first] = stroke;
  if (!first) return;
  context.lineCap = context.lineJoin = 'round';
  context.beginPath();
  // Starts a hair to the side: a canvas draws nothing for a line with no length, which is a tap.
  context.moveTo(first[0] * width + 0.1, first[1] * height);
  for (const [x, y] of stroke) context.lineTo(x * width, y * height);
  context.stroke();
}

/** The child's strokes as the cutter reads them: 1 where colored, 0 elsewhere. */
function color(strokes: readonly (readonly Place[])[], side: number): Float32Array {
  const { context } = canvas(side, side);
  context.lineWidth = brush;
  for (const stroke of strokes) drawStroke(context, stroke, side, side);
  const { data } = context.getImageData(0, 0, side, side);
  return Float32Array.from({ length: side * side }, (_, i) => data[i * 4 + 3]! / 255);
}

/** The toy under the coloring, or null when there is next to nothing. */
async function look(cut: Cutter, seen: Uint8ClampedArray, colored: Float32Array) {
  const pixels = new Float32Array(colored.length * 4);
  for (let i = 0; i < colored.length; i++) {
    for (let c = 0; c < 3; c++) pixels[i * 4 + c] = seen[i * 4 + c]! / 255;
    pixels[i * 4 + 3] = colored[i]!;
  }
  const mask = tidyMask(await cut(pixels), colored, cutterSide);
  const size = mask.reduce((n, m) => (m > 0.5 ? n + 1 : n), 0);
  return size > colored.length * 0.002 ? mask : null;
}

/** The toy out of the photo, this many pixels on its longest side, and how much of each pixel is toy. */
function cutOut(image: HTMLImageElement, mask: Float32Array, longest: number) {
  const side = cutterSide;
  let [left, top, right, bottom] = [side, side, 0, 0];
  mask.forEach((m, i) => {
    if (m <= 0.4) return;
    const [x, y] = [i % side, Math.floor(i / side)];
    left = Math.min(left, x);
    right = Math.max(right, x + 1);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y + 1);
  });
  // The mask is a square squeezed from the photo, so each way has its own scale.
  const [across, down] = [image.naturalWidth / side, image.naturalHeight / side];
  const scale = longest / Math.max((right - left) * across, (bottom - top) * down);
  const [sx, sy] = [across * scale, down * scale];
  const width = Math.round((right - left) * sx) + room * 2;
  const height = Math.round((bottom - top) * sy) + room * 2;
  const draw = (source: CanvasImageSource) => {
    const { context } = canvas(width, height);
    context.imageSmoothingQuality = 'high';
    context.drawImage(source, room - left * sx, room - top * sy, side * sx, side * sy);
    return context.getImageData(0, 0, width, height);
  };
  const shape = canvas(side, side);
  const alpha = shape.context.createImageData(side, side);
  for (let i = 0; i < mask.length; i++) alpha.data[i * 4 + 3] = mask[i]! * 255;
  shape.context.putImageData(alpha, 0, 0);
  const { data } = draw(shape.element);
  return {
    photo: draw(image),
    inside: Float32Array.from({ length: width * height }, (_, i) => data[i * 4 + 3]! / 255),
  };
}

async function drawFrom(image: HTMLImageElement, mask: Float32Array): Promise<DrawnToy> {
  const drawn = await byPainter(image, mask).catch((error: unknown) => {
    if (error instanceof NotAToy) throw error;
    return null;
  });
  if (drawn) return drawn;
  const { photo, inside } = cutOut(image, mask, toySide);
  return trimmed(paintToy(photo, inside));
}

/** The toy as our painter draws it, or null when it can't. */
async function byPainter(image: HTMLImageElement, mask: Float32Array): Promise<DrawnToy | null> {
  // A margin all around, so the painter leaves the page showing there.
  const { photo, inside } = cutOut(image, mask, pageSide * 0.88);
  for (let i = 0; i < inside.length; i++) photo.data[i * 4 + 3] = inside[i]! * 255;
  const toy = canvas(photo.width, photo.height);
  toy.context.putImageData(photo, 0, 0);
  const page = canvas(pageSide, pageSide);
  page.context.fillStyle = '#fff';
  page.context.fillRect(0, 0, pageSide, pageSide);
  page.context.drawImage(
    toy.element,
    Math.round((pageSide - photo.width) / 2),
    Math.round((pageSide - photo.height) / 2),
  );
  const cut = await new Promise<Blob | null>((done) =>
    page.element.toBlob(done, 'image/jpeg', 0.9),
  );
  const drawing = cut && (await askPainter(cut));
  if (!drawing) return null;
  const picture = await createImageBitmap(drawing);
  const { context } = canvas(picture.width, picture.height);
  context.drawImage(picture, 0, 0);
  const lifted = liftOff(context.getImageData(0, 0, picture.width, picture.height));
  return lifted && trimmed(lifted);
}

/** A drawing without the empty room around it, small enough to keep. */
function trimmed({ data, width: w, height: h }: Pixels): DrawnToy {
  let [left, top, right, bottom] = [w, h, 0, 0];
  for (let i = 0; i < w * h; i++) {
    if (data[i * 4 + 3]! < 16) continue;
    const [x, y] = [i % w, Math.floor(i / w)];
    left = Math.min(left, x);
    right = Math.max(right, x + 1);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y + 1);
  }
  const whole = canvas(w, h);
  const pixels = whole.context.createImageData(w, h);
  pixels.data.set(data);
  whole.context.putImageData(pixels, 0, 0);
  const scale = Math.min(1, keptSide / Math.max(right - left, bottom - top));
  const [width, height] = [Math.round((right - left) * scale), Math.round((bottom - top) * scale)];
  const result = canvas(width, height);
  result.context.imageSmoothingQuality = 'high';
  result.context.drawImage(
    whole.element,
    left,
    top,
    right - left,
    bottom - top,
    0,
    0,
    width,
    height,
  );
  return {
    // Safari keeps it as PNG, which is larger but fits just as well.
    picture: result.element.toDataURL('image/webp', 0.92),
    width,
    height,
    hold: holdPoint(result.context.getImageData(0, 0, width, height)),
  };
}
