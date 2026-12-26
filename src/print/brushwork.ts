/**
 * Smooths away a painting's brushwork (swirls, speckles, paper texture)
 * while keeping the edges of its shapes, so the outline finder draws the
 * people and things in a picture rather than every brush stroke. A few
 * rounds of an edge-keeping blur: each pixel becomes the average of its
 * neighbours that are near it and close to its color.
 */

/** How far (pixels each way) each pixel looks at its neighbours. */
const radius = 4;
/** How quickly a neighbour counts less with distance, in pixels. */
const nearness = 7;
/** How quickly a neighbour counts less as its color differs (summed over red, green and blue, 0–765). */
const likeness = 40;
/** Rounds of blurring: each one smooths larger brush marks. */
const rounds = 5;

/** The window's spots and how much each counts for its distance. */
const spots = Array.from({ length: (2 * radius + 1) ** 2 }, (_, i) => ({
  dx: (i % (2 * radius + 1)) - radius,
  dy: Math.floor(i / (2 * radius + 1)) - radius,
}))
  .filter(({ dx, dy }) => dx * dx + dy * dy <= radius * radius)
  .map(({ dx, dy }) => ({ dx, dy, weight: Math.exp(-(dx * dx + dy * dy) / (2 * nearness ** 2)) }));

/** How much a neighbour counts for each color difference, 0–765. */
const byColor = Float64Array.from({ length: 3 * 255 + 1 }, (_, difference) =>
  Math.exp(-(difference * difference) / (2 * likeness ** 2)),
);

/** The picture (`rgba`, `width` × `height`, 4 numbers a pixel) with its brushwork smoothed; transparency is kept. */
export function smoothBrushwork(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
): Uint8ClampedArray {
  let from = Uint8ClampedArray.from(rgba);
  let to = new Uint8ClampedArray(rgba.length);
  for (let round = 0; round < rounds; round++) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const at = (y * width + x) * 4;
        const r = from[at]!;
        const g = from[at + 1]!;
        const b = from[at + 2]!;
        let total = 0;
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        for (const { dx, dy, weight } of spots) {
          // Past the edge, the nearest edge pixel stands in.
          const nx = Math.min(width - 1, Math.max(0, x + dx));
          const ny = Math.min(height - 1, Math.max(0, y + dy));
          const near = (ny * width + nx) * 4;
          const nr = from[near]!;
          const ng = from[near + 1]!;
          const nb = from[near + 2]!;
          const w = weight * byColor[Math.abs(nr - r) + Math.abs(ng - g) + Math.abs(nb - b)]!;
          total += w;
          sumR += w * nr;
          sumG += w * ng;
          sumB += w * nb;
        }
        to[at] = sumR / total;
        to[at + 1] = sumG / total;
        to[at + 2] = sumB / total;
        to[at + 3] = from[at + 3]!;
      }
    }
    [from, to] = [to, from];
  }
  return from;
}
