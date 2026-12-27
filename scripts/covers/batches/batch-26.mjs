import { S, kid } from '../shorthands.mjs';

export default {
  'perfectly-normal-egg': {
    sky: 'day',
    ground: 'room',
    wall: {},
    backdrop: [S('table', 300, 600, 1.1, { color: '#ffd36a' })],
    subjects: [
      S('pingPongBall', 400, 455, 1, { mouth: 'smile' }),
      S('plainEgg', 250, 450, 0.85, { glasses: true }),
      S('plainEgg', 125, 455, 0.8, { color: '#fff0dc' }),
    ],
    props: [],
  },
  'i-am-about-to-pop': {
    sky: 'sunny',
    ground: 'none',
    noStars: true,
    subjects: [
      S('popcornSeed', 300, 510, 1.35, { mouth: 'open', float: true }),
      S('poppedCorn', 120, 250, 0.6, { float: true, r: -10 }),
      S('poppedCorn', 480, 230, 0.5, { float: true, r: 12 }),
      S('poppedCorn', 300, 130, 0.42, { float: true }),
    ],
    props: ['confetti'],
  },
  'best-by-friday': {
    sky: 'day',
    ground: 'room',
    wall: {},
    backdrop: [S('table', 300, 640, 1.1, { color: '#8ac4ff' })],
    subjects: [
      S('milkCarton', 340, 420, 1.1),
      S('jar', 140, 510, 0.7, { color: '#e8b820' }),
      S('cheese', 505, 545, 0.35),
    ],
    props: ['notes'],
  },
  'we-are-not-babies': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 190] },
    backdrop: [S('table', 300, 620, 1.1, { color: '#7ac8a0' })],
    subjects: [
      S('carrot', 320, 440, 0.62),
      S('carrot', 440, 490, 0.45, { r: 8 }),
      S('carrot', 215, 500, 0.4, { r: -8 }),
      S('carrot', 535, 520, 0.32, { r: 10 }),
      kid(95, 610, 0.52, { pose: 'wave', mouth: 'open' }),
    ],
    props: [],
  },
  'great-toastini': {
    sky: 'festival',
    ground: 'meadow',
    subjects: [
      S('toast', 320, 370, 1.05, { cape: true, r: -10, float: true }),
      S('cat', 440, 620, 0.55, { color: '#8a5ac8', belly: '#c8a8f0' }),
      kid(120, 600, 0.55, { pose: 'up', mouth: 'open' }),
    ],
    props: ['bunting', 'confetti'],
  },
  'everyone-cries-when-olga-walks-in': {
    sky: 'dawn',
    ground: 'town',
    subjects: [S('onion', 300, 430, 1.1), S('potato', 485, 600, 0.55), S('carrot', 105, 630, 0.32)],
    props: ['hearts'],
  },
  'more-cake-please-love-your-tooth': {
    sky: 'warm',
    ground: 'meadow',
    subjects: [
      S('tooth', 330, 470, 1.3),
      S('cupcake', 330, 700, 0.3, { color: '#5a7ad8', frosting: '#ff9ec0' }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('hippo', 495, 590, 0.65),
    ],
    props: ['hearts'],
  },
  'race-that-ran-on-lunch': {
    sky: 'sunny',
    ground: 'hills',
    sun: [490, 100, 40],
    subjects: [
      S('broccoli', 215, 430, 0.62, { float: true }),
      S('burger', 335, 440, 0.5, { float: true }),
      S('lollipop', 450, 400, 0.6, { float: true, r: 10 }),
      S('lunchCart', 330, 570, 1.15, { shadowY: 124 }),
      kid(85, 610, 0.5, { pose: 'up', mouth: 'open' }),
    ],
    props: ['bunting'],
  },
  'i-dont-like-kids': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 180] },
    backdrop: [S('table', 300, 640, 1.1, { color: '#ffb35a' })],
    subjects: [
      S('greenBean', 370, 420, 1.05, { r: 8, mouth: 'o' }),
      kid(125, 580, 0.65, { pose: 'point', mouth: 'o' }),
    ],
    props: [],
  },
  'dumpling-who-got-bored': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('dumpling', 290, 530, 1, { mouth: 'o', shadowY: 100 }),
      S('house', 500, 470, 0.4),
      S('crow', 110, 250, 0.5, { float: true }),
    ],
    props: ['snow'],
  },
};
