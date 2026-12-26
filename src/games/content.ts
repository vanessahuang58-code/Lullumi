import sClip from '@/assets/sounds/letters/s.mp3';
import aClip from '@/assets/sounds/letters/a.mp3';
import tClip from '@/assets/sounds/letters/t.mp3';
import pClip from '@/assets/sounds/letters/p.mp3';
import iClip from '@/assets/sounds/letters/i.mp3';
import nClip from '@/assets/sounds/letters/n.mp3';
import mClip from '@/assets/sounds/letters/m.mp3';
import dClip from '@/assets/sounds/letters/d.mp3';
import gClip from '@/assets/sounds/letters/g.mp3';
import oClip from '@/assets/sounds/letters/o.mp3';
import cClip from '@/assets/sounds/letters/c.mp3';
import eClip from '@/assets/sounds/letters/e.mp3';
import uClip from '@/assets/sounds/letters/u.mp3';
import rClip from '@/assets/sounds/letters/r.mp3';
import hClip from '@/assets/sounds/letters/h.mp3';
import bClip from '@/assets/sounds/letters/b.mp3';
import fClip from '@/assets/sounds/letters/f.mp3';
import lClip from '@/assets/sounds/letters/l.mp3';
import shClip from '@/assets/sounds/letters/sh.mp3';
import chClip from '@/assets/sounds/letters/ch.mp3';
import thClip from '@/assets/sounds/letters/th.mp3';

/**
 * What the reading games ask: letter sounds, words to say by grade, sentences
 * to build and words to match with their meanings. Everything here is
 * written for kids: short, friendly and free of anything scary.
 */

/** A school grade from kindergarten (0) to 5th grade (5). */
export type Grade = 0 | 1 | 2 | 3 | 4 | 5;

export const grades: readonly Grade[] = [0, 1, 2, 3, 4, 5];

export function gradeLabel(grade: Grade): string {
  return grade === 0 ? 'K' : String(grade);
}

/** One sound a letter (or letter group) makes, with a recording of just that sound. */
export interface LetterSound {
  /** The letters as the child sees them: "s", "sh". */
  readonly letters: string;
  /** A word that starts with the sound, said after a miss as a hint. */
  readonly like: string;
  readonly clip: number;
}

/**
 * The first sounds children learn, in the order many phonics programs teach
 * them (s, a, t, p, i, n first, so real words come early), then the sound
 * groups. Each clip says only the sound: "mmm", not "em".
 */
export const letterSounds: readonly LetterSound[] = [
  { letters: 's', like: 'sun', clip: sClip },
  { letters: 'a', like: 'apple', clip: aClip },
  { letters: 't', like: 'tiger', clip: tClip },
  { letters: 'p', like: 'pig', clip: pClip },
  { letters: 'i', like: 'igloo', clip: iClip },
  { letters: 'n', like: 'nest', clip: nClip },
  { letters: 'm', like: 'moon', clip: mClip },
  { letters: 'd', like: 'dog', clip: dClip },
  { letters: 'g', like: 'goat', clip: gClip },
  { letters: 'o', like: 'octopus', clip: oClip },
  { letters: 'c', like: 'cat', clip: cClip },
  { letters: 'e', like: 'egg', clip: eClip },
  { letters: 'u', like: 'umbrella', clip: uClip },
  { letters: 'r', like: 'rocket', clip: rClip },
  { letters: 'h', like: 'hat', clip: hClip },
  { letters: 'b', like: 'ball', clip: bClip },
  { letters: 'f', like: 'fish', clip: fClip },
  { letters: 'l', like: 'lion', clip: lClip },
  { letters: 'sh', like: 'ship', clip: shClip },
  { letters: 'ch', like: 'chick', clip: chClip },
  { letters: 'th', like: 'thumb', clip: thClip },
];

/**
 * Words to read aloud in "Say it!", by grade. Kindergarten and 1st grade
 * words can be sounded out; later grades add longer words with more beats.
 */
export const sayWords: Readonly<Record<Grade, readonly string[]>> = {
  0: ['cat', 'sun', 'dog', 'map', 'pig', 'red', 'hop', 'bed', 'cup', 'fox', 'hat', 'net'],
  1: [
    'ship',
    'chick',
    'frog',
    'jump',
    'cake',
    'rain',
    'tree',
    'boat',
    'star',
    'moon',
    'fish',
    'nest',
  ],
  2: [
    'rabbit',
    'garden',
    'rocket',
    'snowman',
    'pillow',
    'castle',
    'turtle',
    'kitten',
    'thunder',
    'sandwich',
  ],
  3: [
    'planet',
    'whisper',
    'gentle',
    'lantern',
    'treasure',
    'giggle',
    'meadow',
    'feather',
    'blanket',
    'balloon',
  ],
  4: [
    'enormous',
    'curious',
    'galaxy',
    'adventure',
    'shimmer',
    'volcano',
    'invisible',
    'tornado',
    'mystery',
    'compass',
  ],
  5: [
    'constellation',
    'telescope',
    'magnificent',
    'imagination',
    'astronaut',
    'peculiar',
    'microscope',
    'determined',
    'celebrate',
    'atmosphere',
  ],
};

/** Sentences for "Sentence builder": the child hears one, then puts its word tiles in order. */
export const sentences: Readonly<Record<'easy' | 'harder', readonly string[]>> = {
  easy: [
    'The cat can nap.',
    'I see a big red sun.',
    'The fox ran up the hill.',
    'We like to read at night.',
    'The moon is so bright.',
    'My dog has a blue ball.',
    'Lumi sees a shooting star.',
    'The fish swims in the pond.',
  ],
  harder: [
    'The sleepy owl blinked at the stars.',
    'We built a rocket out of a big box.',
    'A tiny frog jumped over the puddle.',
    'The dragon snored under the old bridge.',
    'Luna found a shiny shell on the beach.',
    'The clouds drifted slowly across the sky.',
    'My blanket feels as soft as a cloud.',
    'The train whistled as it rolled away.',
  ],
};

/**
 * Words for "Meaning match", by grade. Their meanings come from the story
 * meanings in `@/reading/meanings`, so a word means the same in every place.
 */
export const meaningWords: Readonly<Record<3 | 4 | 5, readonly string[]>> = {
  3: ['whisper', 'gentle', 'meadow', 'giggle', 'lantern', 'brave', 'cozy', 'sparkle'],
  4: ['enormous', 'curious', 'invisible', 'shimmer', 'journey', 'fragile', 'patient', 'echo'],
  5: [
    'constellation',
    'magnificent',
    'peculiar',
    'determined',
    'atmosphere',
    'reluctant',
    'luminous',
    'generous',
  ],
};
