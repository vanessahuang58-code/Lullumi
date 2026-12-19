// How a story's words are picked and read, kept apart from the stories
// themselves so the shelf and reader can use them without loading every book.
import type { AgeGroup, ReadingLevel, StarterStory } from './types';

/** Each age group and what the parent sees it called, youngest first. */
export const ageGroupLabels: Readonly<Record<AgeGroup, string>> = {
  '2-3': 'Ages 2-3',
  '4-5': 'Ages 4-5',
  '6-7': 'Ages 6-7',
  '8-9': 'Ages 8-9',
};

export const ageGroups = Object.keys(ageGroupLabels) as readonly AgeGroup[];

/** Each reading level and what the parent sees it called. */
export const readingLevels: Readonly<Record<ReadingLevel, string>> = {
  simple: 'Super simple',
  harder: 'Harder',
  challenging: 'More challenging',
};

/** Story words with the child's name where they say `{name}`, the name exactly as typed. */
export function withName(text: string, childName: string): string {
  return text.replaceAll('{name}', () => childName);
}

/** The story's pages for one age and reading level, with the child's name in place. */
export function storyPages(
  story: StarterStory,
  age: AgeGroup,
  level: ReadingLevel,
  childName: string,
): readonly string[] {
  return story.text[age][level].map((page) => withName(page, childName));
}
