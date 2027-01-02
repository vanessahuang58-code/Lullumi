import { describe, expect, it } from '@jest/globals';

import { halfToFloat } from '@/halfFloats';

import { holdPoint, liftOff, paintToy, tidyMask } from './paint';

/** A square picture where `on` decides which pixels count. */
const grid = (side: number, on: (x: number, y: number) => boolean) =>
  Float32Array.from({ length: side * side }, (_, i) =>
    on(i % side, Math.floor(i / side)) ? 1 : 0,
  );

describe('halfToFloat', () => {
  it('reads 16-bit floats', () => {
    const halves = new Uint16Array([0x0000, 0x3c00, 0xc000, 0x3555, 0x0001]);
    const [zero, one, minusTwo, third, tiny] = halfToFloat(halves);
    expect([zero, one, minusTwo]).toEqual([0, 1, -2]);
    expect(third).toBeCloseTo(1 / 3, 3);
    expect(tiny).toBeCloseTo(2 ** -24, 10);
  });
});

describe('tidyMask', () => {
  const side = 100;
  const toy = (x: number, y: number) => x >= 10 && x < 50 && y >= 10 && y < 50;
  const colored = grid(side, (x, y) => x >= 25 && x < 30 && y >= 25 && y < 30);

  it('drops what the child did not color', () => {
    const sure = grid(side, (x, y) => toy(x, y) || (x >= 70 && y >= 70));
    expect(tidyMask(sure, colored, side)).toEqual(grid(side, toy));
  });

  it('fills pinholes and keeps real gaps', () => {
    const gap = (x: number, y: number) => x >= 12 && x < 22 && y >= 12 && y < 22;
    const sure = grid(side, (x, y) => toy(x, y) && !gap(x, y) && !(x === 40 && y === 40));
    expect(tidyMask(sure, colored, side)).toEqual(grid(side, (x, y) => toy(x, y) && !gap(x, y)));
  });
});

describe('a painted toy', () => {
  const side = 120;
  const mask = grid(side, (x, y) => (x - 60) ** 2 + (y - 60) ** 2 < 45 ** 2);
  const data = new Uint8ClampedArray(side * side * 4);
  for (let i = 0; i < side * side; i++) data.set([220, 60, 60, 255], i * 4);
  const painted = paintToy({ data, width: side, height: side }, mask);
  const at = (x: number, y: number) =>
    painted.data.slice((y * side + x) * 4, (y * side + x) * 4 + 4);

  it('leaves everything around the toy see-through', () => {
    expect(at(2, 2)[3]).toBe(0);
    expect(at(60, 60)[3]).toBe(255);
  });

  it('keeps the toy’s own color inside a dark line', () => {
    const [red, green] = at(60, 60);
    expect(red! - green!).toBeGreaterThan(90);
    const edge = Array.from({ length: 20 }, (_, i) => at(10 + i, 60)).filter((p) => p[3]! > 200);
    expect(Math.min(...edge.map((p) => p[0]!))).toBeLessThan(red! * 0.7);
  });

  it('is held on the toy itself, by its left side', () => {
    const [x, y] = holdPoint(painted);
    expect(at(Math.round(x * side), Math.round(y * side))[3]).toBeGreaterThan(0);
    expect(x).toBeLessThan(0.5);
  });
});

describe('a drawing from our painter', () => {
  const [w, h] = [80, 80];
  /** White page, faint shadow below, and an ink ring around a white toy. */
  const page = new Uint8ClampedArray(w * h * 4).fill(255);
  const draw = (radius: number, color: readonly number[], cy = 40) => {
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        if (Math.hypot(x - 40, y - cy) < radius) page.set(color, (y * w + x) * 4);
  };
  const alpha = (x: number, y: number) => lifted.data[(y * w + x) * 4 + 3];
  draw(18, [228, 226, 230], 52);
  draw(22, [50, 25, 25], 36);
  draw(17, [250, 250, 250], 36);
  const lifted = liftOff({ data: page, width: w, height: h })!;

  it('loses the page and the shadow, and keeps a white toy whole', () => {
    expect(alpha(2, 2)).toBe(0);
    expect(alpha(40, 66)).toBe(0);
    expect(alpha(40, 36)).toBe(255);
  });

  it('is nothing when the page is empty', () => {
    const data = new Uint8ClampedArray(w * h * 4).fill(255);
    expect(liftOff({ data, width: w, height: h })).toBeNull();
  });
});
