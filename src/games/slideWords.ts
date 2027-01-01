import { letterSounds, type LetterSound } from './content';
import { roundLength, type PickQuestion } from './rounds';
import { shuffle, type Random } from './shuffle';

/** A word made of sounds to slide together, and the picture it makes. */
export interface SlideWord {
  readonly word: string;
  readonly picture: string;
}

/**
 * Word families: short words that share an ending, so swapping the first sound
 * makes a new word (cat, hat, bat). Every letter here has a recorded sound.
 */
export const wordFamilies: readonly (readonly SlideWord[])[] = [
  [
    { word: 'cat', picture: '🐱' },
    { word: 'hat', picture: '🎩' },
    { word: 'bat', picture: '🦇' },
    { word: 'rat', picture: '🐀' },
  ],
  [
    { word: 'pan', picture: '🍳' },
    { word: 'man', picture: '👨' },
    { word: 'can', picture: '🥫' },
  ],
  [
    { word: 'dog', picture: '🐶' },
    { word: 'log', picture: '🪵' },
    { word: 'hog', picture: '🐗' },
  ],
  [
    { word: 'hen', picture: '🐔' },
    { word: 'pen', picture: '🖊️' },
    { word: 'ten', picture: '🔟' },
  ],
  [
    { word: 'bug', picture: '🐛' },
    { word: 'mug', picture: '☕' },
    { word: 'hug', picture: '🤗' },
  ],
  [
    { word: 'cap', picture: '🧢' },
    { word: 'map', picture: '🗺️' },
    { word: 'nap', picture: '😴' },
  ],
  [
    { word: 'hot', picture: '🔥' },
    { word: 'pot', picture: '🍲' },
    { word: 'dot', picture: '🔵' },
  ],
];

/** Pictures to pick from: the same family, so only the first sound tells them apart. */
export const slideChoices = 3;

/** The recorded sound of each letter of `word`, in order. */
export function soundsOf(word: string): readonly LetterSound[] {
  return [...word].map((letter) => {
    const sound = letterSounds.find((each) => each.letters === letter);
    if (!sound) throw new Error(`No recorded sound for “${letter}” in “${word}”`);
    return sound;
  });
}

/**
 * A round of Sound Slide: the words of one family, then the next family, so
 * each new word swaps only its first sound. Each question offers pictures from
 * the word's own family.
 */
export function slideRound(random: Random = Math.random): readonly PickQuestion<SlideWord>[] {
  const families = shuffle(wordFamilies, random);
  const questions: PickQuestion<SlideWord>[] = [];
  for (const family of families) {
    for (const answer of shuffle(family, random)) {
      if (questions.length === roundLength) return questions;
      const others = shuffle(
        family.filter((word) => word !== answer),
        random,
      ).slice(0, slideChoices - 1);
      questions.push({ answer, choices: shuffle([answer, ...others], random) });
    }
  }
  return questions;
}
