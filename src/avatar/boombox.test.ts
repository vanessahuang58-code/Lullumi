import { readFileSync } from 'node:fs';

import { expect, it } from '@jest/globals';

import holding from './holding.json';
import { faceShapes } from './options';

/** The size in a WebP file's extended header. */
function sizeOf(file: string) {
  const bytes = readFileSync(file);
  expect(bytes.toString('latin1', 12, 16)).toBe('VP8X');
  return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 };
}

it.each(['girl', 'boy'] as const)('draws the %s’s boombox once for each face shape', (kid) => {
  const [, , across, down] = holding.held[kid].boombox as readonly number[];
  for (const color of [
    'classic-silver',
    'bubblegum-pink',
    'electric-blue',
    'sunny-yellow',
    'mint-green',
  ]) {
    const { width, height } = sizeOf(`assets/avatar/shop-worn/${kid}-boombox-${color}.webp`);
    // The hand and the boombox, for each.
    expect(height / width).toBeCloseTo((2 * faceShapes.length * down!) / across!, 1);
  }
});
