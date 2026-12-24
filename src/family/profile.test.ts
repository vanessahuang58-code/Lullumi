import { describe, expect, it } from '@jest/globals';

import { FamilyProfile, ageOn, birthYears, likelyGrade } from './profile';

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
        done: true,
      }),
    ).toEqual({
      id: 'family',
      birthMonth: 4,
      birthYear: 2021,
      goals: ['fun', 'bedtime'],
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
    ).toEqual({ id: 'family', birthMonth: 0, birthYear: 0, goals: ['fun'], done: false });
  });
});
