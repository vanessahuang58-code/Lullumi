import { describe, expect, it } from '@jest/globals';

import { lineArt, type LineArt } from './lineArt';

describe('lineArt', () => {
  const size = 96;

  /** The finder's answer for a picture: a faint background, with sure lines along the given pixels. */
  function strength(lines: readonly (readonly [number, number])[], sure = 0.99) {
    const values = new Float32Array(size * size).map((_, i) => 0.45 + 0.01 * ((i * 7) % 5));
    for (const [x, y] of lines) values[y * size + x] = sure;
    return values;
  }

  /** The outline of a square from `from` to `to`. */
  function square(from: number, to: number) {
    const pixels: [number, number][] = [];
    for (let at = from; at <= to; at++) pixels.push([at, from], [at, to], [from, at], [to, at]);
    return pixels;
  }

  /** Whether any stroke passes within `near` pixels of (x, y), in the art's own pixels. */
  function drawnNear(art: LineArt, x: number, y: number, near = 4) {
    return art.strokes.some((points) => {
      for (let i = 0; i < points.length; i += 2) {
        if (Math.hypot(points[i]! - x, points[i + 1]! - y) <= near) return true;
      }
      return false;
    });
  }

  it('draws the sure outline of a shape as smooth strokes, at twice the size', () => {
    const art = lineArt(strength(square(20, 70)), size);
    expect(art.width).toBe(2 * size);
    expect(drawnNear(art, 90, 41)).toBe(true);
    expect(drawnNear(art, 41, 90)).toBe(true);
    expect(drawnNear(art, 90, 90)).toBe(false);
  });

  it('drops a short mark the finder is unsure of', () => {
    const mark: [number, number][] = [10, 11, 12, 13].map((x) => [x, 40]);
    const art = lineArt(strength([...square(50, 80), ...mark], 0.9), size);
    expect(drawnNear(art, 23, 81)).toBe(false);
    expect(drawnNear(art, 130, 101)).toBe(true);
  });

  it('keeps a short mark the finder is sure of, like an eye', () => {
    const eye: [number, number][] = [];
    for (let x = 10; x < 18; x++) eye.push([x, 40]);
    const art = lineArt(strength(eye, 1), size);
    expect(drawnNear(art, 27, 81)).toBe(true);
  });

  it('keeps a busy painting simple enough to color', () => {
    // Short sure dashes all over, like a busy swirl of brush strokes.
    const dashes: [number, number][] = [];
    for (let y = 4; y < size - 4; y += 4) {
      for (let x = 4; x < size - 12; x += 12) for (let k = 0; k < 8; k++) dashes.push([x + k, y]);
    }
    const art = lineArt(strength(dashes, 0.93), size);
    const length = art.strokes.reduce((sum, points) => sum + points.length / 2, 0);
    expect((length * art.pen) / (art.width * art.height)).toBeLessThanOrEqual(0.2);
  });

  it('leaves the picture’s edge white', () => {
    const edge: [number, number][] = [];
    for (let at = 0; at < size; at++) edge.push([at, 1], [size - 2, at]);
    const art = lineArt(strength(edge), size);
    expect(art.strokes).toHaveLength(0);
  });
});
