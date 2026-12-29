import { describe, expect, it } from '@jest/globals';

import { alongPath, layOut, mapSize, planetSizes } from './orbit';

describe('the story map', () => {
  it.each([1, 2, 16, 18, 19, mapSize])('joins just its planets when there are %i', (count) => {
    const layout = layOut(1104, 621, count);
    expect(layout.spots).toHaveLength(count);
    layout.spots.forEach((spot, i) => {
      const onPath = layout.path[alongPath(layout, i)]!;
      expect(onPath.x).toBeCloseTo(spot.x);
      expect(onPath.y).toBeCloseTo(spot.y);
    });
    const sizes = planetSizes(
      layout,
      layout.spots.map((_, i) => (i ? 'asleep' : 'next')),
    );
    for (const size of sizes) expect(size).toBeGreaterThan(10);
  });
});
