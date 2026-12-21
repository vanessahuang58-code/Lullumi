/**
 * Turns a painting into a coloring page: dark outlines on white. Each pixel's
 * brightness is compared with its surroundings (a soft blur against a wider
 * one): a pixel clearly darker than its neighborhood is an outline. Little
 * specks of ink are dropped, so paint texture doesn't print as noise.
 */

/** How much darker than its surroundings a pixel must be to print as a line (0–255). */
const lineDarkness = 8;
/** Ink blobs smaller than this many pixels are paint texture, not outlines. */
const smallestLine = 40;
/** Outlines this close to the edge are the blur's frame, not the picture's. */
const edge = 4;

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
