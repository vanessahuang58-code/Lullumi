import { S, kid, luna } from '../shorthands.mjs';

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
      luna(495, 650, 0.45),
      kid(120, 610, 0.58, { mouth: 'smile' }),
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
    subjects: [
      S('house', 350, 440, 0.95),
      S('fox', 495, 660, 0.45),
      kid(115, 610, 0.58, { mouth: 'open' }),
    ],
    props: ['fireflies'],
  },
};
