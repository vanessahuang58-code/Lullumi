import { describe, expect, it } from '@jest/globals';

import { shelfList } from '@/stories/catalog';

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
  it('only names shelves the library has', () => {
    for (const step of tourSteps)
      for (const shelf of step.shelves) expect(shelfList).toContain(shelf);
  });

  it('shows covers for every stop that names shelves', () => {
    for (const step of tourSteps) expect(coversFor(step)).toHaveLength(step.shelves.length ? 3 : 0);
  });
});

describe('guideLine', () => {
  it('fills in the child and the guide', () => {
    expect(guideLine(tourSteps[0]!, 'Mia', 'luna')).toMatch(/^Hi Mia! I’m Luna\./);
    expect(guideLine(tourSteps[0]!, '', 'lumi')).toMatch(/^Hi friend! I’m Lumi\./);
  });
});
