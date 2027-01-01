/** What a photo's colors are like, for describing a new look. */
export interface ColorNotes {
  /** Its main colors as #rrggbb, the most used first. */
  readonly palette: readonly string[];
  /** How bright it is overall, from 0 (black) to 1 (white). */
  readonly brightness: number;
  /** How strong its colors are, from 0 (gray) to 1. */
  readonly vividness: number;
  /** How far its darks are from its lights, from 0 to 1. */
  readonly contrast: number;
  /** How much of it is blank, nearly white paper, from 0 to 1. */
  readonly paper: number;
}

type Rgb = readonly [number, number, number];

const distance = (a: Rgb, b: Rgb) =>
  // Eyes are most sensitive to green, and least to blue.
  2 * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + 3 * (a[2] - b[2]) ** 2;

const hex = (color: Rgb) =>
  `#${color
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

const colorCount = 5;

/** Sorts the pixels into a few groups of alike colors, and returns each group's average. */
function mainColors(pixels: readonly Rgb[]): readonly string[] {
  // Start from colors as far apart as can be, so a small bright accent gets its own group.
  let centers: Rgb[] = [pixels[Math.floor(pixels.length / 2)]!];
  while (centers.length < colorCount) {
    const gap = (p: Rgb) => Math.min(...centers.map((c) => distance(p, c)));
    centers.push(pixels.reduce((far, p) => (gap(p) > gap(far) ? p : far)));
  }
  let counts: number[] = [];
  for (let round = 0; round < 12; round++) {
    const sums = centers.map(() => [0, 0, 0] as [number, number, number]);
    counts = centers.map(() => 0);
    for (const p of pixels) {
      let nearest = 0;
      centers.forEach((c, i) => {
        if (distance(p, c) < distance(p, centers[nearest]!)) nearest = i;
      });
      counts[nearest]!++;
      for (let c = 0; c < 3; c++) sums[nearest]![c]! += p[c]!;
    }
    centers = centers.map((old, i) =>
      counts[i] ? (sums[i]!.map((v) => v / counts[i]!) as unknown as Rgb) : old,
    );
  }
  return centers
    .map((color, i) => ({ color, count: counts[i]! }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)
    .map(({ color }) => hex(color));
}

/** Reads the colors of a square picture from middleSquare(). */
export function colorNotes(picture: Float32Array, side: number): ColorNotes {
  const area = side * side;
  const pixels: Rgb[] = [];
  // Every fourth pixel each way is plenty, and quick on an old phone.
  for (let y = 2; y < side; y += 4) {
    for (let x = 2; x < side; x += 4) {
      const i = y * side + x;
      pixels.push([picture[i]!, picture[area + i]!, picture[2 * area + i]!]);
    }
  }
  const average = (of: (p: Rgb) => number) =>
    pixels.reduce((sum, p) => sum + of(p), 0) / pixels.length;
  const light = ([r, g, b]: Rgb) => 0.3 * r + 0.59 * g + 0.11 * b;
  const chroma = (p: Rgb) => Math.max(...p) - Math.min(...p);
  const lights = pixels.map(light).sort((a, b) => a - b);
  const at = (share: number) => lights[Math.floor(share * (lights.length - 1))]!;
  return {
    palette: mainColors(pixels),
    brightness: average(light),
    vividness: average(chroma),
    contrast: at(0.95) - at(0.05),
    paper: average((p) => (light(p) > 0.8 && chroma(p) < 0.14 ? 1 : 0)),
  };
}
