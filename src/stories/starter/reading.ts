// How a story's words are picked and read, kept apart from the stories
// themselves so the shelf and reader can use them without loading every book.
import { schoolGrades, stretchedGrade, type SchoolGrade, type WordStretch } from '@/words/grades';

import {
  ageGroups,
  type ChoiceMoment,
  readingLevels,
  type AgeGroup,
  type ReadingLevel,
  type StarterStory,
} from './types';

/** One written version of a story: the age group and reading level it was written for. */
export interface StoryVersion {
  readonly age: AgeGroup;
  readonly level: ReadingLevel;
}

/**
 * The version each school grade reads. Every story has all of them, from
 * short pages of a few words to long pages with richer words.
 */
const gradeVersions: Readonly<Record<SchoolGrade, StoryVersion>> = {
  pre: { age: '2-3', level: 'simple' },
  K: { age: '4-5', level: 'simple' },
  '1': { age: '4-5', level: 'harder' },
  '2': { age: '6-7', level: 'harder' },
  '3': { age: '6-7', level: 'challenging' },
  '4': { age: '8-9', level: 'harder' },
  '5': { age: '8-9', level: 'challenging' },
};

/**
 * The version a child reads: the one for their grade, or the one for a grade
 * below or above when the parent asks for easier or harder words.
 */
export function storyVersion(grade: SchoolGrade, stretch: WordStretch): StoryVersion {
  return gradeVersions[stretchedGrade(grade, stretch)];
}

/**
 * Whether a words setting is worth offering for a grade: Just right always is,
 * and Easier or Harder only when they give a different version (Preschool has
 * no easier one and 5th grade no harder one).
 */
export function stretchAvailable(grade: SchoolGrade, stretch: WordStretch): boolean {
  if (stretch === 'right') return true;
  const right = storyVersion(grade, 'right');
  const stretched = storyVersion(grade, stretch);
  return stretched.age !== right.age || stretched.level !== right.level;
}

/** The stretch a new grade keeps: the same one where that grade has it, else just right. */
export function stretchFor(grade: SchoolGrade, stretch: WordStretch): WordStretch {
  return stretchAvailable(grade, stretch) ? stretch : 'right';
}

/**
 * The grade that reads a version, for settings an older version of the app
 * saved as an age group and reading level; the nearest younger grade when no
 * grade reads exactly that version.
 */
export function gradeForVersion(version: StoryVersion): SchoolGrade {
  // Versions in order from easiest to hardest: by age group, then by level.
  const rank = ({ age, level }: StoryVersion) =>
    ageGroups.indexOf(age) * readingLevels.length + readingLevels.indexOf(level);
  const wanted = rank(version);
  return schoolGrades.findLast((grade) => rank(gradeVersions[grade]) <= wanted) ?? 'pre';
}

/** Story words with the child's name where they say `{name}`, the name exactly as typed. */
export function withName(text: string, childName: string): string {
  return text.replaceAll('{name}', () => childName);
}

/**
 * What a book is about. While `childName` is empty, `yourChild` takes its place,
 * with a capital where it opens a sentence.
 */
export function blurbFor(blurb: string, childName: string, yourChild: string): string {
  if (childName) return withName(blurb, childName);
  const started = yourChild.charAt(0).toUpperCase() + yourChild.slice(1);
  return withName(blurb.replace(/(^|[.!?]”? )\{name\}/g, `$1${started}`), yourChild);
}

/** The story's pages in one version, with the child's name in place. */
export function storyPages(
  story: StarterStory,
  { age, level }: StoryVersion,
  childName: string,
): readonly string[] {
  return story.text[age][level].map((page) => withName(page, childName));
}

/** A choice moment's answers, each with its icon, as the child sees them. */
export function answerLabels(moment: ChoiceMoment, childName: string): readonly string[] {
  return moment.options.map((o) => `${o.icon} ${withName(o.label, childName)}`);
}

/** What a book teaches, said to the grown-up reading along. */
export function grownUpsNote(story: StarterStory): string {
  return `For grown-ups: ${story.lesson}`;
}

/** The last words of a book: goodnight at bedtime, a cheer by day. */
export function farewell(night: boolean, childName: string): string {
  return night ? `Goodnight, ${childName}.` : `Adventure complete, ${childName}!`;
}
