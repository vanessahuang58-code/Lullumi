import firefly from '@/assets/art/firefly-forest.svg';
import jadeRabbit from '@/assets/art/jade-rabbit.svg';
import lanterns from '@/assets/art/moonlit-lantern-path.svg';
import kite from '@/assets/art/rainbow-kite.svg';
import sleepyStar from '@/assets/art/sleepy-star.svg';
import whale from '@/assets/art/star-whale.svg';

/** Night stories are slow and end with goodnight; day stories are playful. */
export type Mood = 'bedtime' | 'daytime';

export interface Story {
  readonly id: string;
  readonly title: string;
  /** One line a parent reads to choose. */
  readonly blurb: string;
  readonly mood: Mood;
  readonly pages: number;
  /** Painted by `scripts/story-art.mjs`. */
  readonly cover: number;
}

/**
 * The stories on the shelf. Until the story maker saves the family's own
 * stories, the shelf holds Lullumi's hand-written starter stories.
 */
export const stories: readonly Story[] = [
  {
    id: 'sleepy-star',
    title: 'The Sleepy Little Star',
    blurb: 'A tired star looks for the softest cloud to sleep on.',
    mood: 'bedtime',
    pages: 8,
    cover: sleepyStar,
  },
  {
    id: 'moonlit-lantern-path',
    title: 'The Moonlit Lantern Path',
    blurb: 'Follow the glowing lanterns home under a big round moon.',
    mood: 'bedtime',
    pages: 8,
    cover: lanterns,
  },
  {
    id: 'rainbow-kite',
    title: 'The Rainbow Kite',
    blurb: 'A kite that flies to the end of the rainbow, and back.',
    mood: 'daytime',
    pages: 8,
    cover: kite,
  },
  {
    id: 'jade-rabbit',
    title: "The Jade Rabbit's Moon Garden",
    blurb: 'Visit the gentle rabbit who tends a garden on the moon.',
    mood: 'bedtime',
    pages: 8,
    cover: jadeRabbit,
  },
  {
    id: 'firefly-forest',
    title: 'Picnic in Firefly Forest',
    blurb: 'Share a picnic with friendly fireflies at golden hour.',
    mood: 'daytime',
    pages: 8,
    cover: firefly,
  },
  {
    id: 'star-whale',
    title: 'The Whale Who Swam in the Stars',
    blurb: 'Ride a kind whale across a sea of sparkling stars.',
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

export function isMood(value: unknown): value is Mood {
  return typeof value === 'string' && Object.hasOwn(moods, value);
}

/** The mood's icon and name, as shown on tags and filters. */
export function moodLabel(mood: Mood): string {
  return `${moods[mood].icon} ${moods[mood].label}`;
}
