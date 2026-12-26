import { type Cutter, cutterSide, loadCutter } from './cutter';
import { holdPoint, paintToy, tidyMask } from './paint';
import type { ToyValues } from './toy';

/** A place on the photo, as parts of its width and height. */
export type Place = readonly [x: number, y: number];

/** The painted toy's longest side: twice the largest it shows, so it stays crisp. */
const toySide = 340;
/** Room around the toy for its outline, in pixels. */
const room = 5;
/** How wide the child's coloring is to the cutter, in its pixels. */
export const brush = 16;

/** A photo being cut: what the child has colored so far, and what is toy. */
export interface Cutting {
  /** The photo's height for each unit of its width. */
  readonly shape: number;
  /** Finds the toy under everything colored so far. Resolves to a see-through veil over the rest, or null when it found none. */
  readonly find: (strokes: readonly (readonly Place[])[]) => Promise<string | null>;
  /** Paints the toy found last. */
  readonly paint: () => Promise<ToyValues>;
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
  let mask: Float32Array | null = null;

  return {
    shape: image.naturalHeight / image.naturalWidth,
    async find(strokes) {
      const colored = color(strokes, side);
      mask = await look(cut, seen, colored);
      if (!mask) return null;
      const veil = canvas(side, side);
      const pixels = veil.context.createImageData(side, side);
      for (let i = 0; i < mask.length; i++) {
        pixels.data.set([20, 14, 58], i * 4);
        pixels.data[i * 4 + 3] = 205 * (1 - mask[i]!);
      }
      veil.context.putImageData(pixels, 0, 0);
      return veil.element.toDataURL();
    },
    async paint() {
      if (!mask) throw new Error('No toy is found yet');
      return paintFrom(image, mask);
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

function paintFrom(image: HTMLImageElement, mask: Float32Array): ToyValues {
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
  const scale = toySide / Math.max((right - left) * across, (bottom - top) * down);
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
  const cutOut = draw(shape.element).data;
  const painted = paintToy(
    draw(image),
    Float32Array.from({ length: width * height }, (_, i) => cutOut[i * 4 + 3]! / 255),
  );
  const result = canvas(width, height);
  const pixels = result.context.createImageData(width, height);
  pixels.data.set(painted.data);
  result.context.putImageData(pixels, 0, 0);
  return {
    // Safari keeps it as PNG, which is larger but fits just as well.
    picture: result.element.toDataURL('image/webp', 0.92),
    width,
    height,
    hold: holdPoint(painted),
  };
}
