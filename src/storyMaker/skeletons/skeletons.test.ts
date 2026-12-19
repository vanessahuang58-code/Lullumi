import { describe, expect, it } from '@jest/globals';

import {
  fitScore,
  mixerSkeletons,
  quirks,
  shapeSuits,
  shapes,
  skeletons,
  twistSuits,
  twists,
} from './index';

describe('the story skeletons', () => {
  it('pair every shape with each twist that suits it: over 3,000 skeletons, no two alike', () => {
    expect(skeletons.length).toBeGreaterThan(3000);
    expect(new Set(skeletons.map((s) => s.id)).size).toBe(skeletons.length);
    for (const { shape, twist } of skeletons)
      expect(fitScore(shape, twist)).toBeGreaterThanOrEqual(2);
  });

  it('name every shape, twist and quirk once', () => {
    for (const list of [shapes, twists, quirks]) {
      const ids = list.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('give the Story mixer hundreds of skeletons that read well in any plot', () => {
    // Shapes and twists that bring their own situation (a promise, a race, someone lonely
    // behind the trouble) stay out until they get their own plot openings, so the mixer
    // has fewer than the whole library.
    expect(mixerSkeletons.length).toBeGreaterThan(300);
  });

  it('suit a twist that needs something (weather) only to plots that have it', () => {
    const needy = twists.filter((t) => t.needs);
    expect(needy.length).toBeGreaterThan(0);
    for (const twist of needy) {
      for (const need of twist.needs!) expect(twistSuits(twist, [need])).toBe(true);
      const without = (
        [
          'build',
          'object',
          'creature',
          'fear',
          'journey',
          'search',
          'night',
          'event',
          'wish',
          'rival',
          'message',
          'weather',
        ] as const
      ).filter((t) => !twist.needs!.includes(t));
      expect(twistSuits(twist, without)).toBe(false);
    }
  });

  it('suit a shape whose pages are only about its main trouble only to plots with that trouble', () => {
    const mainOnly = shapes.filter((s) => s.mainOnly);
    expect(mainOnly.length).toBeGreaterThan(0);
    for (const shape of mainOnly) {
      const [main, ...others] = shape.troubles;
      expect(shapeSuits(shape, [main!])).toBe(true);
      for (const other of others) expect(shapeSuits(shape, [other])).toBe(false);
    }
  });

  it('keep a mystery’s new friend unnamed in the shape pages it reads (page 5 and the close)', () => {
    for (const shape of shapes.filter((s) => s.anyPlot && s.kinds.includes('mystery'))) {
      // A mystery reads page 5 and the close of its shape; page 6 is its twist instead.
      for (const line of [shape.pages[0], shape.pages[2]]) {
        expect([shape.id, line.core.includes('{friend}')]).toEqual([shape.id, false]);
      }
    }
  });

  it('use no place details, which some places leave empty', () => {
    const parts = [
      ...shapes.flatMap((s) => s.pages),
      ...twists.flatMap((t) => [...t.lines, ...(t.settles ? [t.settles] : [])]),
      ...quirks.flatMap((q) => q.lines),
    ];
    for (const line of parts) expect(`${line.tiny} ${line.core}`).not.toContain('{place.');
  });

  it('never name a friend with a possessive, which reads wrong on first meeting', () => {
    const parts = [
      ...shapes.flatMap((s) => s.pages),
      ...twists.flatMap((t) => [...t.lines, ...(t.settles ? [t.settles] : [])]),
      ...quirks.flatMap((q) => q.lines),
    ];
    for (const line of parts) {
      for (const text of [line.tiny, line.core]) {
        expect(text).not.toMatch(/\{(friend|buddy|pal|helper|thing|toy|ride|instrument)\}['’]s/);
      }
    }
  });
});
