import { expect, it } from '@jest/globals';

import { puff, type Puff } from './puff';

const look: Puff = {
  color: '#8080ff',
  edge: '#000000',
  glow: '#ff0000',
  border: 2,
  round: 6,
  shine: 6,
};

/** A 24 px block in the middle of a 60 px sheet. */
function block() {
  const pixels = new Uint8ClampedArray(60 * 60 * 4);
  for (let y = 18; y < 42; y++) for (let x = 18; x < 42; x++) pixels[(y * 60 + x) * 4 + 3] = 255;
  puff(pixels, 60, 60, look);
  return (x: number, y: number) => [...pixels.slice((y * 60 + x) * 4, (y * 60 + x) * 4 + 4)];
}
const light = ([r, g, b]: number[]) => r! + g! + b!;

it('lights a shape from above, inside a dark edge with light round it', () => {
  const at = block();
  expect(light(at(30, 20))).toBeGreaterThan(light(at(30, 39)));
  expect(at(30, 17)).toEqual([0, 0, 0, 255]);
  const [r, g, b, alpha] = at(30, 13);
  expect([r, g, b]).toEqual([255, 0, 0]);
  expect(alpha).toBeGreaterThan(0);
  expect(alpha).toBeLessThan(255);
});

it('leaves the sheet clear beyond the light', () => {
  expect(block()(2, 2)[3]).toBe(0);
});
