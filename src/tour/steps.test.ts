import { describe, expect, it } from '@jest/globals';

import { shelfOf, stories } from '@/stories/catalog';
import { spookyBooks } from '@/stories/spooky';

import { coversFor, guideAt, guideLine, tourSteps } from './steps';

describe('guideAt', () => {
  it.each([
    [5, 'luna'],
    [6, 'lumi'],
    [17, 'lumi'],
    [18, 'luna'],
    [23, 'luna'],
  ] as const)('at %i o’clock the guide is %s', (hour, guide) => {
    expect(guideAt(new Date(2026, 11, 19, hour, 30))).toBe(guide);
  });
});

describe('tourSteps', () => {
  it('visits every shelf that has books, and no empty one', () => {
    expect(new Set(tourSteps.flatMap((step) => step.shelves))).toEqual(
      new Set(stories.map(shelfOf)),
    );
  });

  it('shows one cover from each of a stop’s first shelves', () => {
    for (const step of tourSteps)
      expect(coversFor(step).map(shelfOf)).toEqual(step.shelves.slice(0, 3));
  });

  it('shows the next cover instead of a spooky one', () => {
    const step = tourSteps.find(({ shelves }) => shelves.length > 0)!;
    const [first] = coversFor(step);
    (spookyBooks as Set<string>).add(first!.id);
    const [next] = coversFor(step);
    (spookyBooks as Set<string>).delete(first!.id);
    expect(next).not.toBe(first);
    expect(shelfOf(next!)).toBe(shelfOf(first!));
  });
});

describe('guideLine', () => {
  it('fills in the child and the guide', () => {
    expect(guideLine(tourSteps[0]!, 'Mia', 'luna')).toMatch(/^Hi Mia! I’m Luna\./);
    expect(guideLine(tourSteps[0]!, '', 'lumi')).toMatch(/^Hi friend! I’m Lumi\./);
    expect(guideLine(tourSteps[0]!, 'Ben $&', 'lumi')).toMatch(/^Hi Ben \$&!/);
  });
});
