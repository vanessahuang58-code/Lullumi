/**
 * Turns the outline finder's answer (`outlineModel.ts`: how strongly each
 * pixel is an outline a person would draw) into a coloring page: smooth,
 * even pen strokes along the clear lines, the way a coloring book is drawn.
 *
 * The clear lines are found at twice the finder's size, joined across small
 * gaps, thinned to one pixel and split into strokes. Side twigs and short
 * marks are dropped, except closed shapes (a head, a moon) and short marks
 * the finder is sure of (eyes, a smile). Each stroke is smoothed, so it draws as one easy curve. A busy
 * painting keeps only its longest, clearest lines until the page is simple
 * enough to color (or, at the last try, as simple as it gets).
 */

/** A coloring page: strokes to draw with a round pen, in a picture `width` × `height`. */
export interface LineArt {
  readonly width: number;
  readonly height: number;
  /** The pen's width in pixels. */
  readonly pen: number;
  /** Each stroke's points, x then y, one after another. */
  readonly strokes: readonly Float32Array[];
}

/** Lines are found at this many times the finder's size, so strokes follow shapes closely. */
const zoom = 2;
/** The pen, in pixels of the zoomed picture (about 1/200 of the picture across). */
const pen = 7;
/**
 * Gaps up to this wide (pixels of the zoomed picture) are joined; odd, so the
 * brush centers on a pixel. Narrower than the pen: a wider brush joins
 * nearby lines that should stay apart.
 */
const gap = 5;
/** Side twigs up to this long (pixels) are dropped from lines. */
const twig = 8;
/** How far (pixels each way) each stroke is smoothed. */
const smoothing = 5;
/** The most of a page strokes may cover; a busier painting keeps only its clearest lines. */
const mostInk = 0.12;
/** Short marks are kept only this long or longer, and only when the finder is this sure of them. */
const shortest = { length: 12, sureness: 0.95 } as const;
/**
 * A closed shape (a head, a moon, a ball) is kept from this long (pixels
 * around): it outlines a thing, where an open swirl is brushwork.
 */
const smallestShape = 100;

/**
 * Each try at a busy painting asks for clearer and longer lines. A line is
 * seeded where the finder is at least `seed` sure, runs on while it is at
 * least `follow` sure, and is kept when it is `length` pixels long.
 */
const tries = Array.from({ length: 4 }, (_, step) => ({
  follow: 0.5 + 0.035 * step,
  seed: 0.92 + 0.012 * step,
  length: 120 + 140 * step,
}));

/**
 * The coloring page for the finder's answer (`strength`, 0–1 for each pixel,
 * row after row, `width` across).
 */
export function lineArt(strength: Float32Array, width: number): LineArt {
  const height = strength.length / width;
  const sure = enlarge(spread(strength), width, height);
  const size = { width: width * zoom, height: height * zoom };
  clearBorder(sure, size);
  let lines!: Uint8Array;
  for (const { follow, seed, length } of tries) {
    lines = thin(close(hysteresis(sure, follow, seed, size), size), size);
    dropCorners(lines, size);
    dropTwigs(lines, size);
    keepClearLines(lines, sure, length, size);
    if (inkCovered(lines) <= mostInk) break;
  }
  return { ...size, pen, strokes: traceStrokes(lines, size).map(smooth) };
}

/** Outlines this close (pixels) to the picture's edge are the edge itself, not drawn. */
const border = 8;

function clearBorder(sure: Float32Array, { width, height }: Size) {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x < border || y < border || x >= width - border || y >= height - border) {
        sure[y * width + x] = 0;
      }
    }
  }
}

/** The least spread the finder's answer is stretched over (real outlines span far more). */
const smallestRange = 0.15;

/** Spreads the finder's answer over 0–1: its middle value to 0, its clearest lines to 1. */
function spread(strength: Float32Array): Float32Array {
  const sorted = Float32Array.from(strength).sort();
  const low = sorted[Math.floor(sorted.length * 0.5)]!;
  const high = sorted[Math.floor(sorted.length * 0.997)]!;
  // A plain picture's tiny differences stay tiny rather than being stretched into lines.
  const range = Math.max(high - low, smallestRange);
  return strength.map((value) => Math.min(1, Math.max(0, (value - low) / range)));
}

/** The picture `zoom` times larger, each new pixel blended from its four nearest. */
function enlarge(values: Float32Array, width: number, height: number): Float32Array {
  const bigWidth = width * zoom;
  const out = new Float32Array(bigWidth * height * zoom);
  for (let y = 0; y < height * zoom; y++) {
    const fy = Math.min(height - 1, Math.max(0, (y + 0.5) / zoom - 0.5));
    const y0 = Math.floor(fy);
    const y1 = Math.min(height - 1, y0 + 1);
    const ty = fy - y0;
    for (let x = 0; x < bigWidth; x++) {
      const fx = Math.min(width - 1, Math.max(0, (x + 0.5) / zoom - 0.5));
      const x0 = Math.floor(fx);
      const x1 = Math.min(width - 1, x0 + 1);
      const tx = fx - x0;
      const top = values[y0 * width + x0]! * (1 - tx) + values[y0 * width + x1]! * tx;
      const bottom = values[y1 * width + x0]! * (1 - tx) + values[y1 * width + x1]! * tx;
      out[y * bigWidth + x] = top * (1 - ty) + bottom * ty;
    }
  }
  return out;
}

interface Size {
  readonly width: number;
  readonly height: number;
}

/** Calls `visit` with each of the up to 8 pixels touching pixel `at`. */
function forNeighbors(at: number, { width, height }: Size, visit: (next: number) => void) {
  const x = at % width;
  const y = (at - x) / width;
  for (let dy = -1; dy <= 1; dy++) {
    const ny = y + dy;
    if (ny < 0 || ny >= height) continue;
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx;
      if ((dx || dy) && nx >= 0 && nx < width) visit(ny * width + nx);
    }
  }
}

/** Lines: pixels at least `follow` sure that touch, through such pixels, one at least `seed` sure. */
function hysteresis(sure: Float32Array, follow: number, seed: number, size: Size): Uint8Array {
  const line = new Uint8Array(sure.length);
  const todo: number[] = [];
  sure.forEach((value, at) => {
    if (value >= seed) {
      line[at] = 1;
      todo.push(at);
    }
  });
  while (todo.length) {
    forNeighbors(todo.pop()!, size, (next) => {
      if (!line[next] && sure[next]! >= follow) {
        line[next] = 1;
        todo.push(next);
      }
    });
  }
  return line;
}

/** The spots of a round brush `gap` wide: closing with it joins gaps up to that wide. */
const reach = (gap - 1) / 2;
const offsets = Array.from({ length: gap }, (_, i) => i - reach);
const brush = offsets.flatMap((dy) =>
  offsets.filter((dx) => dx * dx + dy * dy <= reach * reach).map((dx) => [dx, dy] as const),
);

/** Joins lines broken by small gaps: bolder by the brush, then thinner by it again. */
function close(line: Uint8Array, size: Size): Uint8Array {
  return paint(paint(line, size, 1), size, 0);
}

/** Paints `value` with the brush around every pixel that has it: bolder lines for 1, thinner for 0. */
function paint(line: Uint8Array, { width, height }: Size, value: 0 | 1): Uint8Array {
  const out = line.slice();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (line[y * width + x] !== value) continue;
      for (const [dx, dy] of brush) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < width && ny < height) out[ny * width + nx] = value;
      }
    }
  }
  return out;
}

/**
 * Thins lines to one pixel down their middle (Zhang and Suen's way): edge
 * pixels are peeled off, from alternate sides, while that leaves each line
 * whole.
 */
function thin(line: Uint8Array, { width, height }: Size): Uint8Array {
  const out = line.slice();
  const peel: number[] = [];
  for (let changed = true; changed;) {
    changed = false;
    for (const pass of [0, 1]) {
      peel.length = 0;
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const at = y * width + x;
          if (!out[at]) continue;
          // Neighbors clockwise from the top: P2 … P9.
          const p2 = out[at - width]!;
          const p3 = out[at - width + 1]!;
          const p4 = out[at + 1]!;
          const p5 = out[at + width + 1]!;
          const p6 = out[at + width]!;
          const p7 = out[at + width - 1]!;
          const p8 = out[at - 1]!;
          const p9 = out[at - width - 1]!;
          const filled = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (filled < 2 || filled > 6) continue;
          const turns =
            (+!p2 & p3) +
            (+!p3 & p4) +
            (+!p4 & p5) +
            (+!p5 & p6) +
            (+!p6 & p7) +
            (+!p7 & p8) +
            (+!p8 & p9) +
            (+!p9 & p2);
          if (turns !== 1) continue;
          const keep = pass === 0 ? p2 * p4 * p6 || p4 * p6 * p8 : p2 * p4 * p8 || p2 * p6 * p8;
          if (!keep) peel.push(at);
        }
      }
      for (const at of peel) out[at] = 0;
      if (peel.length) changed = true;
    }
  }
  return out;
}

/**
 * Drops the extra pixel at each corner of a stair-stepped line (a pixel whose
 * two neighbors also touch each other), so every pixel of a line has two
 * neighbors and only real ends and forks stop a stroke.
 */
function dropCorners(line: Uint8Array, { width, height }: Size) {
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const at = y * width + x;
      if (!line[at]) continue;
      const up = line[at - width];
      const down = line[at + width];
      const left = line[at - 1];
      const right = line[at + 1];
      const corner = (up && right) || (right && down) || (down && left) || (left && up);
      if (!corner) continue;
      // Only where its neighbors are one unbroken run, so they still touch without it.
      const ring = [
        up!,
        line[at - width + 1]!,
        right!,
        line[at + width + 1]!,
        down!,
        line[at + width - 1]!,
        left!,
        line[at - width - 1]!,
      ];
      let runs = 0;
      for (let i = 0; i < 8; i++) if (!ring[i] && ring[(i + 1) % 8]) runs++;
      if (runs === 1) line[at] = 0;
    }
  }
}

/** How many line pixels touch pixel `at`. */
function touching(line: Uint8Array, at: number, size: Size): number {
  let count = 0;
  forNeighbors(at, size, (next) => (count += line[next]!));
  return count;
}

/** Drops side twigs: a branch from a loose end to a fork no longer than `twig`. */
function dropTwigs(line: Uint8Array, size: Size) {
  // Twice: dropping a twig can turn its fork into the loose end of a new, shorter twig.
  for (let pass = 0; pass < 2; pass++) {
    for (let start = 0; start < line.length; start++) {
      if (!line[start] || touching(line, start, size) !== 1) continue;
      const path = [start];
      let reachedFork = false;
      while (path.length <= twig) {
        const next: number[] = [];
        forNeighbors(path[path.length - 1]!, size, (n) => {
          if (line[n] && !path.includes(n)) next.push(n);
        });
        if (next.length !== 1) {
          reachedFork = next.length >= 2;
          break;
        }
        path.push(next[0]!);
      }
      if (reachedFork) for (const at of path.slice(0, -1)) line[at] = 0;
    }
  }
}

/** Keeps lines at least `length` long, closed shapes, and short lines the finder is sure of. */
function keepClearLines(line: Uint8Array, sure: Float32Array, length: number, size: Size) {
  const seen = new Uint8Array(line.length);
  for (let start = 0; start < line.length; start++) {
    if (!line[start] || seen[start]) continue;
    const pixels = [start];
    seen[start] = 1;
    let total = 0;
    let looseEnds = 0;
    for (let i = 0; i < pixels.length; i++) {
      total += sure[pixels[i]!]!;
      if (touching(line, pixels[i]!, size) === 1) looseEnds++;
      forNeighbors(pixels[i]!, size, (next) => {
        if (line[next] && !seen[next]) {
          seen[next] = 1;
          pixels.push(next);
        }
      });
    }
    const clear =
      pixels.length >= length ||
      (pixels.length >= smallestShape && looseEnds === 0) ||
      (pixels.length >= shortest.length && total / pixels.length >= shortest.sureness);
    if (!clear) for (const at of pixels) line[at] = 0;
  }
}

/**
 * Splits thinned lines into strokes: from each loose end or fork along the
 * line to the next, and once round each closed loop.
 */
function traceStrokes(line: Uint8Array, size: Size): Float32Array[] {
  const isStop = (at: number) => touching(line, at, size) !== 2;
  const walked = new Uint8Array(line.length);
  const strokes: number[][] = [];
  const walk = (from: number, first: number) => {
    const path = [from, first];
    let previous = from;
    let at = first;
    while (!isStop(at) && !walked[at]) {
      walked[at] = 1;
      let next = -1;
      forNeighbors(at, size, (n) => {
        if (next < 0 && line[n] && n !== previous && (n === from || !walked[n])) {
          next = n;
        }
      });
      if (next < 0) break;
      path.push(next);
      previous = at;
      at = next;
    }
    strokes.push(path);
  };
  for (let at = 0; at < line.length; at++) {
    if (!line[at] || !isStop(at)) continue;
    forNeighbors(at, size, (next) => {
      if (line[next] && !walked[next] && (!isStop(next) || at < next)) walk(at, next);
    });
  }
  // What's left are closed loops: start anywhere on each.
  for (let at = 0; at < line.length; at++) {
    if (!line[at] || walked[at]) continue;
    walked[at] = 1;
    let first = -1;
    forNeighbors(at, size, (n) => {
      if (first < 0 && line[n] && !walked[n]) first = n;
    });
    if (first >= 0) walk(at, first);
  }
  return strokes.map((path) => {
    const points = new Float32Array(path.length * 2);
    path.forEach((at, i) => {
      points[2 * i] = (at % size.width) + 0.5;
      points[2 * i + 1] = Math.floor(at / size.width) + 0.5;
    });
    return points;
  });
}

/** A stroke as one easy curve: each point averaged with its neighbors along the stroke, three times. */
function smooth(points: Float32Array): Float32Array {
  const count = points.length / 2;
  if (count < 3) return points;
  let current = points;
  for (let pass = 0; pass < 3; pass++) {
    const next = new Float32Array(points.length);
    for (let i = 0; i < count; i++) {
      for (const axis of [0, 1]) {
        let sum = 0;
        for (let k = -smoothing; k <= smoothing; k++) {
          sum += current[2 * Math.min(count - 1, Math.max(0, i + k)) + axis]!;
        }
        next[2 * i + axis] = sum / (2 * smoothing + 1);
      }
    }
    // The ends stay put, so strokes still meet.
    next.set(current.subarray(0, 2), 0);
    next.set(current.subarray(points.length - 2), points.length - 2);
    current = next;
  }
  return current;
}

/**
 * About how much of the page the strokes cover: each pixel of line counted a
 * pen wide. Where strokes cross or run close, ink is counted twice, so a page
 * reads a little busier than it is.
 */
function inkCovered(line: Uint8Array): number {
  return (line.reduce((sum, v) => sum + v, 0) * pen) / line.length;
}
