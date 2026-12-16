/**
 * The word groups of `data/words/grade-words.tsv`, from kindergarten to 5th
 * grade. They stack up: a 2nd grader knows every kindergarten, 1st and 2nd
 * grade word.
 */
export type WordGrade = 'K' | '1' | '2' | '3' | '4' | '5';

/** A child's school grade: preschool, then the grades that have word groups. */
export type SchoolGrade = 'pre' | WordGrade;

/** Each school grade and what the parent sees it called, youngest first. */
export const schoolGradeLabels: Readonly<Record<SchoolGrade, string>> = {
  pre: 'Preschool',
  K: 'Kindergarten',
  '1': '1st',
  '2': '2nd',
  '3': '3rd',
  '4': '4th',
  '5': '5th',
};

/** The school grades, youngest first. (`Object.keys` would put the number-like keys first.) */
export const schoolGrades: readonly SchoolGrade[] = ['pre', 'K', '1', '2', '3', '4', '5'];

/** How far a book's words step from the child's grade. */
export type WordStretch = 'easier' | 'right' | 'harder';

/** Each word stretch and what the parent sees it called. */
export const wordStretchLabels: Readonly<Record<WordStretch, string>> = {
  easier: '🐢 Easier',
  right: '⭐ Just right',
  harder: '🚀 Harder',
};

export const wordStretches = Object.keys(wordStretchLabels) as readonly WordStretch[];

/** How many grades each stretch moves the words: one grade down, none, or one up. */
export const stretchSteps: Readonly<Record<WordStretch, number>> = {
  easier: -1,
  right: 0,
  harder: 1,
};
