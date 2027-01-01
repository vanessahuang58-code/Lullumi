import { describe, expect, it } from '@jest/globals';

import { sampleImages } from '../sampleImages';
import { colorNotes } from './colors';
import library from './library.json';
import { materials, type Material } from './materials';
import { colorName, newLook } from './newLook';
import { see, type Step } from './network';
import { middleSquare } from './pixels';

const packed = (values: Float32Array | Int8Array) =>
  Buffer.from(values.buffer, values.byteOffset, values.byteLength).toString('base64');

/** A picture where each pixel's color comes from its place, as a canvas gives it. */
function canvas(width: number, height: number, color: (x: number, y: number) => number[]) {
  const data = Array.from({ length: width * height }, (_, i) => [
    ...color(i % width, Math.floor(i / width)),
    255,
  ]).flat();
  return { data, width, height };
}

describe('middleSquare', () => {
  it('cuts the middle and averages what each new pixel covers', () => {
    // Six wide, three high: only columns 1 to 3 count, each 1.5 old pixels to a new one.
    const wide = canvas(6, 3, (x) => [x * 51, 0, 255]);
    const picture = middleSquare(wide, 2);
    const red = [(1 + 0.5 * 2) / 1.5 / 5, (0.5 * 2 + 3) / 1.5 / 5];
    [...red, ...red, 0, 0, 0, 0, 1, 1, 1, 1].forEach((v, i) => expect(picture[i]).toBeCloseTo(v));
  });

  it('works on a photo smaller than the square', () => {
    const tiny = middleSquare(
      canvas(1, 1, () => [255, 0, 0]),
      2,
    );
    expect(Array.from(tiny)).toEqual([1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0]);
  });
});

describe('see', () => {
  const step = (over: Partial<Step>, weights: number[], offset: number[]): Step => ({
    out: 1,
    size: 3,
    stride: 1,
    each: true,
    weights: packed(new Int8Array(weights)),
    scale: packed(new Float32Array(offset.map(() => 1))),
    offset: packed(new Float32Array(offset)),
    ...over,
  });

  it('filters with zeros around the picture, caps, adds the kept input and sums up', async () => {
    const mix = step({ size: 1, each: false }, [1, 1, 1], [0]);
    // Twice each pixel and its neighbors, which are 4 for every corner of a 2 x 2 picture.
    const around = step({ keep: true, cap: true }, Array(9).fill(2) as number[], [0]);
    const same = step({ size: 1, add: true, read: true }, [1], [0]);
    const ones = new Float32Array(12).map((_, i) => (i < 4 ? 1 : 0));
    // 4 neighbors x 2 is capped at 6, plus the kept 1.
    const [mean, spread] = await see([mix, around, same], ones, 2);
    expect(mean).toBeCloseTo(Math.log1p(7));
    expect(spread).toBeCloseTo(0);
  });

  it('skips every other place with a stride of 2', async () => {
    const mix = step({ size: 1, each: false }, [1, 0, 0], [0]);
    const half = step({ stride: 2, read: true }, [0, 0, 0, 0, 1, 0, 0, 0, 0], [0]);
    // Of 0 to 15 in a 4 x 4 picture it keeps 0, 2, 8 and 10: a mean of 5.
    const count = new Float32Array(48).map((_, i) => (i < 16 ? i : 0));
    const [mean] = await see([mix, half], count, 4);
    expect(mean).toBeCloseTo(Math.log1p(5));
  });
});

describe('a new look', () => {
  const nightScene = canvas(64, 64, (x, y) => (x > 48 && y < 16 ? [250, 220, 80] : [27, 41, 80]));
  const night = colorNotes(middleSquare(nightScene, 64), 64);

  it('names colors the way a family would', () => {
    expect(['#1b2950', '#fbe04d', '#bcd9ec', '#ffffff', '#4b9444'].map(colorName)).toEqual([
      'navy',
      'bright yellow',
      'pale blue',
      'white',
      'leaf green',
    ]);
  });

  it('keeps a small bright accent, after the main color', () => {
    expect(night.palette.map(colorName)).toEqual(['navy', 'bright yellow']);
  });

  it('tells the painter the material, colors, light and background', () => {
    const { recipe, look, light } = newLook(night, 'watercolor');
    expect(recipe).toContain(materials.watercolor.paint);
    expect(recipe).toMatch(/navy #1b2950 and bright yellow/);
    expect(light).toContain('a dim night scene');
    expect(look).toBe('Natural colors like navy and bright yellow. Watercolor.');
  });

  it('stays short enough to leave the painter room for the page', () => {
    for (const material of Object.keys(materials) as Material[]) {
      const { recipe } = newLook(night, material);
      expect(recipe.split(' ').length).toBeLessThan(115);
    }
  });
});

describe('the library file', () => {
  it('knows every style sample, and only materials the app has words for', () => {
    // When this fails, run scripts/art-match/photo-match/train.py again.
    expect(library.styles.map(({ name }) => Number(name)).sort((a, b) => a - b)).toEqual(
      Object.keys(sampleImages).map(Number),
    );
    expect(Object.keys(materials)).toEqual(expect.arrayContaining(library.materials.names));
  });
});
