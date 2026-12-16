import { useCache, useFetch } from '@data-client/react';
import { useEffect, useState } from 'react';

import { useHydrated } from '@/ui/useHydrated';

import { getModeSettings, type ModeSettings } from './settings';
import { timeOfDay, type TimeOfDay } from './time';

/** The time now, refreshed every minute so Auto turns to Night on time. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

/**
 * Day or Night right now, without waiting: Day until the saved settings are
 * read. The web's pre-rendered first paint is always Day, so the first client
 * render matches it.
 */
export function useTimeOfDay(): {
  readonly mode: TimeOfDay;
  readonly settings: ModeSettings | undefined;
} {
  const hydrated = useHydrated();
  useFetch(getModeSettings, ...(hydrated ? [] : ([null] as const)));
  const settings = useCache(getModeSettings, ...(hydrated ? [] : ([null] as const)));
  const now = useNow();
  return { mode: settings ? timeOfDay(settings.choice, now) : 'day', settings };
}
