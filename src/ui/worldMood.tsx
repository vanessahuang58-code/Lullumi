import { createContext, use, useState, type ReactNode } from 'react';

import type { Mood } from '@/stories/catalog';

type WorldMood = readonly [mood: Mood | undefined, pick: (mood: Mood) => void];

const Picked = createContext<WorldMood | undefined>(undefined);

/** Holds the picked vibe, bedtime or daytime, for the home page's books and the world behind every page. */
export function WorldMoodProvider({ children }: { readonly children: ReactNode }) {
  const mood = useState<Mood>();
  return <Picked value={mood}>{children}</Picked>;
}

/** The picked vibe, none at first, and the way to pick one. */
export function useWorldMood(): WorldMood {
  const picked = use(Picked);
  if (!picked) throw new Error('useWorldMood needs a WorldMoodProvider above it');
  return picked;
}
