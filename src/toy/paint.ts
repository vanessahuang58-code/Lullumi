/** A picture's pixels: red, green, blue and alpha, from 0 to 255, as a canvas holds them. */
export interface Pixels {
  readonly data: Uint8ClampedArray;
  readonly width: number;
  readonly height: number;
}

/** The ink around the painted kids: a warm, dark brown, never black. */
const ink = [44, 22, 26] as const;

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
    if (found.length < toy * 0.03) for (const j of found) kept[j] = 1;
  }
  return kept;
}

/**
 * Redraws a cut-out toy as a cartoon like the kids in the builder: fur and
 * grain melt into flat colors with a few soft steps of light, and ink runs
 * around the toy and wherever its colors or its darkest parts begin. `photo` is
 * the toy with a little room around it, and `mask` how much of each pixel is
 * toy, from 0 to 1.
 */
export function paintToy(photo: Pixels, mask: Float32Array): Pixels {
  const { width: w, height: h } = photo;
  const size = Math.max(w, h);
  // Rounded first, so the outline runs in one easy line instead of every tuft.
  const round = Math.max(1, Math.round(size / 60));
  const inside = Float32Array.from(blurred(blurred(mask, w, h, round), w, h, round), (m) =>
    smooth(0.42, 0.62, m),
  );
  const first = withoutBackground(photo, inside);
  const real = lights(first);
  const soft = settled(brushed(settled(first, w, h), w, h, 2), w, h);
  const color = settled(settled(brushed(soft, w, h, 3), w, h), w, h);
  // Back in: small things unlike all around them, such as a face. Fur's light and dark cancel out.
  const plain = lights(soft);
  const around = blurred(blurred(plain, w, h, 5), w, h, 5);
  const apart = blurred(
    plain.map((l, i) => l - around[i]!),
    w,
    h,
    2,
  );
  for (let i = 0; i < w * h; i++) {
    const keep = smooth(8, 24, Math.abs(apart[i]!));
    for (let c = 0; c < 3; c++)
      color[i * 3 + c] = color[i * 3 + c]! * (1 - keep) + soft[i * 3 + c]! * keep;
  }
  const light = lights(color);
  const edge = distanceIn(inside, w, h);
  // About as thick as the kids' own ink once it is in their hand.
  const line = Math.max(1.6, size / 78);
  // Small dark things, such as eyes, a mouth or letters, against what is around them.
  const near = blurred(real, w, h, 2);
  const wide = blurred(blurred(light, w, h, 6), w, h, 6);
  const seams = blurred(
    Float32Array.from({ length: w * h }, (_, i) => smooth(26, 80, changeAt(color, i, w, h))),
    w,
    h,
    1,
  );
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    if (inside[i] === 0) continue;
    const [x, y] = [i % w, Math.floor(i / w)];
    const outline = 1 - smooth(line * 0.75, line * 1.35, edge[i]!);
    const spot = smooth(34, 62, wide[i]! - near[i]!) * smooth(120, 80, near[i]!);
    const inked = Math.max(outline, spot * 0.9, Math.min(1, seams[i]! * 1.1) * 0.8);
    // The shade is one clean shape on the side away from the light.
    const away = (x / w + y / h) / 2;
    const rim = 1 - smooth(line * 2.6, line * 3.4, edge[i]! + (0.62 - away) * line * 5);
    const step = stepped(light[i]!);
    for (let c = 0; c < 3; c++) {
      const rich = step + (color[i * 3 + c]! - light[i]!) * 1.3;
      const lifted = (rich - 128) * 1.05 + 142;
      data[i * 4 + c] = lifted * (1 - 0.16 * rim) * (1 - inked) + ink[c]! * inked;
    }
    data[i * 4 + 3] = inside[i]! * 255;
  }
  return { data, width: w, height: h };
}

/** Light in a few flat steps, with a soft edge between two. */
function stepped(light: number) {
  const step = 38;
  const at = light / step;
  return (Math.floor(at) + smooth(0.32, 0.68, at - Math.floor(at))) * step;
}

/** How much the color changes across a pixel. */
function changeAt(color: Float32Array, i: number, w: number, h: number) {
  const [x, y] = [i % w, Math.floor(i / w)];
  let change = 0;
  for (let c = 0; c < 3; c++) {
    const at = (sx: number, sy: number) => color[(clamp(sy, h) * w + clamp(sx, w)) * 3 + c]!;
    change += (at(x + 1, y) - at(x - 1, y)) ** 2 + (at(x, y + 1) - at(x, y - 1)) ** 2;
  }
  return Math.sqrt(change);
}

const lights = (color: Float32Array) =>
  Float32Array.from({ length: color.length / 3 }, (_, i) => brightness(color, i));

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
 * Lifts a drawing off the white page it was painted on, along with any faint
 * shadow there: everything pale that reaches the page's edge goes, up to the
 * ink around the toy. Null when that leaves next to nothing, or nearly all of it.
 */
export function liftOff({ data, width: w, height: h }: Pixels): Pixels | null {
  const size = w * h;
  const page = new Uint8Array(size);
  const isPale = (i: number) => {
    const [r, g, b] = [data[i * 4]!, data[i * 4 + 1]!, data[i * 4 + 2]!];
    return Math.min(r, g, b) > 170 && Math.max(r, g, b) - Math.min(r, g, b) < 22;
  };
  const found: number[] = [];
  const visit = (i: number) => {
    if (page[i] || !isPale(i)) return;
    page[i] = 1;
    found.push(i);
  };
  for (let x = 0; x < w; x++) for (const i of [x, size - 1 - x]) visit(i);
  for (let y = 0; y < h; y++) for (const i of [y * w, y * w + w - 1]) visit(i);
  for (let next = 0; next < found.length; next++) {
    const i = found[next]!;
    const x = i % w;
    if (x > 0) visit(i - 1);
    if (x < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < size - w) visit(i + w);
  }
  const part = 1 - found.length / size;
  if (part < 0.03 || part > 0.95) return null;
  // Softened, then drawn in a little, so no white of the page shows along the ink.
  const inside = blurred(
    Float32Array.from(page, (p) => 1 - p),
    w,
    h,
    1,
  );
  const lifted = data.slice();
  for (let i = 0; i < size; i++) lifted[i * 4 + 3] = 255 * smooth(0.55, 0.95, inside[i]!);
  return { data: lifted, width: w, height: h };
}

/**
 * Where a hand holds the toy, as parts of its width and height: what sticks out
 * the most on its left between its shoulders and its hips, such as a bear's arm
 * or the back of a car.
 */
export function holdPoint(toy: Pixels): readonly [number, number] {
  const { data, width: w, height: h } = toy;
  let best: readonly [number, number] = [0, 0.45];
  let leftmost = w;
  for (let y = Math.round(h * 0.3); y < h * 0.62; y++)
    for (let x = 0; x < leftmost; x++)
      if (data[(y * w + x) * 4 + 3]! > 128) {
        leftmost = x;
        best = [x / w, y / h];
      }
  return best;
}
