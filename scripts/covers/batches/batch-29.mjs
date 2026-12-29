import { S, kid } from '../shorthands.mjs';

export default {
  'fish-who-said-yes': {
    sky: 'dusk',
    ground: 'beach',
    subjects: [
      S('fish', 330, 470, 1.5, { color: '#9fd8ee' }),
      S('cat', 490, 640, 0.45, { color: '#a99ac4', belly: '#fff3df' }),
      kid(120, 600, 0.62, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
  'girl-who-came-in-with-the-tide': {
    sky: 'night',
    ground: 'beach',
    moon: [440, 130, 55, true],
    subjects: [
      kid(330, 540, 0.85, { hair: 'long', pose: 'hug' }),
      kid(130, 610, 0.62, { mouth: 'smile' }),
    ],
    props: ['stars'],
  },
  'tin-soldier-and-the-paper-dancer': {
    sky: 'night',
    ground: 'room',
    subjects: [
      S('castle', 350, 420, 0.8),
      S('boat', 350, 660, 0.7),
      kid(120, 600, 0.6, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['stars'],
  },
  'hansel-gretel-and-the-forgetting-house': {
    sky: 'night',
    ground: 'forest',
    moon: [480, 120, 42, true],
    subjects: [S('house', 350, 440, 0.95), kid(115, 610, 0.58, { mouth: 'open' })],
    props: ['fireflies'],
  },
  'rapunzel-and-the-blossom-tower': {
    sky: 'dawn',
    ground: 'garden',
    subjects: [S('tower', 380, 430, 1), kid(130, 610, 0.62, { pose: 'point', mouth: 'smile' })],
    props: ['petals'],
  },
  'twelve-princesses-and-the-thirteenth-swan': {
    sky: 'night',
    ground: 'garden',
    moon: [450, 140, 55, true],
    subjects: [
      S('swan', 360, 470, 0.95),
      S('swan', 480, 660, 0.4),
      kid(130, 610, 0.62, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['petals'],
  },
  'beauty-the-beast-and-the-borrowed-stars': {
    sky: 'night',
    ground: 'hills',
    subjects: [S('castle', 380, 430, 0.9), kid(130, 610, 0.62, { pose: 'point', mouth: 'smile' })],
    props: ['stars'],
  },
};
