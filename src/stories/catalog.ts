import { drawnCover, type Picture } from '@/reader/books';
import { paintedPages } from '@/reader/paintedPages';

import { onBothShelves } from './bothShelves';
import { library } from './library';
import { withName } from './starter/reading';
import { genres, type Genre } from './starter/types';

/** Night stories are slow and end with goodnight; day stories are playful. */
export type Mood = 'bedtime' | 'daytime';

export interface Story {
  readonly id: string;
  readonly title: string;
  readonly mood: Mood;
  /** The genre shelf it sits on; the first starter stories have none. */
  readonly genre?: Genre;
  readonly pages: number;
  /** Its first painted page, or its drawn cover until it is painted. */
  readonly cover: Picture;
  /** One line on what happens. */
  readonly blurb?: string;
}

/**
 * A story's blurb for the shelf, which is for grown-ups choosing, before a hero is named.
 * One that opens with "your child" still starts with a capital.
 */
export function shelfBlurb(blurb: string): string {
  const text = withName(blurb, 'your child');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * The stories on the shelf, every one ready to read: the painted books first,
 * then the starter library. The family's own stories are on their own row
 * (src/stories/MadeShelf.tsx).
 */
export const stories: readonly Story[] = [
  ...library.filter((entry) => paintedPages.has(entry.id)),
  ...library.filter((entry) => !paintedPages.has(entry.id)),
].map((entry) => {
  const pictures = paintedPages.get(entry.id);
  return {
    id: entry.id,
    title: entry.title,
    mood: entry.mood,
    ...(entry.genre ? { genre: entry.genre } : {}),
    pages: entry.pages,
    cover: pictures?.[0] ?? drawnCover(entry.id),
    blurb: shelfBlurb(entry.blurb),
  };
});

/** A shelf row: a genre's books, or the first stories, which have no genre. */
export type ShelfName = Genre | 'favorites';

/** What each shelf row is called, in shelf order. */
export const shelfNames: Readonly<Record<ShelfName, string>> = {
  favorites: 'Lullumi Favorites',
  ...genres,
};

/** Every shelf row, in shelf order. */
export const shelfList = Object.keys(shelfNames) as readonly ShelfName[];

/** The shelf a story sits on. */
export function shelfOf(story: Story): ShelfName {
  return story.genre ?? 'favorites';
}

interface MoodInfo {
  readonly label: string;
  readonly icon: string;
  /** How the home page offers this kind, as a feeling rather than a time of day. */
  readonly vibe: string;
  /** What this kind of story feels like, in one line. */
  readonly feel: string;
}

export const moods: Readonly<Record<Mood, MoodInfo>> = {
  bedtime: {
    label: 'Bedtime',
    icon: '🌙',
    vibe: 'Time for bed',
    feel: 'Slow and cozy, ending with goodnight.',
  },
  daytime: {
    label: 'Daytime',
    icon: '☀️',
    vibe: 'Time for adventure',
    feel: 'Playful adventures full of choices.',
  },
};

/** Every kind of story, in shelf order. */
export const moodList = Object.keys(moods) as readonly Mood[];

export function isMood(value: unknown): value is Mood {
  return typeof value === 'string' && Object.hasOwn(moods, value);
}

/** Every kind a story is offered as; some books are for the day and for bedtime. */
export function moodsOf(story: Pick<Story, 'id' | 'mood'>): readonly Mood[] {
  return onBothShelves.has(story.id) ? moodList : [story.mood];
}

/** The mood's icon and name, as shown on tags and filters. */
export function moodLabel(mood: Mood): string {
  return `${moods[mood].icon} ${moods[mood].label}`;
}
