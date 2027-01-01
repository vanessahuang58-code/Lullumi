import { beforeEach, describe, expect, it } from '@jest/globals';

import { save } from '@/storage/device';

import {
  finishNightStory,
  getModeSettings,
  getTonight,
  ModeSettings,
  nightOf,
  saveModeSettings,
  sleepTonight,
} from './settings';
import { clockHour, timeOfDay } from './time';

describe('timeOfDay', () => {
  const at = (hour: number) => new Date(2026, 11, 16, hour, 30);

  it('follows the clock on Auto: Night from 6 pm until 6 am', () => {
    expect(timeOfDay('auto', at(17))).toBe('day');
    expect(timeOfDay('auto', at(18))).toBe('night');
    expect(timeOfDay('auto', at(2))).toBe('night');
    expect(timeOfDay('auto', at(6))).toBe('day');
  });

  it('goes by the hours a grown-up set', () => {
    const early = { nightFrom: 18.5, dayFrom: 7 };
    expect(timeOfDay('auto', at(17), early)).toBe('day');
    expect(timeOfDay('auto', at(18), early)).toBe('night');
    expect(timeOfDay('auto', at(6), early)).toBe('night');
    expect(timeOfDay('auto', at(7), early)).toBe('day');
  });

  it('starts later on Friday and Saturday nights when a grown-up says so', () => {
    const hours = { nightFrom: 18, dayFrom: 6, weekendNightFrom: 20 };
    // December 18, 2026 is a Friday.
    const nights = [17, 18, 19, 20].map((date) =>
      timeOfDay('auto', new Date(2026, 11, date, 19), hours),
    );
    expect(nights).toEqual(['night', 'day', 'day', 'night']);
    expect(timeOfDay('auto', new Date(2026, 11, 18, 20), hours)).toBe('night');
    expect(timeOfDay('auto', new Date(2026, 11, 19, 2), hours)).toBe('night');
  });

  it('keeps what a grown-up picked', () => {
    expect(timeOfDay('night', at(10))).toBe('night');
    expect(timeOfDay('day', at(22))).toBe('day');
  });
});

describe('nightOf', () => {
  it('counts the small hours as the night before', () => {
    expect(nightOf(new Date(2026, 11, 17, 1, 30))).toBe(nightOf(new Date(2026, 11, 16, 20)));
    expect(nightOf(new Date(2026, 11, 17, 20))).not.toBe(nightOf(new Date(2026, 11, 16, 20)));
  });

  it('keeps a Night-all-day morning and afternoon in the same night', () => {
    expect(nightOf(new Date(2026, 11, 17, 11, 30))).toBe(nightOf(new Date(2026, 11, 17, 13)));
  });
});

describe('clockHour', () => {
  it('says hours the way people do', () => {
    expect([0, 6, 12, 19, 19.5].map(clockHour)).toEqual([
      '12 am',
      '6 am',
      '12 pm',
      '7 pm',
      '7:30 pm',
    ]);
  });
});

describe('tonight', () => {
  beforeEach(() => {
    save('tonight', {});
  });

  it('starts each night with no stories finished', async () => {
    await finishNightStory.fetch({ night: '2026-12-16' });
    expect((await getTonight.fetch({ night: '2026-12-16' })).finished).toBe(1);
    expect((await getTonight.fetch({ night: '2026-12-17' })).finished).toBe(0);
  });

  it('keeps a sleepy child’s goodnight until the next night', async () => {
    await finishNightStory.fetch({ night: '2026-12-20' });
    await sleepTonight.fetch({ night: '2026-12-20' });
    await finishNightStory.fetch({ night: '2026-12-20' });
    expect(await getTonight.fetch({ night: '2026-12-20' })).toMatchObject({
      finished: 2,
      sleepy: true,
    });
    expect((await getTonight.fetch({ night: '2026-12-21' })).sleepy).toBe(false);
  });
});

describe('when Night starts', () => {
  const bornYearsAgo = (years: number) => {
    const now = new Date();
    save('family', { birthMonth: now.getMonth() + 1, birthYear: now.getFullYear() - years });
  };
  beforeEach(() => {
    save('family', {});
    save('mode-settings', {});
  });

  it.each([
    [3, 17],
    [4, 17],
    [5, 18],
    [8, 18],
  ])('for a child of %i it is %i o’clock', async (age, nightFrom) => {
    bornYearsAgo(age);
    expect(await getModeSettings.fetch()).toMatchObject({ nightFrom, dayFrom: 6 });
  });

  it('is 6 pm while no birthday is known', async () => {
    expect(await getModeSettings.fetch()).toMatchObject({ nightFrom: 18 });
  });

  it('stays where a grown-up put it, and other settings leave it on the child’s age', async () => {
    bornYearsAgo(4);
    expect(await saveModeSettings.fetch({ music: false })).toMatchObject({ nightFrom: 17 });
    await saveModeSettings.fetch({ nightFrom: 19.5 });
    bornYearsAgo(5);
    expect(await getModeSettings.fetch()).toMatchObject({ nightFrom: 19.5, music: false });
  });
});

describe('ModeSettings', () => {
  it('keeps known values and drops the rest', () => {
    expect(
      ModeSettings.process({
        choice: 'night',
        storiesPerNight: 9,
        nightInteraction: 'loud' as never,
        warmLight: true,
      }),
    ).toEqual({ id: 'modes', choice: 'night', warmLight: true });
  });
});
