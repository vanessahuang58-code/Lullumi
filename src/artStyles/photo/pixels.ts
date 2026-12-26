/** A picture's pixels, as a browser's canvas gives them: red, green, blue and see-through, 0-255. */
export interface Pixels {
  readonly data: ArrayLike<number>;
  readonly width: number;
  readonly height: number;
}

/**
 * The picture's middle square at `side` x `side`: all red values, then green, then blue, from 0
 * to 1. Each new pixel is the average of the area it covers, the same on every browser.
 */
export function middleSquare({ data, width, height }: Pixels, side: number): Float32Array {
  const edge = Math.min(width, height);
  const left = Math.floor((width - edge) / 2);
  const top = Math.floor((height - edge) / 2);
  const step = edge / side;
  /** For each new pixel, the old ones it covers and how much of each. */
  const covers = Array.from({ length: side }, (_, i) => {
    const start = i * step;
    const end = Math.max(start + step, start + 1e-6);
    const parts: [at: number, share: number][] = [];
    for (let at = Math.floor(start); at < Math.min(edge, Math.ceil(end)); at++) {
      const share = Math.min(end, at + 1) - Math.max(start, at);
      if (share > 1e-9) parts.push([at, share / (end - start)]);
    }
    return parts;
  });
  const area = side * side;
  const across = new Float32Array(3 * edge * side);
  for (let y = 0; y < edge; y++) {
    covers.forEach((parts, x) => {
      for (const [at, share] of parts) {
        const from = ((top + y) * width + left + at) * 4;
        for (let c = 0; c < 3; c++) across[(y * side + x) * 3 + c]! += data[from + c]! * share;
      }
    });
  }
  const out = new Float32Array(3 * area);
  covers.forEach((parts, y) => {
    for (const [at, share] of parts) {
      for (let x = 0; x < side; x++) {
        for (let c = 0; c < 3; c++) {
          out[c * area + y * side + x]! += (across[(at * side + x) * 3 + c]! * share) / 255;
        }
      }
    }
  });
  return out;
}
