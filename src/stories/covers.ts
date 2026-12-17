import firefly from '@/assets/art/firefly-forest.svg';
import jadeRabbit from '@/assets/art/jade-rabbit.svg';
import lanterns from '@/assets/art/moonlit-lantern-path.svg';
import kite from '@/assets/art/rainbow-kite.svg';
import sleepyStar from '@/assets/art/sleepy-star.svg';
import whale from '@/assets/art/star-whale.svg';

import type { Genre, StarterStory } from './starter/types';

/**
 * The soft scene a genre's books wear until their own pages are painted, so a
 * shelf row reads as one kind of story at a glance.
 */
const genreScenes: Readonly<Record<Genre, number>> = {
  funny: kite,
  sleepy: sleepyStar,
  magic: whale,
  fairytales: jadeRabbit,
  sparkle: firefly,
  adventure: lanterns,
  heroes: kite,
  robots: lanterns,
  feelings: firefly,
  seasons: jadeRabbit,
  cultures: lanterns,
  learn: whale,
};

/** The scene for a story with no painted pages: its genre's, else its mood's. */
export function placeholderScene(story: StarterStory): number {
  if (story.genre) return genreScenes[story.genre];
  return story.mood === 'bedtime' ? sleepyStar : kite;
}

/**
 * A picture sticker for a story with no painted cover: the first answer's
 * icon from its first choice moment, which names something from the story.
 */
export function placeholderSticker(story: StarterStory): string {
  return story.choices?.[0]?.options[0]?.icon ?? '✨';
}
