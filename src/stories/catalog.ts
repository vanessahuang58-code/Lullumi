import { drawnCover, paintedById } from '@/reader/books';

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
  readonly cover: number;
  /** One line on what happens. */
  readonly blurb?: string;
}

/** Uppercases the first letter, so a blurb that opens with "your child" starts a sentence. */
function capitalizeFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const shelfEntry = new Map(library.map((entry) => [entry.id, entry]));

function paintedEntry(id: string) {
  const entry = shelfEntry.get(id);
  if (!entry) throw new Error(`Painted book ${id} is not in src/stories/library.ts`);
  return entry;
}

/**
 * The stories on the shelf, every one ready to read: the painted books first,
 * then the starter library. Until the story maker saves the family's own
 * stories, the shelf holds Lullumi's hand-written starter stories.
 */
export const stories: readonly Story[] = [
  // Painted books first, in their own order.
  ...[...paintedById.keys()].map(paintedEntry),
  ...library.filter((entry) => !paintedById.has(entry.id)),
].map((entry) => {
  const pictures = paintedById.get(entry.id)?.pictures;
  return {
    id: entry.id,
    title: entry.title,
    mood: entry.mood,
    ...(entry.genre ? { genre: entry.genre } : {}),
    pages: pictures?.length ?? entry.pages,
    cover: pictures?.[0] ?? drawnCover(entry.id),
    // The shelf is for grown-ups choosing, before a hero is named.
    blurb: capitalizeFirst(withName(entry.blurb, 'your child')),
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

/** The mood's icon and name, as shown on tags and filters. */
export function moodLabel(mood: Mood): string {
  return `${moods[mood].icon} ${moods[mood].label}`;
}
