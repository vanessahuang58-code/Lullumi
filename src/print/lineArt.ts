/**
 * Turns a painting into a coloring page: dark outlines on white. Each pixel's
 * brightness is compared with its surroundings (a soft blur against a wider
 * one): a pixel clearly darker than its neighborhood is an outline. Little
 * specks of ink are dropped, so paint texture doesn't print as noise.
 * Tuned for pictures traced about 960 pixels across.
 */

/** How much darker than its surroundings a pixel must be to print as a line (0–255). */
const lineDarkness = 8;
/** Ink blobs smaller than this many pixels are paint texture, not outlines. */
const smallestLine = 160;
/** Outlines this close to the edge are cut off by the edge, not drawn. */
const edge = 6;
/** Blur sizes, in pixels each way: the soft one keeps lines, the wide one is their surroundings. */
const softBlur = 2;
const wideBlur = 6;

/**
 * Which pixels of a picture print as ink, from its brightness (0–255), row
 * after row, `width` across.
 */
export function lineArt(brightness: ArrayLike<number>, width: number): Uint8Array {
  return outlineInk(blur(brightness, width, softBlur), blur(brightness, width, wideBlur), width);
}

/**
 * A soft blur: the average of a square `radius` pixels each way, taken twice,
 * which comes close to a painter's smudge. Edges repeat their last pixel.
 */
function blur(values: ArrayLike<number>, width: number, radius: number): Float32Array {
  let out: Float32Array = Float32Array.from(values);
  for (let pass = 0; pass < 2; pass++) {
    out = boxBlur(boxBlur(out, width, radius, 1), width, radius, width);
  }
  return out;
}

/** Averages each pixel with `radius` neighbors along a row (`step` 1) or a column (`step` width). */
function boxBlur(values: Float32Array, width: number, radius: number, step: number): Float32Array {
  const height = values.length / width;
  const lines = step === 1 ? height : width;
  const length = step === 1 ? width : height;
  const lineStep = step === 1 ? width : 1;
  const out = new Float32Array(values.length);
  const span = 2 * radius + 1;
  for (let line = 0; line < lines; line++) {
    const start = line * lineStep;
    const at = (i: number) => values[start + Math.min(length - 1, Math.max(0, i)) * step]!;
    let sum = 0;
    for (let i = -radius; i <= radius; i++) sum += at(i);
    for (let i = 0; i < length; i++) {
      out[start + i * step] = sum / span;
      sum += at(i + radius + 1) - at(i - radius);
    }
  }
  return out;
}

/**
 * Which pixels print as ink, from the picture's brightness blurred a little
 * (`soft`) and blurred more (`wide`), each row after row, `width` across.
 */
export function outlineInk(
  soft: ArrayLike<number>,
  wide: ArrayLike<number>,
  width: number,
): Uint8Array {
  const height = soft.length / width;
  const ink = new Uint8Array(soft.length);
  for (let i = 0; i < ink.length; i++) {
    const x = i % width;
    const y = (i - x) / width;
    const inside = x >= edge && y >= edge && x < width - edge && y < height - edge;
    ink[i] = inside && wide[i]! - soft[i]! > lineDarkness ? 1 : 0;
  }
  dropSpecks(ink, width, height);
  return ink;
}

/** Clears every blob of touching ink pixels smaller than `smallestLine`. */
function dropSpecks(ink: Uint8Array, width: number, height: number) {
  const seen = new Uint8Array(ink.length);
  const blob: number[] = [];
  for (let start = 0; start < ink.length; start++) {
    if (!ink[start] || seen[start]) continue;
    blob.length = 0;
    const todo = [start];
    seen[start] = 1;
    while (todo.length) {
      const at = todo.pop()!;
      blob.push(at);
      const x = at % width;
      const y = (at - x) / width;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const next = ny * width + nx;
          if (ink[next] && !seen[next]) {
            seen[next] = 1;
            todo.push(next);
          }
        }
      }
    }
    if (blob.length < smallestLine) for (const at of blob) ink[at] = 0;
  }
}
