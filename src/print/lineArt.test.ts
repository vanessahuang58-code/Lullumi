import { describe, expect, it } from '@jest/globals';

import { lineArt, outlineInk } from './lineArt';

/** A square picture `size` across, white with a dark ring around its middle. */
function ring(size: number, speck?: { x: number; y: number }) {
  const soft = new Float32Array(size * size).fill(255);
  const wide = new Float32Array(size * size).fill(255);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x - size / 2, y - size / 2);
      if (Math.abs(distance - size / 4) < 1) soft[y * size + x] = 40;
    }
  }
  if (speck) soft[speck.y * size + speck.x] = 0;
  return { soft, wide };
}

describe('outlineInk', () => {
  it('traces a dark line and drops a lone speck of paint', () => {
    const size = 60;
    const { soft, wide } = ring(size, { x: 5, y: 5 });
    const ink = outlineInk(soft, wide, size);
    expect(ink[(size / 2) * size + size / 2 + size / 4]).toBe(1);
    expect(ink[5 * size + 5]).toBe(0);
    expect(ink[(size / 2) * size + size / 2]).toBe(0);
  });

  it('leaves the picture’s edge white', () => {
    const size = 30;
    const soft = new Float32Array(size * size).fill(0);
    const wide = new Float32Array(size * size).fill(255);
    const ink = outlineInk(soft, wide, size);
    expect(ink[0]).toBe(0);
    expect(ink[size * size - 1]).toBe(0);
    expect(ink[(size / 2) * size + size / 2]).toBe(1);
  });

  it('finds the outline of a dark shape in a plain picture', () => {
    const size = 120;
    const picture = new Float32Array(size * size).fill(255);
    // A dark bar across the middle, three pixels thick, like an inked line.
    for (let y = 59; y <= 61; y++) {
      for (let x = 20; x < 100; x++) picture[y * size + x] = 30;
    }
    const ink = lineArt(picture, size);
    expect(ink[60 * size + 60]).toBe(1);
    expect(ink[20 * size + 60]).toBe(0);
    expect(ink[100 * size + 10]).toBe(0);
  });
});
