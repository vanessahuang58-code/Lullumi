import { describe, expect, it } from '@jest/globals';

import { outlineStrength } from './outlineModel';

describe('outlineStrength', () => {
  it('finds the edge of a dark shape, not its middle or the plain space around it', () => {
    const size = 64;
    const rgba = new Uint8ClampedArray(size * size * 4).fill(255);
    for (let y = 16; y < 48; y++) {
      for (let x = 16; x < 48; x++) rgba.fill(40, (y * size + x) * 4, (y * size + x) * 4 + 3);
    }
    const strength = outlineStrength(rgba, size, size);
    const at = (x: number, y: number) => strength[y * size + x]!;
    expect(strength.every((value) => value >= 0 && value <= 1)).toBe(true);
    expect(at(16, 32)).toBeGreaterThan(at(32, 32) + 0.2);
    expect(at(16, 32)).toBeGreaterThan(at(4, 32) + 0.2);
  });

  it('gives the same answer as the original TEED model', () => {
    // A patterned picture 24 × 16; the expected values come from the original model (PyTorch).
    const width = 24;
    const height = 16;
    const rgba = new Uint8ClampedArray(width * height * 4).map((_, i) => {
      const c = i % 4;
      const pixel = (i - c) / 4;
      const x = pixel % width;
      const y = (pixel - x) / width;
      return c === 3 ? 255 : (x * 37 + y * 91 + c * 53) % 256;
    });
    const strength = outlineStrength(rgba, width, height);
    const expected = [
      [0, 0, 0.4944],
      [5, 3, 0.4391],
      [12, 8, 0.4457],
      [23, 15, 0.5561],
      [17, 2, 0.8802],
      [2, 13, 0.6349],
      [9, 10, 0.6677],
      [20, 6, 0.468],
    ] as const;
    for (const [x, y, value] of expected) expect(strength[y * width + x]).toBeCloseTo(value, 2);
  });

  it('refuses sizes the finder can’t line up', () => {
    expect(() => outlineStrength(new Uint8ClampedArray(10 * 8 * 4), 10, 8)).toThrow();
  });

  it('refuses a picture with fewer pixels than its size says', () => {
    expect(() => outlineStrength(new Uint8ClampedArray(8 * 8), 8, 8)).toThrow();
  });
});
