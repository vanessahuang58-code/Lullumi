import { beforeEach, describe, expect, it } from '@jest/globals';

import { forget } from '@/storage/device';

import { countVisit, daysVisited, savedVisits, Visits } from './visits';

describe('countVisit', () => {
  beforeEach(() => forget('visits'));

  it('counts each day once, and keeps the count through missed days', async () => {
    const counts: number[] = [];
    for (const on of ['2027-1-30', '2027-1-31', '2027-1-31', '2027-2-9'])
      counts.push((await countVisit({ on })).days);
    expect(counts).toEqual([1, 2, 2, 3]);
    // The clock goes back a day, as on a trip west.
    await countVisit({ on: '2027-2-8' });
    expect(savedVisits()).toEqual({ day: '2027-2-9', days: 3 });
  });
});

describe('daysVisited', () => {
  it('counts today before the visit is saved', () => {
    expect(daysVisited({ day: '2027-1-4', days: 4 }, '2027-1-4')).toBe(4);
    expect(daysVisited({ day: '2027-1-4', days: 4 }, '2027-1-5')).toBe(5);
    expect(daysVisited({ day: '', days: 0 }, '2027-1-6')).toBe(1);
  });
});

describe('Visits', () => {
  it('starts over when what is saved can’t be read', () => {
    expect(Visits.process({ day: 4, days: 'x' } as object)).toMatchObject({ day: '', days: 0 });
  });
});
