import { describe, expect, it } from '@jest/globals';

import {
  alongPath,
  alongside,
  flightTo,
  hand,
  layOut,
  mapSize,
  planetSizes,
  swirlSteps,
} from './orbit';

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

  it('winds from the last planet of the arm into the heart', () => {
    const { swirl, spots, heart } = layOut(1104, 621, mapSize);
    const away = ({ x, y }: { x: number; y: number }) => Math.hypot(x - heart.x, y - heart.y);
    const last = spots[17]!;
    expect(Math.hypot(swirl[0]!.x - last.x, swirl[0]!.y - last.y)).toBeLessThan(110);
    expect(away(swirl.at(-1)!)).toBeLessThan(12);
    expect((swirl.length - 1) % swirlSteps).toBe(0);
    expect(layOut(1104, 621, 9).swirl).toHaveLength(0);
  });

  it.each([
    [1104, 621],
    [390, 560],
  ])('flies the child with their hand toward any next planet at %i by %i', (width, height) => {
    const layout = layOut(width, height, mapSize);
    layout.spots.forEach((goal, next) => {
      const sizes = planetSizes(
        layout,
        layout.spots.map((_, i) => (i < next ? 'read' : i === next ? 'next' : 'asleep')),
      );
      const { at, tilt, left } = flightTo(layout, sizes, next, 100, { width, height });
      const ahead = ((tilt - hand.above) * Math.PI) / 180;
      const far = Math.hypot(goal.x - at.x, goal.y - at.y);
      expect(at.x + (left ? -1 : 1) * Math.cos(ahead) * far).toBeCloseTo(goal.x);
      expect(at.y + Math.sin(ahead) * far).toBeCloseTo(goal.y);
    });
  });

  it('keeps the friend behind the child in sight on an iPhone', () => {
    const [width, height, size] = [390, 380, 78];
    const layout = layOut(width, height, 18);
    layout.spots.forEach((_, next) => {
      const sizes = planetSizes(
        layout,
        layout.spots.map((__, i) => (i < next ? 'read' : i === next ? 'next' : 'asleep')),
      );
      const flight = flightTo(layout, sizes, next, size, { width, height });
      const tail = alongside(flight, size, -1.2, 0.2);
      expect(tail.x).toBeGreaterThanOrEqual(0);
      expect(tail.x).toBeLessThanOrEqual(width);
    });
  });
});
