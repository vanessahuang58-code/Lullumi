import finishYourFirstBookDone from '@/assets/goals/voice/finish-your-first-book-done.mp3';
import finishYourFirstBookPresent from '@/assets/goals/voice/finish-your-first-book-present.mp3';
import finishYourFirstBookStar from '@/assets/goals/voice/finish-your-first-book-star.mp3';
import learn3NewWordsDone from '@/assets/goals/voice/learn-3-new-words-done.mp3';
import learn3NewWordsStar from '@/assets/goals/voice/learn-3-new-words-star.mp3';
import makeYourCharacterDone from '@/assets/goals/voice/make-your-character-done.mp3';
import makeYourCharacterPresent from '@/assets/goals/voice/make-your-character-present.mp3';
import makeYourCharacterStar from '@/assets/goals/voice/make-your-character-star.mp3';
import makeYourOwnStoryDone from '@/assets/goals/voice/make-your-own-story-done.mp3';
import makeYourOwnStoryPresent from '@/assets/goals/voice/make-your-own-story-present.mp3';
import makeYourOwnStoryStar from '@/assets/goals/voice/make-your-own-story-star.mp3';
import read10AnimalBooksPresent from '@/assets/goals/voice/read-10-animal-books-present.mp3';
import read10AnimalBooksStar from '@/assets/goals/voice/read-10-animal-books-star.mp3';
import read100BooksOutLoudDone from '@/assets/goals/voice/read-100-books-out-loud-done.mp3';
import read100BooksOutLoudPresent from '@/assets/goals/voice/read-100-books-out-loud-present.mp3';
import read100BooksOutLoudStar from '@/assets/goals/voice/read-100-books-out-loud-star.mp3';
import read15BooksOutLoudPresent from '@/assets/goals/voice/read-15-books-out-loud-present.mp3';
import read15BooksOutLoudStar from '@/assets/goals/voice/read-15-books-out-loud-star.mp3';
import read30BooksOutLoudPresent from '@/assets/goals/voice/read-30-books-out-loud-present.mp3';
import read30BooksOutLoudStar from '@/assets/goals/voice/read-30-books-out-loud-star.mp3';
import read40AnimalBooksDone from '@/assets/goals/voice/read-40-animal-books-done.mp3';
import read40AnimalBooksPresent from '@/assets/goals/voice/read-40-animal-books-present.mp3';
import read40AnimalBooksStar from '@/assets/goals/voice/read-40-animal-books-star.mp3';
import read5BooksOutLoudPresent from '@/assets/goals/voice/read-5-books-out-loud-present.mp3';
import read5BooksOutLoudStar from '@/assets/goals/voice/read-5-books-out-loud-star.mp3';
import read60BooksOutLoudPresent from '@/assets/goals/voice/read-60-books-out-loud-present.mp3';
import read60BooksOutLoudStar from '@/assets/goals/voice/read-60-books-out-loud-star.mp3';
import readABookOutLoudDone from '@/assets/goals/voice/read-a-book-out-loud-done.mp3';
import readABookOutLoudStar from '@/assets/goals/voice/read-a-book-out-loud-star.mp3';
import readYourFirstBookOutLoudPresent from '@/assets/goals/voice/read-your-first-book-out-loud-present.mp3';
import readYourFirstBookOutLoudStar from '@/assets/goals/voice/read-your-first-book-out-loud-star.mp3';
import tryANewKindOfBookDone from '@/assets/goals/voice/try-a-new-kind-of-book-done.mp3';
import tryANewKindOfBookStar from '@/assets/goals/voice/try-a-new-kind-of-book-star.mp3';

import { goalInfo, type GoalNow } from './goalInfo';

/** What a goal wins, as the voice and the page say it. */
export const winWords = ({ done, gives }: GoalNow) =>
  done ? 'You did it!' : gives === 'star' ? 'Win a star' : 'Win a present';

/** All the voice says about a goal: what it asks, how to do it and what it wins. */
export function goalWords(now: GoalNow): string {
  return now.done
    ? `${now.title}. ${winWords(now)}`
    : `${now.title}. ${goalInfo[now.goal].how} ${winWords(now)}.`;
}

/**
 * Those words in the goals' own voice, a little kid's that Vanessa picked
 * (12-29) while Heart reads everything else. Undefined if they were not
 * recorded, so Heart or the device says them. How the recordings are made:
 * scripts/goals/voice.py.
 */
export const goalSound = (now: GoalNow): number | undefined => recordings[goalWords(now)];

const recordings: Readonly<Record<string, number>> = {
  'Make your character. Pick your hair, your clothes and your friend. Win a star.':
    makeYourCharacterStar,
  'Make your character. Pick your hair, your clothes and your friend. Win a present.':
    makeYourCharacterPresent,
  'Make your character. You did it!': makeYourCharacterDone,
  'Finish your first book. Pick a book and go to the very last page. Win a star.':
    finishYourFirstBookStar,
  'Finish your first book. Pick a book and go to the very last page. Win a present.':
    finishYourFirstBookPresent,
  'Finish your first book. You did it!': finishYourFirstBookDone,
  'Learn 3 new words. Tap a word in a book and save it with the star. Then find it again in a book. Win a star.':
    learn3NewWordsStar,
  'Learn 3 new words. You did it!': learn3NewWordsDone,
  'Try a new kind of book. Pick a book from a shelf you have not read yet. Win a star.':
    tryANewKindOfBookStar,
  'Try a new kind of book. You did it!': tryANewKindOfBookDone,
  'Read a book out loud. Pick a book to learn with, then read it out loud. Win a star.':
    readABookOutLoudStar,
  'Read a book out loud. You did it!': readABookOutLoudDone,
  'Make your own story. Tell Lumi your idea. Win a star.': makeYourOwnStoryStar,
  'Make your own story. Tell Lumi your idea. Win a present.': makeYourOwnStoryPresent,
  'Make your own story. You did it!': makeYourOwnStoryDone,
  'Read your first book out loud. Pick a book to learn with, then read it out loud. Win a star.':
    readYourFirstBookOutLoudStar,
  'Read your first book out loud. Pick a book to learn with, then read it out loud. Win a present.':
    readYourFirstBookOutLoudPresent,
  'Read 5 books out loud. Pick a book to learn with, then read it out loud. Win a star.':
    read5BooksOutLoudStar,
  'Read 5 books out loud. Pick a book to learn with, then read it out loud. Win a present.':
    read5BooksOutLoudPresent,
  'Read 15 books out loud. Pick a book to learn with, then read it out loud. Win a star.':
    read15BooksOutLoudStar,
  'Read 15 books out loud. Pick a book to learn with, then read it out loud. Win a present.':
    read15BooksOutLoudPresent,
  'Read 30 books out loud. Pick a book to learn with, then read it out loud. Win a star.':
    read30BooksOutLoudStar,
  'Read 30 books out loud. Pick a book to learn with, then read it out loud. Win a present.':
    read30BooksOutLoudPresent,
  'Read 60 books out loud. Pick a book to learn with, then read it out loud. Win a star.':
    read60BooksOutLoudStar,
  'Read 60 books out loud. Pick a book to learn with, then read it out loud. Win a present.':
    read60BooksOutLoudPresent,
  'Read 100 books out loud. Pick a book to learn with, then read it out loud. Win a star.':
    read100BooksOutLoudStar,
  'Read 100 books out loud. Pick a book to learn with, then read it out loud. Win a present.':
    read100BooksOutLoudPresent,
  'Read 100 books out loud. You did it!': read100BooksOutLoudDone,
  'Read 10 animal books. Pick books with animals in them. Win a star.': read10AnimalBooksStar,
  'Read 10 animal books. Pick books with animals in them. Win a present.': read10AnimalBooksPresent,
  'Read 40 animal books. Pick books with animals in them. Win a star.': read40AnimalBooksStar,
  'Read 40 animal books. Pick books with animals in them. Win a present.': read40AnimalBooksPresent,
  'Read 40 animal books. You did it!': read40AnimalBooksDone,
};
