import { describe, expect, it } from '@jest/globals';

import {
  FamilyProfile,
  ageGroupFor,
  ageGroupOn,
  ageOn,
  agreedToPromise,
  birthYears,
  needsSetup,
  promiseVersion,
  withConsent,
  type FamilyValues,
} from './profile';

describe('birthYears', () => {
  it('lists the years of children turning 2 to 9 this year, youngest first', () => {
    expect(birthYears(new Date(2026, 11, 17))).toEqual([
      2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017,
    ]);
  });
});

describe('ageOn', () => {
  const today = new Date(2026, 5, 15); // June
  it('counts a birthday earlier this year', () => {
    expect(ageOn(today, 3, 2021)).toBe(5);
  });
  it('counts the birthday month itself', () => {
    expect(ageOn(today, 6, 2021)).toBe(5);
  });
  it('waits for a birthday later this year', () => {
    expect(ageOn(today, 9, 2021)).toBe(4);
  });
});

describe('ageGroupFor', () => {
  it.each([
    [2, '2-3'],
    [3, '2-3'],
    [4, '4-5'],
    [5, '4-5'],
    [6, '6-7'],
    [7, '6-7'],
    [8, '8-9'],
  ] as const)('age %i reads %s stories', (age, group) => {
    expect(ageGroupFor(age)).toBe(group);
  });
});

describe('ageGroupOn', () => {
  it('reads the group from the birth month and year', () => {
    expect(ageGroupOn(new Date(2026, 5, 15), { birthMonth: 9, birthYear: 2022 })).toBe('2-3');
    expect(ageGroupOn(new Date(2026, 9, 15), { birthMonth: 9, birthYear: 2022 })).toBe('4-5');
  });
});

describe('FamilyProfile.process', () => {
  it('keeps good answers', () => {
    expect(
      FamilyProfile.process({
        name: 'Mia',
        birthMonth: 4,
        birthYear: 2021,
        goals: ['fun', 'bedtime'],
        consentedAt: '2026-12-19T20:00:00.000Z',
        consentVersion: '2026-12-19',
        done: true,
      }),
    ).toEqual({
      id: 'family',
      name: 'Mia',
      birthMonth: 4,
      birthYear: 2021,
      goals: ['fun', 'bedtime'],
      consentedAt: '2026-12-19T20:00:00.000Z',
      consentVersion: '2026-12-19',
      done: true,
    });
  });

  it('drops answers that do not fit', () => {
    expect(
      FamilyProfile.process({
        name: 7 as unknown as string,
        birthMonth: 13,
        birthYear: 2021.5,
        goals: ['fun', 'nope'] as unknown as FamilyProfile['goals'],
      }),
    ).toEqual({
      id: 'family',
      name: '',
      birthMonth: 0,
      birthYear: 0,
      goals: ['fun'],
      consentedAt: '',
      consentVersion: '',
      done: false,
    });
  });
});

describe('consent to the privacy promise', () => {
  const family: FamilyValues = {
    name: 'Mia',
    birthMonth: 4,
    birthYear: 2021,
    goals: ['fun'],
    consentedAt: '',
    consentVersion: '',
  };
  const first = new Date('2026-12-19T20:00:00.000Z');
  const later = new Date('2026-12-20T09:00:00.000Z');

  it('records when the grown-up agrees, and to which version', () => {
    const agreed = withConsent(family, first);
    expect(agreed.consentedAt).toBe(first.toISOString());
    expect(agreed.consentVersion).toBe(promiseVersion);
    expect(agreedToPromise(agreed)).toBe(true);
  });

  it('keeps the first time when the same version is agreed again', () => {
    expect(withConsent(withConsent(family, first), later).consentedAt).toBe(first.toISOString());
  });

  it('asks again when the promise has a newer version', () => {
    const old = { ...family, consentedAt: first.toISOString(), consentVersion: '2000-01-01' };
    expect(agreedToPromise(old)).toBe(false);
    expect(withConsent(old, later)).toMatchObject({
      consentedAt: later.toISOString(),
      consentVersion: promiseVersion,
    });
  });

  it('sends families back to setup until they agree to this version', () => {
    expect(needsSetup({ done: false, consentVersion: promiseVersion })).toBe(true);
    expect(needsSetup({ done: true, consentVersion: '' })).toBe(true);
    expect(needsSetup({ done: true, consentVersion: promiseVersion })).toBe(false);
  });

  it('drops a consent without a real time or version', () => {
    expect(
      FamilyProfile.process({ consentedAt: 'soon', consentVersion: promiseVersion }),
    ).toMatchObject({ consentedAt: '', consentVersion: '' });
    expect(
      FamilyProfile.process({
        consentedAt: '2026-12-19T20:00:00.000Z',
        consentVersion: 3 as unknown as string,
      }),
    ).toMatchObject({ consentedAt: '', consentVersion: '' });
    expect(
      FamilyProfile.process({ consentedAt: '2026-12-19T20:00:00.000Z', consentVersion: '' }),
    ).toMatchObject({ consentedAt: '', consentVersion: '' });
  });
});
