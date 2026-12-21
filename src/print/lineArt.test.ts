import { describe, expect, it } from '@jest/globals';

import { lineArt, type LineArt } from './lineArt';

describe('lineArt', () => {
  const size = 96;

  /**
   * The finder's answer for a picture: a faint background, with sure lines
   * along the given pixels, two pixels thick, as the finder draws them.
   */
  function strength(lines: readonly (readonly [number, number])[], sure = 0.99) {
    const values = new Float32Array(size * size).map((_, i) => 0.45 + 0.01 * ((i * 7) % 5));
    for (const [x, y] of lines) {
      for (const at of [
        y * size + x,
        y * size + x + 1,
        (y + 1) * size + x,
        (y + 1) * size + x + 1,
      ]) {
        values[at] = sure;
      }
    }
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

  it('draws a ring as one stroke that closes where it began', () => {
    const ring: [number, number][] = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const from = Math.hypot(x - 48, y - 48);
        if (from >= 24 && from < 26) ring.push([x, y]);
      }
    }
    const art = lineArt(strength(ring), size);
    expect(art.strokes).toHaveLength(1);
    const points = art.strokes[0]!;
    const gap = Math.hypot(
      points[0]! - points[points.length - 2]!,
      points[1]! - points[points.length - 1]!,
    );
    expect(gap).toBeLessThan(0.5);
  });

  it('keeps a small closed shape, like a head, but not an open line as long', () => {
    // Both about 100 pixels long once zoomed: short of a kept line, long enough for a shape.
    const head = square(10, 24);
    const swirl: [number, number][] = [];
    for (let x = 30; x < 78; x++) swirl.push([x, 40]);
    // A long, sure line elsewhere, so the finder is less sure of these two.
    const values = strength([...head, ...swirl], 0.955);
    const sureLine = strength(square(60, 90), 0.99);
    const art = lineArt(
      values.map((value, i) => Math.max(value, sureLine[i]!)),
      size,
    );
    expect(drawnNear(art, 21, 34)).toBe(true);
    expect(drawnNear(art, 105, 81)).toBe(false);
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

  it('keeps a busy painting simple enough to color, with its clearest line', () => {
    // Short dashes all over, like a busy swirl of brush strokes, and one long clear line.
    const busy = strength([], 0);
    for (let y = 12; y < size - 12; y += 4) {
      for (let x = 12; x < size - 20; x += 12)
        for (let k = 0; k < 8; k++) busy[y * size + x + k] = 0.9;
    }
    // Two pixels thick, as the finder draws lines.
    for (let x = 12; x < size - 12; x++) busy[88 * size + x] = busy[89 * size + x] = 1;
    const art = lineArt(busy, size);
    const length = art.strokes.reduce((sum, points) => sum + points.length / 2, 0);
    expect(drawnNear(art, 96, 178)).toBe(true);
    expect((length * art.pen) / (art.width * art.height)).toBeLessThanOrEqual(0.12);
  });

  it('leaves the picture’s edge white', () => {
    const edge: [number, number][] = [];
    for (let at = 0; at < size; at++) edge.push([at, 1], [size - 2, at]);
    const art = lineArt(strength(edge), size);
    expect(art.strokes).toHaveLength(0);
  });

  it('draws nothing for a plain picture', () => {
    const plain = new Float32Array(size * size).map((_, i) => 0.45 + 0.01 * ((i * 7) % 5));
    expect(lineArt(plain, size).strokes).toHaveLength(0);
  });
});
