const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'hippo-who-danced-differently': {
    sky: 'jungle',
    ground: 'jungle',
    subjects: [
      S('hippo', 300, 450, 1.1, { mouth: 'open', r: -6 }),
      kid(150, 615, 0.55, { pose: 'up' }),
      S('frog', 470, 650, 0.35, { mouth: 'smile' }),
      S('flamingo', 500, 330, 0.4, { float: true }),
    ],
    props: ['notes'],
  },
  'wobbly-wonder-machine': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 230] },
    subjects: [
      S('robot', 300, 430, 0.95, { color: '#e8c43a', accent: '#e8443a', wobbly: true }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'o' }),
      S('fox', 490, 630, 0.4),
      S('pancakes', 300, 170, 0.35, { n: 3, r: 15, float: true }),
    ],
    props: ['confetti'],
  },
  'oops-became-an-owl': {
    sky: 'dusk',
    ground: 'room',
    wall: { windowAt: [480, 220] },
    subjects: [
      S('owl', 300, 400, 1.0, {
        color: '#3a5aa8',
        belly: '#a8c0f0',
        wingColor: '#2a4a90',
        float: true,
      }),
      kid(110, 610, 0.55, { pose: 'point' }),
      S('cat', 300, 640, 0.35, { color: '#9a9aaa' }),
      S('crayon', 470, 640, 0.3, { color: '#3a5aa8' }),
    ],
    props: ['stars'],
  },
  'why-why-wren': {
    sky: 'day',
    ground: 'garden',
    sun: [490, 120, 40],
    subjects: [
      S('bird', 300, 420, 1.0, { color: '#a8743a', belly: '#f0d8b0', mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'o' }),
      S('raindrop', 480, 600, 0.4),
    ],
    props: ['rain'],
  },
  'most-perfect-mud-pie': {
    sky: 'sunny',
    ground: 'garden',
    sun: [500, 110, 40],
    subjects: [
      S('pot', 300, 545, 0.85, { color: '#b8b8c8', inside: '#7a5030', bubble: '#a8743a' }),
      kid(110, 590, 0.6, { pose: 'up', mouth: 'smile' }),
      S('acorn', 480, 640, 0.3),
    ],
    props: ['petals'],
  },
  'kind-little-ice-cream-van': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [500, 110, 40],
    subjects: [
      S('car', 300, 540, 1.0, { color: '#f0e6c8', face: true }),
      S('icecream', 300, 330, 0.5, { float: true }),
      kid(100, 610, 0.5, { pose: 'wave' }),
      S('cow', 500, 630, 0.4, { mouth: 'smile' }),
    ],
    props: ['sweets'],
  },
  'steamroller-who-rolled-too-slow': {
    sky: 'day',
    ground: 'town',
    subjects: [
      S('digger', 300, 470, 0.95),
      kid(110, 610, 0.5, { pose: 'point' }),
      S('snail', 480, 640, 0.35),
    ],
    props: ['bunting'],
  },
  'garbage-trucks-birthday': {
    sky: 'dawn',
    ground: 'town',
    subjects: [
      S('car', 300, 480, 1.0, { color: '#3aa8a0', big: true, face: true }),
      S('balloon', 320, 260, 0.5, { float: true }),
      kid(100, 610, 0.5, { pose: 'up', hat: 'party' }),
      S('cat', 500, 640, 0.35, { color: '#e8a050', sleepy: true }),
    ],
    props: ['confetti'],
  },
  'tow-truck-tilly': {
    sky: 'sunny',
    ground: 'hills',
    sun: [500, 110, 40],
    subjects: [
      S('car', 290, 540, 1.0, { color: '#e8443a', face: true, r: -6 }),
      kid(100, 610, 0.5, { pose: 'up' }),
      S('duck', 500, 640, 0.3),
      S('duck', 430, 660, 0.22),
    ],
    props: ['petals'],
  },
  'cool-koala-rainy-rocket-day': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      S('bear', 300, 450, 1.0, {
        color: '#a8a8b8',
        belly: '#e8e8f0',
        extras: ['glasses'],
        sleepy: true,
      }),
      S('rocket', 490, 330, 0.5, { fin: '#ff7aa8', float: true }),
      kid(110, 610, 0.5, { pose: 'wave' }),
      S('rainbow', 300, 170, 0.5, { float: true }),
    ],
    props: ['rain'],
  },
};
