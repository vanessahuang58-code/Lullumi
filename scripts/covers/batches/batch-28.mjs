import { S, kid } from '../shorthands.mjs';

export default {
  'nova-does-not-fall': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('cat', 330, 620, 0.9, { color: '#9a7fc8', belly: '#fff3df', r: 78, mouth: 'open' }),
      S('duck', 505, 690, 0.36, { color: '#ffd95e' }),
      kid(125, 560, 0.62, { pose: 'point', mouth: 'smile', hat: 'beanie' }),
    ],
    props: ['snow'],
  },
  'stretch-is-not-a-tree': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      S('tree', 500, 500, 0.6),
      S('giraffe', 325, 500, 1.05, { color: '#ffd46b' }),
      kid(125, 625, 0.6, { pose: 'point', mouth: 'open' }),
    ],
    props: [],
  },
  'merlin-is-not-lost': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      S('eagle', 330, 540, 1, { hat: 'wizard' }),
      S('duck', 500, 660, 0.45),
      kid(120, 610, 0.6, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['leaves'],
  },
  'rascal-never-loses': {
    sky: 'warm',
    ground: 'room',
    subjects: [
      S('raccoon', 325, 490, 0.95, { mouth: 'open' }),
      S('table', 325, 690, 0.75),
      S('mouse', 495, 620, 0.45),
      kid(120, 600, 0.6, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['confetti'],
  },
  'lunas-tooth-is-not-wobbly': {
    sky: 'night',
    ground: 'room',
    subjects: [
      S('bigMoon', 470, 160, 0.5, { float: true }),
      S('wolf', 325, 560, 0.95, { color: '#b9b2dc', belly: '#f3efff' }),
      S('tooth', 495, 675, 0.32),
      kid(120, 610, 0.6, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['stars'],
  },
};
