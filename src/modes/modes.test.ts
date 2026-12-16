import { describe, expect, it } from '@jest/globals';

import { ModeSettings, nightOf } from './settings';
import { timeOfDay } from './time';
import { clawPrizes, Treasure } from './treasure';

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

describe('Treasure', () => {
  it('reads nothing it does not understand as earned', () => {
    expect(Treasure.process({ stickers: ['story:a', 'bogus'] as never, stars: -2 })).toEqual({
      id: 'treasure',
      stickers: [],
      stars: 0,
      pagesRead: 0,
    });
  });
});

describe('clawPrizes', () => {
  it('fills the claw machine with prizes, and sometimes one rare sticker', () => {
    for (const roll of [0, 0.2, 0.5, 0.99]) {
      const prizes = clawPrizes(5, () => roll);
      expect(prizes).toHaveLength(5);
      for (const prize of prizes) expect(prize).toMatch(/^(prize|rare):./u);
      expect(prizes.filter((p) => p.startsWith('rare:')).length).toBe(roll < 0.3 ? 1 : 0);
    }
  });
});
