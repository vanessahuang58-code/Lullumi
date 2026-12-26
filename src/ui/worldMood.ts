import { Entity } from '@data-client/endpoint';
import { useController, useQuery } from '@data-client/react';

import type { Mood } from '@/stories/catalog';

/** The picked vibe, for the home page's books and the world behind every page. Not saved: each visit starts unpicked. */
class WorldMood extends Entity {
  readonly id = 'world';
  readonly mood!: Mood;

  static override key = 'WorldMood';
}

const world = { id: 'world' } as const;

/** The picked vibe, none at first, and the way to pick one. */
export function useWorldMood(): readonly [mood: Mood | undefined, pick: (mood: Mood) => void] {
  const ctrl = useController();
  const picked = useQuery(WorldMood, world);
  return [picked?.mood, (mood) => void ctrl.set(WorldMood, world, { ...world, mood })];
}
