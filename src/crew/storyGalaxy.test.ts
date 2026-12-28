import { describe, expect, it } from '@jest/globals';

import { galaxyStars, swirlSpots } from '@/crew/storyGalaxy';

describe('the Lumiverse', () => {
  it('has one planet per companion story, each once', () => {
    const ids = galaxyStars.map((star) => star.story);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThan(20);
  });

  it('lets only painted books open', () => {
    expect(galaxyStars.some((star) => star.ready)).toBe(true);
    expect(galaxyStars.some((star) => !star.ready)).toBe(true);
  });

  it('places every planet inside the galaxy, from the outside in', () => {
    const spots = swirlSpots(galaxyStars.length);
    expect(spots).toHaveLength(galaxyStars.length);
    for (const spot of spots) {
      expect(spot.x).toBeGreaterThan(0);
      expect(spot.x).toBeLessThan(1);
      expect(spot.y).toBeGreaterThan(0);
      expect(spot.y).toBeLessThan(1);
    }
    const reach = (s: { x: number; y: number }) => Math.hypot(s.x - 0.5, s.y - 0.5);
    expect(reach(spots[0]!)).toBeGreaterThan(reach(spots[spots.length - 1]!));
  });
});
