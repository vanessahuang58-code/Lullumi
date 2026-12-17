const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'dinosaur-day-care': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('dino', 300, 430, 1.15, {
        color: '#9cc48a',
        belly: '#f0f0d0',
        mouth: 'smile',
        sleepy: true,
      }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'smile' }),
      S('dino', 470, 630, 0.42, { color: '#f2a03a', mouth: 'open' }),
      S('blocks', 300, 680, 0.3),
    ],
    props: ['leaves', 'zzz'],
  },
  'monster-truck-tea-party': {
    sky: 'sunny',
    ground: 'hills',
    sun: [500, 110, 40],
    subjects: [
      S('car', 300, 470, 1.15, { color: '#e8443a', big: true, face: true }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('teacup', 480, 640, 0.42, { color: '#ff9ab8' }),
      S('teapot', 300, 300, 0.4, { color: '#5a8ae0', float: true }),
    ],
    props: ['confetti'],
  },
  'little-puffins-first-fish': {
    sky: 'dawn',
    ground: 'sea',
    sun: [460, 300, 50],
    subjects: [
      S('penguin', 300, 450, 1.0, { mouth: 'smile', beakColor: '#ff7a2a' }),
      S('fish', 470, 600, 0.35, { color: '#c8d4e8', float: true }),
      S('penguin', 120, 560, 0.55, { mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
  'sleepy-sea-cliff': {
    sky: 'dusk',
    ground: 'beach',
    moon: [480, 110, 36],
    backdrop: [S('lighthouse', 300, 380, 0.9)],
    subjects: [
      kid(150, 600, 0.6, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      S('boat', 480, 600, 0.4, { sail: '#e8443a', float: true }),
    ],
    props: ['stars', 'zzz'],
  },
  'hedgehogs-night-walk': {
    sky: 'dusk',
    ground: 'garden',
    moon: [480, 110, 34],
    subjects: [
      S('hedgehog', 300, 520, 1.0, { mouth: 'smile' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'point', mouth: 'o' }),
      S('owl', 490, 330, 0.38, { float: true }),
      S('moth', 450, 560, 0.3, { float: true }),
    ],
    props: ['stars', 'leaves'],
  },
  'fox-cub-who-followed-the-moon': {
    sky: 'night',
    ground: 'meadow',
    backdrop: [S('bigMoon', 300, 220, 0.8)],
    subjects: [
      S('fox', 300, 520, 0.95, { mouth: 'o' }),
      kid(480, 620, 0.45, { pajamas: true, pose: 'wave' }),
    ],
    props: ['stars'],
  },
  'toolbox-of-silly-surprises': {
    sky: 'sunny',
    ground: 'hills',
    backdrop: [S('tree', 470, 330, 0.9)],
    subjects: [
      S('suitcase', 300, 520, 1.0, { color: '#e8443a' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'open' }),
      S('duck', 470, 640, 0.38, { color: '#ffd23a' }),
      S('goat', 470, 210, 0.32, { float: true }),
    ],
    props: ['sparkles'],
  },
  'ask-the-map-owl': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      S('owl', 300, 430, 1.0, {
        color: '#c8945a',
        belly: '#f0d8b0',
        extras: ['glasses'],
        mouth: 'open',
      }),
      S('map', 300, 640, 0.45, { r: 180 }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'open' }),
      S('bird', 480, 600, 0.35, { color: '#5aa8e8' }),
    ],
    props: ['leaves'],
  },
  'clubhouse-in-the-clouds': {
    sky: 'day',
    ground: 'clouds',
    subjects: [
      S('house', 300, 440, 1.0, { color: '#c8945a', float: true }),
      S('umbrella', 450, 260, 0.5, { color: '#ffd23a', r: 20, float: true }),
      kid(110, 590, 0.55, { pose: 'up', hat: 'pirate' }),
      S('cat', 480, 620, 0.4, { color: '#9a9aaa' }),
    ],
    props: ['bubbles'],
  },
  'snow-day-fort-trouble': {
    sky: 'snowy',
    ground: 'snow',
    backdrop: [S('castle', 300, 360, 0.6, { color: '#e8f0ff' })],
    subjects: [
      kid(300, 560, 0.65, { pose: 'up', hat: 'beanie', mouth: 'open' }),
      S('teacup', 110, 640, 0.35, { color: '#a8603a' }),
      kid(480, 610, 0.45, { look: 2, hat: 'beanie', pose: 'wave' }),
    ],
    props: ['snow'],
  },
};
