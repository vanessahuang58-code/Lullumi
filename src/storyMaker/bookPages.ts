import { schoolGrades, type SchoolGrade } from '@/words/grades';

import { bookLengthInfo, type BookLength } from './types';

/** Little words that add nothing to tell about. */
const littleWords = new Set(
  'the and but who has had his her him she they them their its was were are for with that this there then named called about from into story'.split(
    ' ',
  ),
);

/** How many telling words make an idea as detailed as it counts for. */
const fullyDetailed = 8;

/** How much a family's idea gives a book to tell, from 0 for nothing to 1. */
function detailOf(idea: string): number {
  const words = idea.toLowerCase().match(/\p{L}{3,}/gu) ?? [];
  const telling = new Set(words.filter((word) => !littleWords.has(word)));
  return Math.min(1, telling.size / fullyDetailed);
}

/**
 * How many pages a made book of this length has: more for an idea with more
 * in it and for an older child, half and half, within what the length allows.
 */
export function pagesFor(length: BookLength, idea: string, grade: SchoolGrade): number {
  const { fewest, most } = bookLengthInfo[length];
  const age = schoolGrades.indexOf(grade) / (schoolGrades.length - 1);
  return fewest + Math.round(((age + detailOf(idea)) / 2) * (most - fewest));
}
