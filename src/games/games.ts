import dream from '@/assets/crew/cutout/dream.webp';
import hazel from '@/assets/crew/cutout/hazel.webp';
import lulu from '@/assets/crew/cutout/lulu.webp';
import lumi from '@/assets/crew/cutout/lumi.webp';
import luna from '@/assets/crew/cutout/luna.webp';
import nova from '@/assets/crew/cutout/nova.webp';

import type { Grade } from './content';

export type GameId =
  | 'picture-match'
  | 'word-catch'
  | 'sound-pop'
  | 'sound-slide'
  | 'star-trace'
  | 'say-it'
  | 'sentence-builder'
  | 'meaning-match';

/** The Lullumi friend who hosts a game: their picture, and what they ask before each answer. */
export interface GameHost {
  readonly name: string;
  readonly picture: number;
  readonly ask: string;
}

/** A machine in the Star Arcade. */
export interface GameInfo {
  readonly id: GameId;
  readonly title: string;
  readonly icon: string;
  readonly blurb: string;
  readonly host: GameHost;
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
    host: { name: 'Dream', picture: dream, ask: 'Which word goes with the picture?' },
    listens: false,
  },
  {
    id: 'word-catch',
    title: 'Word Catch',
    icon: '🌠',
    blurb: 'Hear a word from your books, catch its star.',
    grades: [0, 1, 2, 3, 4, 5],
    host: { name: 'Lumi', picture: lumi, ask: 'Listen! Catch the star that says my word.' },
    listens: false,
  },
  {
    id: 'sound-pop',
    title: 'Sound Pop',
    icon: '🫧',
    blurb: 'Hear a sound, pop its letter.',
    grades: [0, 1],
    host: { name: 'Lulu', picture: lulu, ask: 'Hear my sound, then pop its letter!' },
    listens: false,
  },
  {
    id: 'sound-slide',
    title: 'Sound Slide',
    icon: '🌈',
    blurb: 'Slide across the sounds of a word, then find its picture.',
    grades: [0, 1, 2],
    host: {
      name: 'Lumi',
      picture: lumi,
      ask: 'Slide across the sounds, then pick the picture they make!',
    },
    listens: false,
  },
  {
    id: 'star-trace',
    title: 'Star Trace',
    icon: '✨',
    blurb: 'Trace a letter from star to star and light it up.',
    grades: [0, 1],
    host: { name: 'Luna', picture: luna, ask: 'Trace from star to star to light up my letter!' },
    listens: false,
  },
  {
    id: 'say-it',
    title: 'Say It!',
    icon: '🎤',
    blurb: 'Read a word out loud. Ding, correct!',
    grades: [0, 1, 2, 3, 4, 5],
    host: { name: 'Luna', picture: luna, ask: 'Read the word out loud for me!' },
    listens: true,
  },
  {
    id: 'sentence-builder',
    title: 'Sentence Builder',
    icon: '🧩',
    blurb: 'Hear a sentence, put the words in order.',
    grades: [1, 2, 3],
    host: { name: 'Nova', picture: nova, ask: 'Put the words in order to build my sentence.' },
    listens: false,
  },
  {
    id: 'meaning-match',
    title: 'Meaning Match',
    icon: '🔮',
    blurb: 'Match each word to what it means.',
    grades: [3, 4, 5],
    host: { name: 'Hazel', picture: hazel, ask: 'What does this word mean? Pick one!' },
    listens: false,
  },
];

export function findGame(id: string | undefined): GameInfo | undefined {
  return games.find((game) => game.id === id);
}
