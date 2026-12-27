import { S, kid } from '../shorthands.mjs';

export default {
  'goat-on-trial': {
    sky: 'sunny',
    ground: 'town',
    subjects: [
      S('goat', 370, 520, 1.2),
      S('turtle', 500, 695, 0.4),
      kid(150, 590, 0.62, { mouth: 'smile' }),
    ],
    props: ['bunting'],
  },
  'lighthouse-at-farthing-point-1': {
    sky: 'dusk',
    ground: 'hills',
    subjects: [
      S('lighthouse', 380, 430, 1.4),
      kid(200, 600, 0.55, { mouth: 'smile' }),
      S('fox', 100, 660, 0.42),
    ],
    props: ['stars'],
  },
};
