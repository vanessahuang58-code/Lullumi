const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 590, s = 0.58, o = {}) => ({ kind: 'child', x, y, s, ...o });
export default {
  'why-is-the-sky-blue-ask-the-bots': {
    sky: 'day',
    ground: 'meadow',
    sun: [480, 120, 42],
    subjects: [
      S('robot', 300, 420, 0.85, { color: '#3fb8b0', accent: '#ffd36a' }),
      S('robot', 150, 300, 0.32, { color: '#e8443a', accent: '#2b2b38', float: true, r: -15 }),
      S('robot', 450, 290, 0.3, { color: '#ffd36a', accent: '#5a7ad8', float: true, r: 12 }),
      S('robot', 470, 470, 0.3, { color: '#6fd08a', accent: '#ff7a3a', float: true, r: -8 }),
      S('robot', 200, 200, 0.28, { color: '#9a6ae0', accent: '#ffffff', float: true, r: 10 }),
      kid(110, 610, 0.55, { pose: 'up', mouth: 'o' }),
    ],
    props: ['sparkles'],
  },
  'marble-run-through-the-house': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 230] },
    subjects: [
      S('ladder', 300, 420, 1.0),
      S('planet', 300, 270, 0.22, { color: '#3a6ae8', face: false, float: true }),
      kid(115, 600, 0.55, { pose: 'point' }),
      S('cat', 480, 620, 0.42, { color: '#9a9aa8' }),
      S('fox', 215, 650, 0.32),
    ],
    props: ['sparkles'],
  },
  'how-does-a-rainbow-get-made': {
    sky: 'day',
    ground: 'garden',
    sun: [90, 110, 38],
    backdrop: [S('rainbow', 300, 360, 1.3)],
    subjects: [
      kid(260, 560, 0.7, { pose: 'up', mouth: 'open' }),
      S('fox', 470, 620, 0.45),
      S('raindrop', 120, 620, 0.35),
    ],
    props: ['rain'],
  },
  'where-does-the-garbage-go': {
    sky: 'sunny',
    ground: 'hills',
    sun: [490, 110, 40],
    subjects: [
      S('car', 300, 470, 1.2, { color: '#4fb07a' }),
      kid(110, 600, 0.55, { pose: 'wave' }),
      S('bottle', 480, 630, 0.35, { color: '#8ac4ff' }),
    ],
    props: ['leaves'],
  },
  'excavator-field-trip': {
    sky: 'sunny',
    ground: 'hills',
    sun: [480, 110, 40],
    subjects: [
      S('digger', 300, 500, 1.05),
      kid(110, 600, 0.58, { hat: 'helmet', pose: 'point' }),
      S('blocks', 480, 640, 0.35),
    ],
    props: ['sparkles'],
  },
  'robot-who-asked-why': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [120, 230] },
    subjects: [
      S('robot', 300, 430, 1.0, { color: '#8ee0c0', accent: '#ffd36a', wobbly: true }),
      kid(115, 600, 0.55, { pose: 'wave' }),
      S('teapot', 480, 630, 0.38),
    ],
    props: ['sparkles'],
  },
  'build-a-boat-that-floats': {
    sky: 'day',
    ground: 'sea',
    sun: [480, 110, 40],
    subjects: [
      S('boat', 300, 460, 1.0, { sail: '#d8dde8', float: true }),
      kid(110, 590, 0.55, { pose: 'up' }),
      S('fox', 490, 600, 0.4, { float: true }),
    ],
    props: ['coins', 'bubbles'],
  },
  'squishy-science-fair': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 220] },
    subjects: [
      S('egg', 300, 380, 0.9, { color: '#ffe8b8', float: true, r: 10 }),
      S('volcano', 110, 600, 0.4),
      S('potato', 490, 640, 0.35),
      kid(300, 610, 0.5, { pose: 'up', mouth: 'open' }),
    ],
    props: ['confetti'],
  },
  'letter-that-lost-its-sound': {
    sky: 'sunny',
    ground: 'town',
    sun: [480, 110, 38],
    subjects: [
      S('bubble', 300, 380, 1.2, { color: '#ffb8c8', float: true }),
      kid(110, 600, 0.58, { pose: 'point', mouth: 'open' }),
      S('bee', 480, 560, 0.4, { float: true }),
    ],
    props: ['bubbles', 'notes'],
  },
  'number-nine-felt-too-big': {
    sky: 'festival',
    ground: 'town',
    subjects: [
      S('drum', 300, 470, 0.9),
      S('flag', 120, 420, 0.6, { color: '#9a4ab0' }),
      kid(470, 590, 0.58, { pose: 'wave' }),
    ],
    props: ['bunting', 'confetti'],
  },
};
