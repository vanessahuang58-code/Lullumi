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
  ['always Night', { choice: 'night' }, undefined],
  ['always Day', { choice: 'day' }, undefined],
])('knows Night like the app does with %s', async (_, modes, family) => {
  if (modes) save('mode-settings', modes);
  if (family) save('family', family);
  for (const hour of [0, 5, 6, 7, 12, 16, 17, 18, 19, 20, 23]) {
    jest.setSystemTime(new Date(2026, 11, 30, hour, 15));
    root.className = '';
    // The page runs it as a script of its own.
    (0, eval)(markNight);
    const settings = await getModeSettings.fetch();
    const { choice = 'auto' } = settings as { choice?: 'auto' | 'day' | 'night' };
    const night = timeOfDay(choice, new Date(), settings) === 'night';
    expect([hour, root.classList.contains(openedAtNight)]).toEqual([hour, night]);
  }
});
