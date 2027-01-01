import { describe, expect, it } from '@jest/globals';

import { smoothBrushwork } from './brushwork';

describe('smoothBrushwork', () => {
  const size = 24;

  /** A picture: dark blue on the left, pale yellow on the right, with speckled brushwork. */
  function painting() {
    const rgba = new Uint8ClampedArray(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const at = (y * size + x) * 4;
        const speckle = ((x * 7 + y * 13) % 5) * 4 - 8;
        const base = x < size / 2 ? [30, 40, 120] : [240, 220, 150];
        rgba.set([...base.map((value) => value + speckle), 200], at);
      }
    }
    return rgba;
  }

  /** How much a row's red values wobble within one side of the picture. */
  function wobble(rgba: Uint8ClampedArray, y: number, from: number, to: number) {
    const reds = Array.from({ length: to - from }, (_, i) => rgba[(y * size + from + i) * 4]!);
    return Math.max(...reds) - Math.min(...reds);
  }

  it('smooths the speckles but keeps the edge between two colors sharp', () => {
    const before = painting();
    const after = smoothBrushwork(before, size, size);
    expect(wobble(after, 12, 2, 10)).toBeLessThan(wobble(before, 12, 2, 10) / 2);
    // Either side of the edge stays its own color.
    expect(after[(12 * size + 11) * 4]).toBeLessThan(60);
    expect(after[(12 * size + 12) * 4]).toBeGreaterThan(210);
  });

  it('keeps transparency and leaves the picture it was given as it was', () => {
    const before = painting();
    const copy = before.slice();
    const after = smoothBrushwork(before, size, size);
    expect(after[3]).toBe(200);
    expect(before).toEqual(copy);
  });
});
