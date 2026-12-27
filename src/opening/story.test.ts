import { describe, expect, it } from '@jest/globals';

import { kid, landings, star, times, word, type Place } from './story';

const everyFrame = Array.from({ length: Math.ceil(times.end * 60) }, (_, i) => i / 60);

describe.each([
  ['the kid', kid],
  ['the star', star],
])('%s', (_, who: (t: number) => Place) => {
  it('never jumps on screen: only out of sight', () => {
    for (const t of everyFrame.slice(1)) {
      const [before, now] = [who(t - 1 / 60), who(t)];
      const unseen = [before, now].every(({ sky = 0 }) => Math.abs(sky) >= 0.9);
      const moved = Math.hypot(now.x - before.x, now.y - before.y);
      // The star writes about 5,000 units in 1.7 seconds: 50 a frame.
      if (!unseen && moved >= 90)
        throw new Error(`jumps ${Math.round(moved)} at ${t.toFixed(2)} s`);
    }
  });

  it('ends inside the word', () => {
    const { x, sky = 0 } = who(times.end);
    expect(sky).toBe(0);
    expect(x).toBeGreaterThan(0);
    expect(x).toBeLessThan(word.width);
  });
});

it('lands on the "i" before the big bounce ends', () => {
  expect(landings.at(-1)!.at).toBeLessThan(times.kidLeaves - 0.3);
});
