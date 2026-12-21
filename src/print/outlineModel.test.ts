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
});
