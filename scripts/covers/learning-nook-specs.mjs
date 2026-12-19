// Covers for the Learning Nook shelves: the friend who guides the book, big in
// the middle, with a thing from the topic, the child, and a place that fits.
import { S, kid } from './shorthands.mjs';
import { friend } from './true-stories-specs.mjs';

export const learningNookSpecs = {
  'the-sun-our-very-own-star': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [430, 170, 80],
    subjects: [
      friend('sparky', 280, 490, 0.95, { mouth: 'open' }),
      S('flower', 470, 630, 0.42),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
};
