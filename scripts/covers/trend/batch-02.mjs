const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'pebble-crab-and-the-echo-shell': {
    sky: 'sunny',
    ground: 'beach',
    sun: [490, 110, 42],
    subjects: [
      S('seashell', 300, 430, 1.0, { color: '#ffe8d8', r: -10 }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'open' }),
      S('crab', 340, 610, 0.65, { color: '#c8a090', mouth: 'open' }),
      S('bird', 470, 250, 0.4, { float: true }),
    ],
    props: ['notes'],
  },
  'who-else-fits-in-the-teacup-boat': {
    sky: 'day',
    ground: 'sea',
    sun: [500, 100, 36],
    subjects: [
      S('teacup', 300, 470, 1.05, { color: '#e8f0ff', float: true }),
      kid(250, 380, 0.38, { pose: 'wave', mouth: 'smile', float: true }),
      S('bear', 360, 370, 0.4, { float: true }),
      S('frog', 470, 470, 0.3, { float: true }),
      S('goose', 130, 450, 0.35, { float: true }),
    ],
    props: ['petals'],
  },
  'snail-who-rode-a-comet': {
    sky: 'space',
    ground: 'clouds',
    backdrop: [S('planet', 480, 160, 0.55, { color: '#e8b0d8', face: false })],
    subjects: [
      S('star', 300, 420, 1.1, { float: true, mouth: 'open' }),
      S('snail', 300, 330, 0.55, { float: true }),
      kid(110, 600, 0.5, { pose: 'up', mouth: 'o' }),
      luna(480, 620, 0.42),
    ],
    props: ['stardust'],
  },
  'lost-leaf-boat': {
    sky: 'sunset',
    ground: 'sea',
    subjects: [
      S('leaf', 300, 470, 1.0, { color: '#e0602a', float: true, r: 10 }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('fox', 480, 620, 0.45),
      S('flower', 120, 330, 0.4, { color: '#e8505a' }),
    ],
    props: ['leaves'],
  },
  'witch-who-sneezed-spells': {
    sky: 'dusk',
    ground: 'town',
    moon: [480, 110, 36],
    subjects: [
      S('cat', 300, 450, 1.0, { color: '#a05ae0', belly: '#d8b8ff', hat: 'wizard', mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'o' }),
      S('broom', 470, 560, 0.6, { r: 25, float: true }),
    ],
    props: ['sparkles', 'colorPuffs'],
  },
  'owl-who-lost-her-hoot': {
    sky: 'night',
    ground: 'forest',
    moon: [470, 110, 42],
    subjects: [
      S('owl', 300, 440, 1.05, { color: '#a8865a', belly: '#f0e0c0', mouth: 'o' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'point' }),
      luna(480, 620, 0.42),
    ],
    props: ['fireflies', 'notes'],
  },
  'hungry-rumble-in-the-wood': {
    sky: 'day',
    ground: 'forest',
    sun: [490, 100, 38],
    subjects: [
      S('bear', 300, 440, 1.1, { hat: 'nightcap', mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'open' }),
      S('badger', 480, 620, 0.42),
      S('magnifier', 200, 650, 0.3),
    ],
    props: ['leaves'],
  },
  'tiptoe-through-the-sleeping-town': {
    sky: 'deepnight',
    ground: 'town',
    moon: [470, 110, 40],
    subjects: [
      S('cat', 300, 460, 0.9, { color: '#9aa0b0', belly: '#ffffff', sleepy: true }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'hug' }),
      luna(480, 620, 0.42),
    ],
    props: ['zzz', 'stars'],
  },
  'monster-who-was-scared-of-kids': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [490, 100, 40],
    backdrop: [S('swing', 470, 330, 0.6)],
    subjects: [
      S('monster', 300, 450, 1.0, { color: '#6ab85a', ears: 'tiny', mouth: 'o' }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('butterfly', 380, 300, 0.3, { float: true }),
    ],
    props: ['hearts'],
  },
  'whale-who-wanted-legs': {
    sky: 'sunny',
    ground: 'beach',
    sun: [490, 100, 40],
    subjects: [
      S('whale', 300, 420, 1.15, { color: '#6a9ae8', float: true }),
      kid(110, 610, 0.55, { pose: 'up', mouth: 'open' }),
      S('goat', 480, 620, 0.42),
      S('balloon', 480, 260, 0.4, { color: '#ff7aa8', float: true }),
    ],
    props: ['bunting'],
  },
};
