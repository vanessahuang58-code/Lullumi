import type { ModeSettingsValues } from '@/modes/settings';
import { clockHour } from '@/modes/time';
import { unseenNotes, type SafetyLog } from '@/safety/safetyNotes';
import { schoolGradeLabels, type SchoolGrade } from '@/words/grades';

/** The child in the middle of a sentence and at its start: by name once there is one. */
export function wordsFor(name: string): { readonly child: string; readonly Child: string } {
  return name ? { child: name, Child: name } : { child: 'your child', Child: 'Your child' };
}

/** A school grade as people say it: "Preschool", "Kindergarten" or "1st grade". */
export const gradeInWords = (grade: SchoolGrade): string =>
  grade === 'pre' || grade === 'K' ? schoolGradeLabels[grade] : `${schoolGradeLabels[grade]} grade`;

/** When night is, such as "6 pm to 6 am", with the weekend's own start if it has one. */
export function hoursInWords({
  nightFrom,
  dayFrom,
  weekendNightFrom,
}: Pick<ModeSettingsValues, 'nightFrom' | 'dayFrom' | 'weekendNightFrom'>): string {
  const hours = `${clockHour(nightFrom)} to ${clockHour(dayFrom)}`;
  if (weekendNightFrom === null) return hours;
  // Kept on one line.
  const weekends = `weekends ${clockHour(weekendNightFrom)}`.replaceAll(' ', '\u00a0');
  return `${hours}, ${weekends}`;
}

/** Whether a grown-up has new safety notes to read, in two or three words. */
export function quietOrNew(log: SafetyLog): string {
  const unseen = unseenNotes(log).length;
  if (unseen) return `${unseen} new ${unseen === 1 ? 'note' : 'notes'}`;
  return log.notes.length ? 'No new notes' : 'All quiet';
}
