import { letterSounds, type LetterSound } from './content';
import { roundLength } from './rounds';
import { shuffle, type Random } from './shuffle';

/** A star of a letter's constellation, in a 100 by 100 box, y going down. */
export type StarPoint = readonly [x: number, y: number];

/** One pen stroke of a letter: the stars to trace, in writing order. */
export type Stroke = readonly StarPoint[];

/** A letter to trace, its strokes in the order children are taught to write them. */
export interface TraceLetter {
  readonly sound: LetterSound;
  readonly strokes: readonly Stroke[];
  /** A picture of the word that starts with its sound. */
  readonly picture: string;
}

const shapes: Readonly<Record<string, { strokes: readonly Stroke[]; picture: string }>> = {
  s: {
    picture: '☀️',
    strokes: [
      [
        [72, 26],
        [55, 18],
        [35, 22],
        [29, 37],
        [45, 48],
        [61, 54],
        [71, 67],
        [62, 80],
        [42, 83],
        [26, 74],
      ],
    ],
  },
  a: {
    picture: '🍎',
    strokes: [
      [
        [72, 36],
        [55, 25],
        [36, 31],
        [27, 51],
        [36, 72],
        [55, 79],
        [72, 66],
      ],
      [
        [74, 28],
        [74, 54],
        [74, 80],
      ],
    ],
  },
  t: {
    picture: '🐯',
    strokes: [
      [
        [50, 12],
        [50, 40],
        [50, 65],
        [56, 80],
        [69, 79],
      ],
      [
        [31, 33],
        [50, 33],
        [69, 33],
      ],
    ],
  },
  p: {
    picture: '🐷',
    strokes: [
      [
        [33, 26],
        [33, 50],
        [33, 73],
        [33, 95],
      ],
      [
        [33, 36],
        [50, 26],
        [67, 34],
        [72, 50],
        [66, 64],
        [50, 70],
        [33, 62],
      ],
    ],
  },
  i: {
    picture: '🧊',
    strokes: [
      [
        [50, 38],
        [50, 60],
        [50, 82],
      ],
      [[50, 20]],
    ],
  },
  n: {
    picture: '🪺',
    strokes: [
      [
        [32, 30],
        [32, 55],
        [32, 80],
      ],
      [
        [32, 46],
        [45, 33],
        [60, 33],
        [68, 46],
        [68, 63],
        [68, 80],
      ],
    ],
  },
  m: {
    picture: '🌙',
    strokes: [
      [
        [22, 30],
        [22, 55],
        [22, 80],
      ],
      [
        [22, 43],
        [32, 32],
        [43, 36],
        [49, 51],
        [49, 80],
      ],
      [
        [49, 43],
        [59, 32],
        [71, 36],
        [77, 51],
        [77, 80],
      ],
    ],
  },
  o: {
    picture: '🐙',
    strokes: [
      [
        [50, 22],
        [31, 29],
        [23, 50],
        [31, 72],
        [50, 80],
        [69, 72],
        [77, 50],
        [69, 29],
        [52, 22],
      ],
    ],
  },
  c: {
    picture: '🐱',
    strokes: [
      [
        [74, 32],
        [56, 22],
        [36, 27],
        [26, 47],
        [29, 66],
        [45, 80],
        [64, 80],
        [76, 70],
      ],
    ],
  },
  d: {
    picture: '🐶',
    strokes: [
      [
        [70, 41],
        [52, 32],
        [36, 40],
        [30, 57],
        [36, 74],
        [52, 80],
        [70, 70],
      ],
      [
        [72, 12],
        [72, 46],
        [72, 80],
      ],
    ],
  },
  h: {
    picture: '🎩',
    strokes: [
      [
        [32, 12],
        [32, 46],
        [32, 80],
      ],
      [
        [32, 49],
        [45, 37],
        [60, 37],
        [68, 49],
        [68, 65],
        [68, 80],
      ],
    ],
  },
  l: {
    picture: '🦁',
    strokes: [
      [
        [50, 12],
        [50, 40],
        [50, 64],
        [53, 80],
      ],
    ],
  },
};

/** Every letter there is a constellation for, in the order children learn their sounds. */
export const traceLetters: readonly TraceLetter[] = letterSounds.flatMap((sound) => {
  const shape = shapes[sound.letters];
  return shape ? [{ sound, ...shape }] : [];
});

/** A round of Star Trace: a few letters to trace, each once. */
export function traceRound(random: Random = Math.random): readonly TraceLetter[] {
  return shuffle(traceLetters, random).slice(0, roundLength);
}
