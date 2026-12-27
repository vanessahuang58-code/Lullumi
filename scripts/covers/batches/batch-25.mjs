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
  'bell-under-the-lake-1': {
    sky: 'under',
    ground: 'sea',
    subjects: [
      S('house', 400, 500, 1),
      S('lantern', 250, 600, 0.6),
      kid(140, 600, 0.6, { mouth: 'open' }),
    ],
    props: ['stars'],
  },
  'bell-under-the-lake-2': {
    sky: 'under',
    ground: 'sea',
    subjects: [
      kid(270, 560, 0.85, { mouth: 'open' }),
      kid(530, 560, 0.85, { mouth: 'open' }),
      S('lantern', 400, 640, 0.5),
    ],
    props: ['stars'],
  },
  'mummy-who-lost-his-name': {
    sky: 'deepnight',
    ground: 'room',
    subjects: [
      S('mummy', 400, 500, 1.1),
      S('cat', 530, 690, 0.3),
      kid(170, 580, 0.65, { mouth: 'open' }),
    ],
    props: ['stars'],
  },
  'aliens-who-came-for-the-weekend': {
    sky: 'dusk',
    ground: 'garden',
    subjects: [
      S('ufo', 400, 250, 0.9),
      S('alien', 330, 590, 0.6),
      S('alien', 480, 620, 0.42),
      S('vacuum', 215, 610, 0.5),
      kid(105, 605, 0.55, { mouth: 'open' }),
    ],
    props: ['stars'],
  },
  'lighthouse-at-farthing-point-2': {
    sky: 'dusk',
    ground: 'sea',
    subjects: [
      S('lighthouse', 440, 400, 0.9),
      S('boat', 230, 570, 0.8),
      kid(230, 520, 0.42, { mouth: 'smile' }),
    ],
    props: ['stars'],
  },
  'marvelous-mistakes-of-professor-kaboodle': {
    sky: 'dusk',
    ground: 'room',
    subjects: [
      S('inventor', 370, 470, 1.15),
      S('cat', 520, 690, 0.42),
      kid(135, 600, 0.62, { mouth: 'open' }),
    ],
    props: ['stars'],
  },
  // Look 0 is Nettie Bravo's black curls, the same on all of her books.
  'nettie-bravo-substitute-teacher': {
    sky: 'sunny',
    ground: 'room',
    look: 5,
    subjects: [
      S('child', 350, 480, 1.15, { look: 0, pose: 'up', mouth: 'open' }),
      S('snail', 510, 700, 0.35),
      kid(130, 610, 0.58, { mouth: 'smile', pose: 'down' }),
    ],
    props: ['bubbles'],
  },
  'nettie-bravo-priceless-teapot': {
    sky: 'sunny',
    ground: 'garden',
    look: 5,
    subjects: [
      S('teapot', 390, 380, 1.05, { color: '#a5714a', float: true }),
      S('bird', 415, 225, 0.42, { float: true }),
      S('child', 330, 600, 0.72, { look: 0, pose: 'up', mouth: 'open' }),
      kid(130, 620, 0.55, { mouth: 'smile' }),
    ],
    props: ['petals'],
  },
  'nettie-bravo-volunteers-everybody': {
    sky: 'dusk',
    ground: 'town',
    look: 5,
    subjects: [
      S('child', 350, 500, 1.1, { look: 0, pose: 'wave', mouth: 'open' }),
      kid(135, 610, 0.58, { mouth: 'smile', pose: 'down' }),
    ],
    props: ['bunting', 'lanterns'],
  },
  'thirteenth-stair': {
    sky: 'deepnight',
    ground: 'room',
    subjects: [
      S('stairs', 340, 520, 1.1),
      S('cat', 505, 303, 0.34, { float: true }),
      kid(120, 625, 0.55, { mouth: 'open' }),
    ],
    props: ['stars'],
  },
};
