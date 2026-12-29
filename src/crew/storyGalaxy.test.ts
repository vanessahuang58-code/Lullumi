import { describe, expect, it } from '@jest/globals';

import { galaxyStars, journey, swirlSpots } from '@/crew/storyGalaxy';
import { allStories, isIllustrated } from '@/stories/catalog';

describe('the Lumiverse', () => {
  it('has one planet per companion story, each once', () => {
    const ids = galaxyStars.map((star) => star.story);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThan(1);
  });

  it('has no planet for a story that is not painted yet', () => {
    const painted = new Set(allStories.filter(isIllustrated).map((story) => story.id));
    expect(galaxyStars.filter((star) => !painted.has(star.story))).toEqual([]);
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

  it('counts the journey and finds the next story to read', () => {
    const first = galaxyStars[0]!;
    expect(journey([])).toEqual({ done: 0, of: galaxyStars.length, next: first });
    const after = journey([first.story]);
    expect(after.done).toBe(1);
    expect(after.next?.story).not.toBe(first.story);
  });
});
