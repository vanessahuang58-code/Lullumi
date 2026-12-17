import { findBlocked } from '@/safety/blockedWords';

/**
 * Every piece of text in a story (title, pages at every age and level,
 * choices), found by walking all of it, so a field added later is never
 * skipped by the blocked-words check.
 */
export function storyText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(storyText);
  return [];
}

/** The blocked words and phrases anywhere in a story or story part. */
export function blockedIn(value: unknown): readonly string[] {
  return findBlocked(storyText(value).join('\n'));
}
