import { useCache, useFetch } from '@data-client/react';
import { useEffect, useEffectEvent, useState } from 'react';

import type { Mood } from '@/stories/catalog';
import { useHydrated } from '@/ui/useHydrated';
import { useWorldMood } from '@/ui/worldMood';

import { getModeSettings, type ModeChoice, type ModeSettings } from './settings';
import { timeOfDay, usualHours, type TimeOfDay } from './time';

/**
 * Something read off the clock, read again every minute. It re-renders only
 * when what it reads changes, such as Auto turning to Night. New settings to
 * read it by count in the same render; `by` names them, so the time is read
 * again then too.
 */
export function useClock<T extends string>(read: (now: Date) => T, by = ''): T {
  const [now, setNow] = useState(() => new Date());
  const reread = useEffectEvent(() => {
    const later = new Date();
    if (read(later) !== read(now)) setNow(later);
  });
  useEffect(() => {
    const soon = setTimeout(reread, 0);
    const timer = setInterval(reread, 60_000);
    return () => {
      clearTimeout(soon);
      clearInterval(timer);
    };
  }, [by]);
  return read(now);
}

/** The grown-up's settings, or nothing until they are read; the web's pre-rendered first paint has none. */
function useSavedModes(): ModeSettings | undefined {
  const args = useHydrated() ? ([] as const) : ([null] as const);
  useFetch(getModeSettings, ...args);
  return useCache(getModeSettings, ...args);
}

/** Day or Night for a grown-up's choice right now: Auto follows the clock and the family's hours. */
export function useModeOf(): (choice: ModeChoice) => TimeOfDay {
  const { nightFrom, dayFrom } = useSavedModes() ?? usualHours;
  const auto = useClock(
    (now) => timeOfDay('auto', now, { nightFrom, dayFrom }),
    `${nightFrom} ${dayFrom}`,
  );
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
  const settings = useSavedModes();
  const modeOf = useModeOf();
  const [mood] = useWorldMood();
  if (!settings) return { mode: 'day', settings };
  return { mode: mood ? timeForMood[mood] : modeOf(settings.choice), settings };
}
