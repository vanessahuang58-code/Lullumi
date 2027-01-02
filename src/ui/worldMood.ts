import { Entity } from '@data-client/endpoint';
import { useController, useQuery } from '@data-client/react';

import type { Mood } from '@/stories/catalog';

/**
 * The vibe picked on the home page: its books, the world behind every page, and
 * Day or Night for this visit (`useTimeOfDay`). Not saved, so a child's tap
 * never changes what a grown-up set: each visit starts unpicked.
 */
class WorldMood extends Entity {
  readonly id = 'world';
  readonly mood: Mood | undefined = undefined;

  static override key = 'WorldMood';
}

const world = { id: 'world' } as const;

/** The picked vibe, none at first, and the way to pick one or let go of it. */
export function useWorldMood(): readonly [
  mood: Mood | undefined,
  pick: (mood: Mood | undefined) => void,
] {
  const ctrl = useController();
  const picked = useQuery(WorldMood, world);
  return [picked?.mood, (mood) => void ctrl.set(WorldMood, world, { ...world, mood })];
}
