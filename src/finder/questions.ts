import type { ImageContentPosition } from 'expo-image';

import { paintedPages } from '@/reader/paintedPages';

import type { Wish } from './find';

/** A page of one of our books, to answer with. `at` is the part to keep in view. */
const page = (book: string, number: number, at: ImageContentPosition = 'center') => ({
  picture: paintedPages.get(book)?.[number - 1],
  at,
});

export interface Answer {
  readonly value: string;
  readonly label: string;
  readonly picture?: string | undefined;
  readonly at?: ImageContentPosition;
}

export interface Question {
  readonly asks: keyof Wish;
  readonly text: string;
  /** The same with its answers, for the voice. */
  readonly spoken: string;
  readonly answers: readonly Answer[];
}

/** The finder's questions, in order. Each answer is a picture, for children who can't read yet. */
export const questions = [
  {
    asks: 'feel',
    text: 'How should your book feel?',
    spoken: 'How should your book feel? Silly, cozy, or exciting?',
    answers: [
      { value: 'silly', label: 'Silly', ...page('hats-on-a-hippo', 1, { left: '0%', top: '42%' }) },
      { value: 'cozy', label: 'Cozy', ...page('goodnight-quilt', 1, { left: '0%', top: '42%' }) },
      {
        value: 'exciting',
        label: 'Exciting',
        ...page('pirate-who-couldnt-say-arrr', 1, { left: '0%', top: '68%' }),
      },
    ],
  },
  {
    asks: 'who',
    text: 'Who should be in it?',
    spoken: 'Who should be in it? Animals, magic, robots, or food?',
    answers: [
      {
        value: 'animals',
        label: 'Animals',
        ...page('otters-who-held-hands', 4, { left: '20%', top: '100%' }),
      },
      {
        value: 'magic',
        label: 'Magic',
        ...page('unicorn-who-lost-her-sparkle', 1, { left: '90%', top: '50%' }),
      },
      {
        value: 'robots',
        label: 'Robots',
        ...page('robot-who-learned-to-say-sorry', 1, { left: '12%', top: '50%' }),
      },
      { value: 'food', label: 'Food', ...page('bossy-bagel', 1) },
    ],
  },
  {
    asks: 'length',
    text: 'Short or long?',
    spoken: 'Do you want a short book, or a long one?',
    answers: [
      { value: 'short', label: 'Short' },
      { value: 'long', label: 'Long' },
    ],
  },
] as const satisfies readonly Question[];
