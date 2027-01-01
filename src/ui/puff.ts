/** What a puffy shape is made of: its own color, a dark edge round it and light behind it. */
export interface Puff {
  readonly color: string;
  readonly edge: string;
  readonly glow: string;
  /** How thick the edge is, how far the puff is rounded and how far the light reaches, in pixels. */
  readonly border: number;
  readonly round: number;
  readonly shine: number;
}

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];

const far = 1e12;

/** The squared distance from each point of a line to the nearest one marked 0 (Felzenszwalb and Huttenlocher). */
function alongLine(f: Float64Array, n: number, v: Int32Array, z: Float64Array, out: Float64Array) {
  let k = 0;
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s: number;
    do {
      const p = v[k]!;
      s = (f[q]! + q * q - f[p]! - p * p) / (2 * q - 2 * p);
    } while (s <= z[k]! && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1]! < q) k++;
    const p = v[k]!;
    out[q] = (q - p) * (q - p) + f[p]!;
  }
}

/** How far every pixel is from the nearest one where `from` holds. */
function distances(
  mask: Uint8ClampedArray,
  width: number,
  height: number,
  from: (alpha: number) => boolean,
): Float64Array {
  const grid = new Float64Array(width * height);
  for (let i = 0; i < grid.length; i++) grid[i] = from(mask[i * 4 + 3]!) ? 0 : far;
  const n = Math.max(width, height);
  const line = new Float64Array(n);
  const out = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) line[y] = grid[y * width + x]!;
    alongLine(line, height, v, z, out);
    for (let y = 0; y < height; y++) grid[y * width + x] = out[y]!;
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) line[x] = grid[y * width + x]!;
    alongLine(line, width, v, z, out);
    for (let x = 0; x < width; x++) grid[y * width + x] = Math.sqrt(out[x]!);
  }
  return grid;
}

/** Averages each pixel with its neighbors within `r`, three times over, which is close to a soft blur. */
function soften(grid: Float64Array, width: number, height: number, r: number): Float64Array {
  let from = grid;
  for (let pass = 0; pass < 3; pass++) {
    for (const [lines, length, step, next] of [
      [height, width, 1, width],
      [width, height, width, 1],
    ] as const) {
      const to = new Float64Array(from.length);
      for (let l = 0; l < lines; l++) {
        const at = (i: number) => from[l * next + Math.max(0, Math.min(length - 1, i)) * step]!;
        let sum = 0;
        for (let i = -r; i <= r; i++) sum += at(i);
        for (let i = 0; i < length; i++) {
          to[l * next + i * step] = sum / (2 * r + 1);
          sum += at(i + r + 1) - at(i - r);
        }
      }
      from = to;
    }
  }
  return from;
}

/**
 * Turns flat shapes into soft clay like the sticker chart's stars (Vanessa,
 * 12-29): `pixels` holds them as RGBA and gets the picture. The shapes are
 * blown up into a rounded hill, which is lit from the top left.
 */
export function puff(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  { color, edge, glow, border, round, shine }: Puff,
): void {
  const inside = distances(pixels, width, height, (alpha) => alpha < 128);
  const outside = distances(pixels, width, height, (alpha) => alpha >= 128);
  const hill = inside.map((d) => {
    const up = 1 - Math.min(1, d / round);
    return round * Math.sqrt(1 - up * up);
  });
  const smooth = soften(hill, width, height, Math.max(1, Math.round(round * 0.16)));
  const [fill, line, light] = [rgb(color), rgb(edge), rgb(glow)];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const out = outside[i]!;
      const cover = pixels[i * 4 + 3]! / 255;
      // Half a pixel of give keeps the edge's outer rim smooth.
      const lined = Math.max(cover, Math.min(1, Math.max(0, border + 0.5 - out)));
      // Fades like a lamp's light, and is quite gone at the drawing's edge.
      const away = Math.max(0, out - border) / shine;
      const shining = 0.8 * Math.exp(-4.5 * away * away) * Math.max(0, 1 - away);
      const dx = (smooth[i + 1] ?? 0) - (smooth[i - 1] ?? 0);
      const dy = (smooth[i + width] ?? 0) - (smooth[i - width] ?? 0);
      const long = Math.hypot(dx, dy, 2);
      const [nx, ny, nz] = [-dx / long, -dy / long, 2 / long];
      const lit = nx * -0.38 + ny * -0.68 + nz * 0.63;
      const gloss = Math.max(0, nx * -0.24 + ny * -0.44 + nz * 0.865) ** 26 * 0.62;
      for (let c = 0; c < 3; c++) {
        const base = fill[c]!;
        const clay =
          lit > 0.63
            ? base + (255 - base) * (lit - 0.63) * 1.05
            : base * (0.6 + (0.4 * Math.max(0, lit)) / 0.63);
        const shape = clay + (255 - clay) * gloss * (nz < 0.985 ? 1 : 0.25);
        const front = shape * cover + line[c]! * (1 - cover);
        pixels[i * 4 + c] = front * lined + light[c]! * (1 - lined);
      }
      pixels[i * 4 + 3] = 255 * (lined + shining * (1 - lined));
    }
  }
}
