import { beforeEach, describe, expect, it } from '@jest/globals';

import { save } from '@/storage/device';

import { finishNightStory, getTonight, ModeSettings, nightOf, sleepTonight } from './settings';
import { clockHour, timeOfDay } from './time';

describe('timeOfDay', () => {
  const at = (hour: number) => new Date(2026, 11, 16, hour, 30);

  it('follows the clock on Auto: Night from 7 pm until 6 am', () => {
    expect(timeOfDay('auto', at(18))).toBe('day');
    expect(timeOfDay('auto', at(19))).toBe('night');
    expect(timeOfDay('auto', at(2))).toBe('night');
    expect(timeOfDay('auto', at(6))).toBe('day');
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
    expect([0, 6, 12, 19].map(clockHour)).toEqual(['12 am', '6 am', '12 pm', '7 pm']);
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
