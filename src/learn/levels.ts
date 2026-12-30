/** The ways to learn with a book, from the most help to the least. */
export const learnLevels = [
  {
    id: 'few',
    icon: '🗣️',
    title: 'Say it after me',
    blurb: 'I read a little bit. Then you say it!',
  },
  {
    id: 'hard',
    icon: '💪',
    title: 'Hard words',
    blurb: 'Hear the page. Then we say the hard words.',
  },
  {
    id: 'quiz',
    icon: '🎁',
    title: 'New words quiz',
    blurb: 'Learn new words, play a quiz, win a prize!',
  },
  {
    id: 'read',
    icon: '⭐',
    title: 'Read it myself',
    blurb: 'You read the book out loud, all by yourself!',
  },
] as const;

export type LearnLevel = (typeof learnLevels)[number];
export type LevelId = LearnLevel['id'];
