import { afterEach, describe, expect, it } from '@jest/globals';

import {
  FamilyProfile,
  ageOn,
  agreedToPromise,
  birthYears,
  likelyGrade,
  getFamilyProfile,
  needsSetup,
  saveConsent,
  saveFamilyProfile,
  withConsent,
  type FamilyValues,
} from './profile';
import { forget } from '@/storage/device';

import { promiseVersion } from './promise';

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

describe('likelyGrade', () => {
  const december = new Date(2026, 11, 19);
  it.each([
    [8, 2021, 'K'], // 5 on September 1
    [10, 2021, 'pre'], // still 4 on September 1
    [9, 2021, 'K'],
    [3, 2020, '1'],
    [1, 2024, 'pre'],
    [1, 2017, '4'],
  ] as const)('born %i/%i is in %s', (birthMonth, birthYear, grade) => {
    expect(likelyGrade(december, { birthMonth, birthYear })).toBe(grade);
  });

  it('counts the school year that started last September until August', () => {
    const june = new Date(2027, 5, 1);
    const august = new Date(2027, 7, 1);
    expect(likelyGrade(june, { birthMonth: 8, birthYear: 2021 })).toBe('K');
    expect(likelyGrade(august, { birthMonth: 8, birthYear: 2021 })).toBe('1');
  });

  it('stops at 5th grade', () => {
    expect(likelyGrade(december, { birthMonth: 1, birthYear: 2010 })).toBe('5');
  });
});

describe('FamilyProfile.process', () => {
  it('keeps good answers', () => {
    expect(
      FamilyProfile.process({
        birthMonth: 4,
        birthYear: 2021,
        goals: ['fun', 'bedtime'],
        consentedAt: '2026-12-19T20:00:00.000Z',
        consentVersion: '2026-12-19',
        done: true,
      }),
    ).toEqual({
      id: 'family',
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
        birthMonth: 13,
        birthYear: 2021.5,
        goals: ['fun', 'nope'] as unknown as FamilyProfile['goals'],
      }),
    ).toEqual({
      id: 'family',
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

describe('saveConsent', () => {
  const ok = { consentedAt: '2026-12-27T00:00:00.000Z', consentVersion: promiseVersion };
  afterEach(() => forget('family'));

  it('keeps the OK while setup is still unfinished', async () => {
    await saveConsent(ok);
    const saved = FamilyProfile.fromJS({ ...(await getFamilyProfile()), id: 'family' });
    expect(agreedToPromise(saved)).toBe(true);
    expect(needsSetup(saved)).toBe(true);
  });

  it('leaves a finished family’s answers as they were', async () => {
    const family = {
      birthMonth: 3,
      birthYear: 2021,
      goals: [],
      consentedAt: '',
      consentVersion: '',
    };
    await saveFamilyProfile(family);
    await saveConsent(ok);
    expect(await getFamilyProfile()).toMatchObject({ ...family, ...ok, done: true });
  });
});
