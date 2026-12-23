import type { Grade } from './content';

export type GameId =
  'picture-match' | 'word-catch' | 'sound-pop' | 'say-it' | 'sentence-builder' | 'meaning-match';

/** A machine in the Star Arcade. */
export interface GameInfo {
  readonly id: GameId;
  readonly title: string;
  readonly icon: string;
  readonly blurb: string;
  /** Grades the game shows up for. */
  readonly grades: readonly Grade[];
  /** Whether the game listens to the child, so it needs a device that can hear privately. */
  readonly listens: boolean;
}

export const games: readonly GameInfo[] = [
  {
    id: 'picture-match',
    title: 'Picture Match',
    icon: '🖼️',
    blurb: 'Pick a topic, like Animals, and match each picture to its word.',
    grades: [0, 1, 2, 3, 4, 5],
    listens: false,
  },
  {
    id: 'word-catch',
    title: 'Word Catch',
    icon: '🌠',
    blurb: 'Hear a word from your books, catch its star.',
    grades: [0, 1, 2, 3, 4, 5],
    listens: false,
  },
  {
    id: 'sound-pop',
    title: 'Sound Pop',
    icon: '🫧',
    blurb: 'Hear a sound, pop its letter.',
    grades: [0, 1],
    listens: false,
  },
  {
    id: 'say-it',
    title: 'Say It!',
    icon: '🎤',
    blurb: 'Read a word out loud. Ding, correct!',
    grades: [0, 1, 2, 3, 4, 5],
    listens: true,
  },
  {
    id: 'sentence-builder',
    title: 'Sentence Builder',
    icon: '🧩',
    blurb: 'Hear a sentence, put the words in order.',
    grades: [1, 2, 3],
    listens: false,
  },
  {
    id: 'meaning-match',
    title: 'Meaning Match',
    icon: '🔮',
    blurb: 'Match each word to what it means.',
    grades: [3, 4, 5],
    listens: false,
  },
];

export function findGame(id: string | undefined): GameInfo | undefined {
  return games.find((game) => game.id === id);
}
