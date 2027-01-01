import aloud from '@/assets/goals/aloud.svg';
import aloudBooks from '@/assets/goals/aloud-books.svg';
import animals from '@/assets/goals/animals.svg';
import character from '@/assets/goals/character.svg';
import firstBook from '@/assets/goals/first-book.svg';
import kind from '@/assets/goals/kind.svg';
import story from '@/assets/goals/story.svg';
import words from '@/assets/goals/words.svg';
import type { GoalId } from '@/goals/goals';

/** What each goal asks, drawn for children who can't read it yet. */
export const goalPictures: Readonly<Record<GoalId, number>> = {
  character,
  firstBook,
  words,
  kind,
  aloud,
  story,
  aloudBooks,
  animals,
};
