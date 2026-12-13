import birthdayCake from './birthday-cake-that-ran-away';
import cinderella from './cinderella';
import dinosaurHomework from './dinosaur-who-ate-the-homework';
import glowingForest from './forest-that-forgot-to-glow';
import pumpkinStreet from './haunted-house-pumpkin-street';
import lionAndMouse from './lion-and-mouse';
import fallingStars from './night-the-stars-fell-down';
import tortoiseAndHare from './tortoise-and-hare';
import type { AgeGroup, ReadingLevel, StarterStory } from './types';

export type { AgeGroup, ReadingLevel, StarterStory } from './types';

/** The starter stories a parent picks from, in shelf order; bonus classics last. */
export const starterStories: readonly StarterStory[] = [
  glowingForest,
  pumpkinStreet,
  dinosaurHomework,
  birthdayCake,
  fallingStars,
  tortoiseAndHare,
  lionAndMouse,
  cinderella,
];

export const ageGroups: readonly AgeGroup[] = ['2-3', '4-5', '6-7', '8-9'];

/** Each reading level and what the parent sees it called. */
export const readingLevels: Readonly<Record<ReadingLevel, string>> = {
  simple: 'Super simple',
  harder: 'Harder',
  challenging: 'More challenging',
};

/** The story's pages for one age and reading level, with the child's name in place. */
export function storyPages(
  story: StarterStory,
  age: AgeGroup,
  level: ReadingLevel,
  childName: string,
): readonly string[] {
  return story.text[age][level].map((page) => page.replaceAll('{name}', childName));
}
