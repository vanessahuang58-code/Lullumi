import { useCache, useFetch } from '@data-client/react';
import { useEffect, useEffectEvent, useState } from 'react';

import type { Mood } from '@/stories/catalog';
import { useHydrated } from '@/ui/useHydrated';
import { useWorldMood } from '@/ui/worldMood';

import { getModeSettings, type ModeChoice, type ModeSettings } from './settings';
import { timeOfDay, type TimeOfDay } from './time';

/**
 * Something read off the clock, read again every minute. It re-renders only
 * when what it reads changes, such as Auto turning to Night.
 */
export function useClock<T extends string>(read: (now: Date) => T): T {
  const [value, setValue] = useState(() => read(new Date()));
  const reread = useEffectEvent(() => setValue(read(new Date())));
  useEffect(() => {
    const timer = setInterval(reread, 60_000);
    return () => clearInterval(timer);
  }, []);
  return value;
}

/** Day or Night for a grown-up's choice right now: Auto follows the clock. */
export function useModeOf(): (choice: ModeChoice) => TimeOfDay {
  const auto = useClock((now) => timeOfDay('auto', now));
  return (choice) => (choice === 'auto' ? auto : choice);
}

/** The time of day each vibe on the home page turns the app to. */
export const timeForMood: Readonly<Record<Mood, TimeOfDay>> = {
  bedtime: 'night',
  daytime: 'day',
};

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
  const hydrated = useHydrated();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getModeSettings, ...args);
  const settings = useCache(getModeSettings, ...args);
  const modeOf = useModeOf();
  const [mood] = useWorldMood();
  if (!settings) return { mode: 'day', settings };
  return { mode: mood ? timeForMood[mood] : modeOf(settings.choice), settings };
}
