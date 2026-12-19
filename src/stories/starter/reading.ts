// How a story's words are picked and read, kept apart from the stories
// themselves so the shelf and reader can use them without loading every book.
import { storyPet, withPet, type StoryPet } from './pet';
import { standIns, type AgeGroup, type ReadingLevel, type StarterStory } from './types';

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

/**
 * Fills a story's words for one reading: the child's name, and the child's
 * companion when `pet` came along (or the book's own stand-in friend when not).
 */
export function storyFiller(
  story: Pick<StarterStory, 'petSpot'>,
  childName: string,
  pet?: StoryPet,
): (text: string) => string {
  const standInName = story.petSpot?.standIn;
  const standIn = standInName && storyPet({ name: standInName, kind: standIns[standInName] });
  const comes = story.petSpot ? pet : undefined;
  return (text) => withName(withPet(text, comes, standIn || undefined), childName);
}

/** The story's pages for one age and reading level, with the child (and pet) in place. */
export function storyPages(
  story: StarterStory,
  age: AgeGroup,
  level: ReadingLevel,
  childName: string,
  pet?: StoryPet,
): readonly string[] {
  return story.text[age][level].map(storyFiller(story, childName, pet));
}
