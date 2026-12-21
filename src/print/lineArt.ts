/**
 * Turns a painting into a coloring page: simple dark outlines on white that
 * follow the true shapes of the characters and things. Each pixel's brightness
 * is compared with its surroundings (a soft blur against a wider one): a pixel
 * clearly darker than its neighborhood is part of a line, looked for at two
 * sizes: thin ink lines and the broad edges of shapes. Lines are then
 * thickened a little, which also joins small gaps, and short marks are
 * dropped, so brush texture and shading don't print. Tuned for pictures traced
 * 640 pixels across.
 */

/** Outlines this close to the edge are cut off by the edge, not drawn. */
const edge = 6;
/** Ink blobs smaller than this many pixels are paint texture, not outlines. */
const smallestLine = 200;

/**
 * The two sizes lines are looked for at: thin painted ink lines, and the
 * broad edges of shapes (a cloud against the sky). For each, the blur that
 * keeps the line, the wider blur that stands for its surroundings (pixels each
 * way), and how much darker than its surroundings a pixel must be (0–255).
 */
const lineSizes = [
  { soft: 1, wide: 3, darker: 12 },
  { soft: 2, wide: 6, darker: 14 },
] as const;

/** The most of a page outlines may cover; a busier painting keeps only its clearest lines. */
const mostInk = 0.16;
/** How much clearer a line must be on each try at a busy painting, and when to stop trying. */
const clearerStep = 0.15;
const clearestTried = 3;

/**
 * Which pixels of a picture print as ink, from its brightness (0–255), row
 * after row, `width` across. A busy painting (swirls, many houses) asks for
 * clearer and clearer lines until the page is simple enough to color.
 */
export function lineArt(brightness: ArrayLike<number>, width: number): Uint8Array {
  const height = brightness.length / width;
  // How much darker than its surroundings each pixel is, at each line size.
  const darkness = lineSizes.map((size) => {
    const soft = blur(brightness, width, size.soft);
    const wide = blur(brightness, width, size.wide);
    return { darker: size.darker, by: wide.map((around, i) => around - soft[i]!) };
  });
  let clearer = 1;
  let ink = outlines(darkness, clearer, width, height);
  while (coverage(ink) > mostInk && clearer < clearestTried) {
    clearer += clearerStep;
    ink = outlines(darkness, clearer, width, height);
  }
  return ink;
}

/** The outlines where pixels are at least `clearer` times as much darker as each size needs. */
function outlines(
  darkness: readonly { readonly darker: number; readonly by: Float32Array }[],
  clearer: number,
  width: number,
  height: number,
): Uint8Array {
  const ink = new Uint8Array(width * height);
  for (const { darker, by } of darkness) {
    for (let i = 0; i < ink.length; i++) {
      if (by[i]! > darker * clearer) ink[i] = 1;
    }
  }
  const bold = thicken(ink, width);
  for (let i = 0; i < bold.length; i++) {
    const x = i % width;
    const y = (i - x) / width;
    if (x < edge || y < edge || x >= width - edge || y >= height - edge) bold[i] = 0;
  }
  dropSpecks(bold, width, height);
  return bold;
}

/** The share of pixels that are ink. */
function coverage(ink: Uint8Array): number {
  let dark = 0;
  for (const pixel of ink) dark += pixel;
  return dark / ink.length;
}

/**
 * A soft blur: the average of a square `radius` pixels each way, taken twice,
 * which comes close to a painter's smudge. Edges repeat their last pixel.
 */
function blur(values: ArrayLike<number>, width: number, radius: number): Float32Array {
  let out: Float32Array = Float32Array.from(values);
  for (let pass = 0; pass < 2; pass++) {
    out = boxBlur(boxBlur(out, width, radius, 'rows'), width, radius, 'columns');
  }
  return out;
}

/** Averages each pixel with `radius` neighbors along its row, or along its column. */
function boxBlur(
  values: Float32Array,
  width: number,
  radius: number,
  along: 'rows' | 'columns',
): Float32Array {
  const height = values.length / width;
  // A row runs across (pixel after pixel); a column runs down (a row's width apart).
  const [lines, length, lineStep, step] =
    along === 'rows' ? [height, width, width, 1] : [width, height, 1, width];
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

/** Each line one pixel bolder on every side, which joins lines broken by a pixel. */
function thicken(ink: Uint8Array, width: number): Uint8Array {
  const bold = new Uint8Array(ink.length);
  for (let i = 0; i < ink.length; i++) {
    if (!ink[i]) continue;
    const x = i % width;
    bold[i] = 1;
    if (x > 0) bold[i - 1] = 1;
    if (x < width - 1) bold[i + 1] = 1;
    if (i >= width) bold[i - width] = 1;
    if (i + width < ink.length) bold[i + width] = 1;
  }
  return bold;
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
