import firefly from '@/assets/art/firefly-forest.svg';
import jadeRabbit from '@/assets/art/jade-rabbit.svg';
import lanterns from '@/assets/art/moonlit-lantern-path.svg';
import kite from '@/assets/art/rainbow-kite.svg';
import sleepyStar from '@/assets/art/sleepy-star.svg';
import whale from '@/assets/art/star-whale.svg';
import { books } from '@/reader/books';

/** Night stories are slow and end with goodnight; day stories are playful. */
export type Mood = 'bedtime' | 'daytime';

export interface Story {
  readonly id: string;
  readonly title: string;
  readonly mood: Mood;
  readonly pages: number;
  /** Painted by `scripts/story-art.mjs`, or a book's first page. */
  readonly cover: number;
  /** One line on what happens, for a book that can be opened and read. */
  readonly blurb?: string;
  /** Whether the book opens in the reader; the others are placeholders until written. */
  readonly readable?: boolean;
}

/**
 * The stories on the shelf. Until the story maker saves the family's own
 * stories, the shelf holds Lullumi's hand-written starter stories.
 */
export const stories: readonly Story[] = [
  ...books.map(({ story, pictures }) => ({
    id: story.id,
    title: story.title,
    mood: story.mood,
    pages: pictures.length,
    cover: pictures[0]!,
    blurb: story.blurb,
    readable: true,
  })),
  {
    id: 'sleepy-star',
    title: 'The Sleepy Little Star',
    mood: 'bedtime',
    pages: 8,
    cover: sleepyStar,
  },
  {
    id: 'moonlit-lantern-path',
    title: 'The Moonlit Lantern Path',
    mood: 'bedtime',
    pages: 8,
    cover: lanterns,
  },
  {
    id: 'rainbow-kite',
    title: 'The Rainbow Kite',
    mood: 'daytime',
    pages: 8,
    cover: kite,
  },
  {
    id: 'jade-rabbit',
    title: "The Jade Rabbit's Moon Garden",
    mood: 'bedtime',
    pages: 8,
    cover: jadeRabbit,
  },
  {
    id: 'firefly-forest',
    title: 'Picnic in Firefly Forest',
    mood: 'daytime',
    pages: 8,
    cover: firefly,
  },
  {
    id: 'star-whale',
    title: 'The Whale Who Swam in the Stars',
    mood: 'bedtime',
    pages: 8,
    cover: whale,
  },
];

interface MoodInfo {
  readonly label: string;
  readonly icon: string;
  /** What this kind of story feels like, in one line. */
  readonly feel: string;
  /** A cover that shows the kind at a glance. */
  readonly cover: number;
}

export const moods: Readonly<Record<Mood, MoodInfo>> = {
  bedtime: {
    label: 'Bedtime',
    icon: '🌙',
    feel: 'Slow and cozy, ending with goodnight.',
    cover: sleepyStar,
  },
  daytime: {
    label: 'Daytime',
    icon: '☀️',
    feel: 'Playful adventures full of choices.',
    cover: kite,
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
