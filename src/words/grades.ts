/**
 * The word groups of `data/words/grade-words.tsv`, from kindergarten to 5th
 * grade. They stack up: a 2nd grader knows every kindergarten, 1st and 2nd
 * grade word.
 */
export const wordGrades = ['K', '1', '2', '3', '4', '5'] as const;
export type WordGrade = (typeof wordGrades)[number];

/** A child's school grade, youngest first: preschool, then the grades that have word groups. */
export const schoolGrades = ['pre', ...wordGrades] as const;
export type SchoolGrade = (typeof schoolGrades)[number];

/** What the parent sees each school grade called. */
export const schoolGradeLabels: Readonly<Record<SchoolGrade, string>> = {
  pre: 'Preschool',
  K: 'Kindergarten',
  '1': '1st',
  '2': '2nd',
  '3': '3rd',
  '4': '4th',
  '5': '5th',
};

/** How far a book's words step from the child's grade. */
export const wordStretches = ['easier', 'right', 'harder'] as const;
export type WordStretch = (typeof wordStretches)[number];

/** What the parent sees each word stretch called. */
export const wordStretchLabels: Readonly<Record<WordStretch, string>> = {
  easier: '🐢 Easier',
  right: '⭐ Just right',
  harder: '🚀 Harder',
};

/** How many grades each stretch moves the words: one grade down, none, or one up. */
export const stretchSteps: Readonly<Record<WordStretch, number>> = {
  easier: -1,
  right: 0,
  harder: 1,
};

/** The grade whose words a child reads: their own, moved by the parent's stretch. */
export function stretchedGrade(grade: SchoolGrade, stretch: WordStretch): SchoolGrade {
  const shifted = schoolGrades.indexOf(grade) + stretchSteps[stretch];
  return schoolGrades[Math.min(Math.max(shifted, 0), schoolGrades.length - 1)]!;
}
