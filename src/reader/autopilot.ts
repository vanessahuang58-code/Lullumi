import type { Feel } from '@/reading/vocab';
import { schoolGrades, stretchedGrade, type SchoolGrade, type WordStretch } from '@/words/grades';

/** What Autopilot needs to know of a reader. */
export interface Growing {
  readonly grade: SchoolGrade;
  readonly words: WordStretch;
  /** The grade whose words books use, once a grown-up or Autopilot picks one apart from the child's. */
  readonly wordLevel: SchoolGrade | null;
  /** Books in a row that felt easy (above 0) or tricky (below 0) at this word level. */
  readonly feltInARow: number;
}

/** Books in a row that feel easy before the words get harder: slow, so a child grows into it. */
export const easyToGrow = 3;

/** Books in a row that feel tricky before the words get easier: sooner, so a child isn't stuck. */
export const trickyToEase = 2;

/** The grade whose words a child's books use now. */
export function wordGradeOf({
  grade,
  words,
  wordLevel,
}: Pick<Growing, 'grade' | 'words' | 'wordLevel'>): SchoolGrade {
  return wordLevel ?? stretchedGrade(grade, words);
}

/**
 * How a reader grows after saying how a book felt. A run of easy books moves
 * the words up one grade, a run of tricky ones moves them down one, and a book
 * that was just right starts the count over. The child's own grade never moves.
 */
export function grow(reader: Growing, how: Feel): Pick<Growing, 'wordLevel' | 'feltInARow'> {
  const { wordLevel, feltInARow } = reader;
  if (how === 'right') return { wordLevel, feltInARow: 0 };
  const inARow = how === 'easy' ? Math.max(feltInARow, 0) + 1 : Math.min(feltInARow, 0) - 1;
  const step = inARow >= easyToGrow ? 1 : inARow <= -trickyToEase ? -1 : 0;
  if (step === 0) return { wordLevel, feltInARow: inARow };
  const at = schoolGrades.indexOf(wordGradeOf(reader)) + step;
  return {
    wordLevel: schoolGrades[Math.min(Math.max(at, 0), schoolGrades.length - 1)]!,
    feltInARow: 0,
  };
}
