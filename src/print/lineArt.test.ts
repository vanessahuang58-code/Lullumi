import { describe, expect, it } from '@jest/globals';

import { lineArt } from './lineArt';

describe('lineArt', () => {
  /** A white picture `size` across, with dark squares `side` pixels across at the given spots. */
  function picture(size: number, marks: readonly { x: number; y: number; side: number }[]) {
    const values = new Float32Array(size * size).fill(255);
    for (const { x, y, side } of marks) {
      for (let dy = 0; dy < side; dy++) {
        for (let dx = 0; dx < side; dx++) values[(y + dy) * size + x + dx] = 30;
      }
    }
    return values;
  }

  it('finds the outline of a dark shape in a plain picture', () => {
    const size = 120;
    const ink = lineArt(picture(size, [{ x: 40, y: 40, side: 40 }]), size);
    expect(ink[40 * size + 60]).toBe(1);
    expect(ink[20 * size + 60]).toBe(0);
    expect(ink[100 * size + 10]).toBe(0);
  });

  it('drops a lone speck of paint', () => {
    const size = 120;
    const ink = lineArt(picture(size, [{ x: 30, y: 30, side: 2 }]), size);
    expect(ink.every((dark) => dark === 0)).toBe(true);
  });

  it('leaves the picture’s edge white', () => {
    const size = 120;
    // A dark line just inside the top and left edges.
    const marks = [];
    for (let at = 0; at < size - 3; at += 3)
      marks.push({ x: at, y: 2, side: 3 }, { x: 2, y: at, side: 3 });
    const ink = lineArt(picture(size, marks), size);
    for (let at = 0; at < size; at++) {
      expect(ink[3 * size + at]).toBe(0);
      expect(ink[at * size + 3]).toBe(0);
    }
  });

  it('keeps a busy painting simple enough to color', () => {
    const size = 120;
    // Little dark squares all over, like a busy swirl of brush strokes.
    const marks = [];
    for (let y = 10; y < 106; y += 8) {
      for (let x = 10; x < 106; x += 8) marks.push({ x, y, side: 4 });
    }
    const ink = lineArt(picture(size, marks), size);
    const covered = ink.reduce((sum, dark) => sum + dark, 0) / ink.length;
    expect(covered).toBeLessThanOrEqual(0.16);
  });
});
