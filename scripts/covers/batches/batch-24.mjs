import { S, kid } from '../shorthands.mjs';

export default {
  'sisters-who-knitted-the-snow': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('cow', 390, 510, 1.15, { hat: 'beanie' }),
      S('hedgehog', 255, 690, 0.4, { sleepy: true }),
      kid(120, 590, 0.65, { mouth: 'smile' }),
    ],
    props: ['snow'],
  },
  'night-we-listened-to-the-waves': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [470, 120, 40],
    subjects: [S('boat', 310, 520, 1.1), kid(215, 465, 0.42, { mouth: 'smile' })],
    props: ['stars'],
  },
};
