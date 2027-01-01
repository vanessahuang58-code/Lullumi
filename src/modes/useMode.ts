import { useCache, useFetch } from '@data-client/react';
import { useEffect, useEffectEvent, useState } from 'react';
import { AppState } from 'react-native';

import type { Mood } from '@/stories/catalog';
import { useHydrated } from '@/ui/useHydrated';
import { useWorldMood } from '@/ui/worldMood';

import { getModeSettings, type ModeChoice, type ModeSettings } from './settings';
import { timeOfDay, usualHours, type DayHours, type TimeOfDay } from './time';

/**
 * Something read off the clock, read again every minute and when the app is back in front, as a
 * phone stops its timers while it is away. It re-renders only
 * when what it reads changes, such as Auto turning to Night. It is also read
 * again at once when `by`, the settings it goes by, changes.
 */
export function useClock<T extends string>(read: (now: Date) => T, by = ''): T {
  const readNow = () => ({ by, value: read(new Date()) });
  const [last, setLast] = useState(readNow);
  // Before anything shows, so nothing is read by the old settings.
  if (last.by !== by) setLast(readNow);
  const reread = useEffectEvent(() => {
    const next = readNow();
    if (next.value !== last.value) setLast(next);
  });
  useEffect(() => {
    const soon = setTimeout(reread, 0);
    const timer = setInterval(reread, 60_000);
    const watching = AppState.addEventListener('change', reread);
    return () => {
      clearTimeout(soon);
      clearInterval(timer);
      watching.remove();
    };
  }, [by]);
  return last.value;
}

/** The grown-up's settings, or nothing until they are read; the web's pre-rendered first paint has none. */
function useSavedModes(): ModeSettings | undefined {
  const args = useHydrated() ? ([] as const) : ([null] as const);
  useFetch(getModeSettings, ...args);
  return useCache(getModeSettings, ...args);
}

/** Day or Night for a grown-up's choice right now: Auto follows the clock and the family's hours. */
export function useModeOf(): (choice: ModeChoice) => TimeOfDay {
  const { nightFrom, dayFrom, weekendNightFrom }: DayHours = useSavedModes() ?? usualHours;
  const auto = useClock(
    (now) => timeOfDay('auto', now, { nightFrom, dayFrom, weekendNightFrom }),
    `${nightFrom} ${dayFrom} ${weekendNightFrom}`,
  );
  return (choice) => (choice === 'auto' ? auto : choice);
}

/** The time of day each vibe on the home page turns the app to. */
export const timeForMood: Readonly<Record<Mood, TimeOfDay>> = {
  bedtime: 'night',
  daytime: 'day',
};

/** The books that are awake at each time of day. */
export const moodAt: Readonly<Record<TimeOfDay, Mood>> = { night: 'bedtime', day: 'daytime' };

/** Lets go of the vibe picked this visit when evening or morning comes, so Auto still turns. */
export function useMoodUntilTheClockTurns() {
  const [, pick] = useWorldMood();
  const letGo = useEffectEvent(() => pick(undefined));
  const auto = useModeOf()('auto');
  // Runs again only when the clock turns; the first run finds nothing picked.
  useEffect(() => letGo(), [auto]);
}

/**
 * Day or Night right now, without waiting: the vibe picked on the home page
 * this visit, or else the grown-up's choice. Day until the saved settings are
 * read. The web's pre-rendered first paint is always Day, so the first client
 * render matches it.
 */
export function useTimeOfDay(): {
  readonly mode: TimeOfDay;
  readonly settings: ModeSettings | undefined;
} {
  const settings = useSavedModes();
  const modeOf = useModeOf();
  const [mood] = useWorldMood();
  if (!settings) return { mode: 'day', settings };
  return { mode: mood ? timeForMood[mood] : modeOf(settings.choice), settings };
}
