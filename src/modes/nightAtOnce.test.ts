import { afterEach, beforeEach, expect, it, jest } from '@jest/globals';

import { save } from '@/storage/device';

import { markNight, openedAtNight } from './nightAtOnce';
import { getModeSettings } from './settings';
import { timeOfDay } from './time';

const root = document.documentElement;

beforeEach(() => {
  localStorage.clear();
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
  root.className = '';
});

const child = (age: number) => ({ birthMonth: 12, birthYear: 2026 - age });

it.each([
  ['nothing saved', undefined, undefined],
  ['a child of 4', undefined, child(4)],
  ['a child of 5', undefined, child(5)],
  ['hours a grown-up set', { nightFrom: 19.5, dayFrom: 7 }, child(4)],
  ['a later weekend night', { nightFrom: 18, weekendNightFrom: 20 }, undefined],
  ['an earlier weekend night', { weekendNightFrom: 17 }, undefined],
  ['no weekend night', { nightFrom: 19, weekendNightFrom: null }, child(4)],
  ['always Night', { choice: 'night' }, undefined],
  ['always Day', { choice: 'day' }, undefined],
])('knows Night like the app does with %s', async (_, modes, family) => {
  if (modes) save('mode-settings', modes);
  if (family) save('family', family);
  // A Wednesday, a Friday, a Saturday and a Sunday.
  const moments = [30, 25, 26, 27].flatMap((day) =>
    [0, 5, 6, 7, 12, 16, 17, 18, 19, 20, 23].map((hour) => new Date(2026, 11, day, hour, 15)),
  );
  for (const moment of moments) {
    jest.setSystemTime(moment);
    root.className = '';
    // The page runs it as a script of its own.
    (0, eval)(markNight);
    const settings = await getModeSettings.fetch();
    const { choice = 'auto' } = settings as { choice?: 'auto' | 'day' | 'night' };
    const night = timeOfDay(choice, new Date(), settings) === 'night';
    expect([moment, root.classList.contains(openedAtNight)]).toEqual([moment, night]);
  }
});
