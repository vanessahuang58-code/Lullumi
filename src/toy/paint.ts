/** A picture's pixels: red, green, blue and alpha, from 0 to 255, as a canvas holds them. */
export interface Pixels {
  readonly data: Uint8ClampedArray;
  readonly width: number;
  readonly height: number;
}

/** The ink around the painted kids: a warm plum, never black. */
const ink = [52, 28, 48] as const;

const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Keeps the toy and drops what the cutter caught beside it: only pieces the
 * child colored over stay, and pinholes are filled. `sure` is the cutter's
 * answer and `colored` what the child colored, both `side` wide and square.
 */
export function tidyMask(sure: Float32Array, colored: Float32Array, side: number): Float32Array {
  const kept = new Float32Array(sure.length);
  const seen = new Uint8Array(sure.length);
  /** Every pixel joined to `start` that `belongs`. */
  const piece = (start: number, belongs: (i: number) => boolean) => {
    const found = [start];
    seen[start] = 1;
    for (let next = 0; next < found.length; next++) {
      const i = found[next]!;
      const x = i % side;
      for (const j of [i - side, i + side, x > 0 ? i - 1 : -1, x < side - 1 ? i + 1 : -1]) {
        if (j < 0 || j >= sure.length || seen[j] || !belongs(j)) continue;
        seen[j] = 1;
        found.push(j);
      }
    }
    return found;
  };
  // A little below a coin toss, so the toy's soft edge comes along.
  const isToy = (i: number) => sure[i]! > 0.3;
  let toy = 0;
  for (let i = 0; i < sure.length; i++) {
    if (seen[i] || !isToy(i) || !(colored[i]! > 0.5)) continue;
    const found = piece(i, isToy);
    toy += found.length;
    for (const j of found) kept[j] = sure[j]!;
  }
  seen.fill(0);
  for (let i = 0; i < sure.length; i++) {
    if (seen[i] || kept[i]! > 0.5) continue;
    const found = piece(i, (j) => kept[j]! <= 0.5);
    if (found.length < toy * 0.006) for (const j of found) kept[j] = 1;
  }
  return kept;
}

/**
 * Repaints a cut-out toy like the kids in the builder: colors settle into soft
 * brush strokes, light falls from the upper left, and a plum ink line runs
 * around it. `photo` is the toy with a little room around it, and `mask` how
 * much of each pixel is toy, from 0 to 1.
 */
export function paintToy(photo: Pixels, mask: Float32Array): Pixels {
  const { width: w, height: h } = photo;
  // Rounded first, so the outline runs in one easy line instead of every tuft.
  const round = Math.max(1, Math.round(Math.max(w, h) / 90));
  const inside = Float32Array.from(blurred(blurred(mask, w, h, round), w, h, round), (m) =>
    smooth(0.42, 0.62, m),
  );
  const real = withoutBackground(photo, inside);
  let color = settled(settled(real, w, h), w, h);
  color = settled(brushed(color, w, h, 2), w, h);
  // A little of the real thing back, so eyes stay bright and fur isn't plastic.
  for (let i = 0; i < color.length; i++) color[i] = color[i]! * 0.8 + real[i]! * 0.2;
  const drawn = settled(color, w, h);
  const edge = distanceIn(inside, w, h);
  const light = Float32Array.from({ length: w * h }, (_, i) => brightness(color, i));
  const line = Math.max(1.6, Math.max(w, h) / 150);
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (inside[i] === 0) continue;
      // Ink where light and dark meet inside the toy: eyes, seams, a mouth.
      let change = 0;
      for (let c = 0; c < 3; c++) {
        const at = (sx: number, sy: number) => drawn[(clamp(sy, h) * w + clamp(sx, w)) * 3 + c]!;
        change += (at(x + 1, y) - at(x - 1, y)) ** 2 + (at(x, y + 1) - at(x, y - 1)) ** 2;
      }
      const seam = 0.62 * smooth(30, 105, Math.sqrt(change));
      const outline = 1 - smooth(line * 0.7, line * 1.7, edge[i]!);
      // The outline fades into a soft shade, deeper away from the light.
      const rim = 1 - smooth(0, line * 7, edge[i]!);
      const away = smooth(0.25, 1.1, (x / w + y / h) / 1.6);
      const shade = 1.06 - 0.2 * rim * (0.4 + away) - 0.1 * away;
      const inked = Math.max(outline * 0.92, seam);
      const gray = light[i]!;
      for (let c = 0; c < 3; c++) {
        // Paint is a touch brighter and cleaner than a photo indoors.
        const rich = gray + (color[i * 3 + c]! - gray) * 1.22;
        const lifted = (rich - 128) * 1.06 + 134;
        data[i * 4 + c] = lifted * shade * (1 - inked) + ink[c]! * inked;
      }
      data[i * 4 + 3] = inside[i]! * 255;
    }
  return { data, width: w, height: h };
}

const clamp = (n: number, end: number) => Math.min(end - 1, Math.max(0, n));

const brightness = (color: Float32Array, i: number) =>
  color[i * 3]! * 0.3 + color[i * 3 + 1]! * 0.59 + color[i * 3 + 2]! * 0.11;

/** The toy's colors, spread over its edge so none of the room behind it shows there. */
function withoutBackground({ data, width: w, height: h }: Pixels, inside: Float32Array) {
  const color = new Float32Array(w * h * 3);
  let known = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    // Two pixels in from the edge, where a photo no longer blends the two.
    const x = i % w;
    const safe = [i, i - 2, i + 2, i - 2 * w, i + 2 * w].every((j) => inside[j]! > 0.98);
    if (!safe || x < 2 || x > w - 3) continue;
    known[i] = 1;
    for (let c = 0; c < 3; c++) color[i * 3 + c] = data[i * 4 + c]!;
  }
  for (let step = 0; step < 10; step++) {
    const next = known.slice();
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (known[i]) continue;
        let n = 0;
        const sum = [0, 0, 0];
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const [nx, ny] = [x + dx, y + dy];
            const j = ny * w + nx;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h || !known[j]) continue;
            n++;
            for (let c = 0; c < 3; c++) sum[c]! += color[j * 3 + c]!;
          }
        if (n === 0) continue;
        next[i] = 1;
        for (let c = 0; c < 3; c++) color[i * 3 + c] = sum[c]! / n;
      }
    known = next;
  }
  // A part too thin to have a middle keeps the photo's own color.
  for (let i = 0; i < w * h; i++)
    if (!known[i]) for (let c = 0; c < 3; c++) color[i * 3 + c] = data[i * 4 + c]!;
  return color;
}

/** A box blur, across then down. */
function blurred(values: Float32Array, w: number, h: number, reach: number): Float32Array {
  const pass = (from: Float32Array, step: number, length: number, at: (i: number) => number) => {
    const to = new Float32Array(from.length);
    for (let i = 0; i < from.length; i++) {
      const place = at(i);
      let sum = 0;
      for (let d = -reach; d <= reach; d++)
        // Past the picture there is no toy.
        if (place + d >= 0 && place + d < length) sum += from[i + d * step]!;
      to[i] = sum / (reach * 2 + 1);
    }
    return to;
  };
  return pass(
    pass(values, 1, w, (i) => i % w),
    w,
    h,
    (i) => Math.floor(i / w),
  );
}

/** Pixels this far along each way are averaged by `settled`, when alike. */
const nearby = [-6, -4, -2, 0, 2, 4, 6] as const;

/**
 * Averages each pixel with the ones around it of about the same color, so fur
 * and weave settle into plain color while a red shirt stays apart from a brown
 * arm.
 */
function settled(color: Float32Array, w: number, h: number): Float32Array {
  const out = new Float32Array(color.length);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      let [r, g, b, total] = [0, 0, 0, 0];
      for (const dy of nearby)
        for (const dx of nearby) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const j = (ny * w + nx) * 3;
          const apart =
            (color[j]! - color[i]!) ** 2 +
            (color[j + 1]! - color[i + 1]!) ** 2 +
            (color[j + 2]! - color[i + 2]!) ** 2;
          const alike = 1 / (1 + (apart / 1700) ** 2) / (1 + (dx * dx + dy * dy) / 30);
          r += color[j]! * alike;
          g += color[j + 1]! * alike;
          b += color[j + 2]! * alike;
          total += alike;
        }
      out[i] = r / total;
      out[i + 1] = g / total;
      out[i + 2] = b / total;
    }
  return out;
}

/**
 * Each pixel takes the average of the calmest of the four squares around it (a
 * Kuwahara filter): fuzz and grain melt into flat strokes while edges stay.
 */
function brushed(color: Float32Array, w: number, h: number, reach: number): Float32Array {
  const out = new Float32Array(color.length);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let calmest = Infinity;
      const i = (y * w + x) * 3;
      for (const [left, top] of [
        [x - reach, y - reach],
        [x, y - reach],
        [x - reach, y],
        [x, y],
      ] as const) {
        let [r, g, b, sum, squares, n] = [0, 0, 0, 0, 0, 0];
        for (let sy = top; sy <= top + reach; sy++)
          for (let sx = left; sx <= left + reach; sx++) {
            const j = clamp(sy, h) * w + clamp(sx, w);
            const lit = brightness(color, j);
            r += color[j * 3]!;
            g += color[j * 3 + 1]!;
            b += color[j * 3 + 2]!;
            sum += lit;
            squares += lit * lit;
            n++;
          }
        const spread = squares / n - (sum / n) ** 2;
        if (spread >= calmest) continue;
        calmest = spread;
        out[i] = r / n;
        out[i + 1] = g / n;
        out[i + 2] = b / n;
      }
    }
  return out;
}

/** About how many pixels each one is from the toy's edge; 0 outside it. */
function distanceIn(inside: Float32Array, w: number, h: number): Float32Array {
  const far = Float32Array.from(inside, (m, i) => {
    const x = i % w;
    const border = x === 0 || x === w - 1 || i < w || i >= w * (h - 1);
    return m < 0.5 ? 0 : border ? 1 : 1e6;
  });
  const near = (i: number, j: number, step: number) => {
    if (far[j]! + step < far[i]!) far[i] = far[j]! + step;
  };
  for (let y = 1; y < h; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      near(i, i - 1, 1);
      near(i, i - w, 1);
      near(i, i - w - 1, Math.SQRT2);
      near(i, i - w + 1, Math.SQRT2);
    }
  for (let y = h - 2; y >= 0; y--)
    for (let x = w - 2; x > 0; x--) {
      const i = y * w + x;
      near(i, i + 1, 1);
      near(i, i + w, 1);
      near(i, i + w + 1, Math.SQRT2);
      near(i, i + w - 1, Math.SQRT2);
    }
  return far;
}

/**
 * Where a hand holds the toy, as parts of its width and height: a bear by its
 * arm, on its left between the head and the waist, and something wide, such as
 * a car, by the top.
 */
export function holdPoint(toy: Pixels): readonly [number, number] {
  const { data, width: w, height: h } = toy;
  const solid = (x: number, y: number) => data[(y * w + x) * 4 + 3]! > 128;
  if (w > h * 1.3) {
    const x = Math.round(w / 2);
    for (let y = 0; y < h; y++) if (solid(x, y)) return [0.5, y / h];
    return [0.5, 0];
  }
  let best: readonly [number, number] = [0, 0.3];
  let leftmost = w;
  for (let y = Math.round(h * 0.2); y < h * 0.55; y++)
    for (let x = 0; x < leftmost; x++)
      if (solid(x, y)) {
        leftmost = x;
        best = [x / w, y / h];
      }
  return best;
}
