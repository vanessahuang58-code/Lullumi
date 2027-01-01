import { expect, it } from '@jest/globals';

import holding from './holding.json';
import { faceShapes } from './options';
import { webpSize } from './webpSize.testing';

it.each(['girl', 'boy'] as const)('draws the %s’s boombox once for each face shape', (kid) => {
  const [, , across, down] = holding.held[kid].boombox as readonly number[];
  for (const color of [
    'classic-silver',
    'bubblegum-pink',
    'electric-blue',
    'sunny-yellow',
    'mint-green',
  ]) {
    const { width, height } = webpSize(`assets/avatar/shop-worn/${kid}-boombox-${color}.webp`);
    // The hand and the boombox, for each.
    expect(height / width).toBeCloseTo((2 * faceShapes.length * down!) / across!, 1);
  }
});
