const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'sushi-who-ran-away': {
    sky: 'day',
    ground: 'city',
    sun: [500, 100, 36],
    backdrop: [S('train', 300, 300, 0.9, { color: '#f4f4f8', color2: '#3f6fd0' })],
    subjects: [
      S('egg', 300, 500, 0.7, { r: 90, color: '#fffaf0', stripe: '#ff8a5a', stripe2: '#ff9e70' }),
      kid(105, 600, 0.55, { pose: 'point', mouth: 'open' }),
      S('cat', 490, 630, 0.4, { color: '#fbfbf6', mouth: 'smile' }),
      S('fox', 480, 420, 0.32, { float: true }),
    ],
    props: ['petals'],
  },
  'gingerbread-astronaut': {
    sky: 'space',
    ground: 'moon',
    subjects: [
      S('star', 300, 400, 0.9, { mouth: 'open', sleepy: false, float: true }),
      kid(110, 600, 0.55, { pose: 'up', hat: 'helmet', mouth: 'open' }),
      S('rocket', 480, 560, 0.5, { r: 12 }),
      S('xmasTree', 500, 230, 0.3, { float: true }),
    ],
    props: ['stars'],
  },
  'wise-good-luck-dumpling': {
    sky: 'festival',
    ground: 'town',
    subjects: [
      S('egg', 300, 470, 0.85, { r: 90, color: '#fff3dc', stripe: '#f6e2b8', stripe2: '#ffd36a' }),
      kid(105, 600, 0.55, { pose: 'wave', mouth: 'o' }),
      S('bunny', 490, 620, 0.42, { mouth: 'open' }),
      S('paperLantern', 120, 230, 0.4, { color: '#e8443a', float: true }),
      S('paperLantern', 480, 210, 0.35, { color: '#e8443a', float: true }),
    ],
    props: ['coins', 'lanterns'],
  },
  'taco-who-followed-the-mariachis': {
    sky: 'sunny',
    ground: 'town',
    sun: [500, 100, 38],
    subjects: [
      S('hat', 300, 450, 0.9, { color: '#e8b44a', legs: true }),
      kid(105, 600, 0.55, { pose: 'up', hat: 'sombrero', mouth: 'open' }),
      S('fox', 490, 630, 0.4, { mouth: 'open' }),
    ],
    props: ['bunting', 'notes'],
  },
  'croissant-who-couldnt-stop-rolling': {
    sky: 'day',
    ground: 'city',
    sun: [90, 100, 32],
    backdrop: [S('tower', 470, 300, 0.6, { color: '#9a7a5a' })],
    subjects: [
      S('yam', 290, 500, 0.75, { r: -10 }),
      kid(100, 610, 0.52, { pose: 'point', mouth: 'open' }),
      S('poodle', 300, 340, 0.4, { float: true }),
      S('balloon', 470, 470, 0.4, { color: '#ffd36a', float: true }),
      S('paintbrush', 500, 660, 0.3, { r: 30 }),
    ],
    props: ['leaves'],
  },
  'pizza-slice-in-the-parade': {
    sky: 'sunny',
    ground: 'town',
    backdrop: [S('volcano', 470, 300, 0.6)],
    subjects: [
      S('pizza', 300, 450, 0.85, { r: 8 }),
      kid(105, 600, 0.55, { pose: 'up', mouth: 'open' }),
      S('drum', 490, 640, 0.38),
    ],
    props: ['confetti', 'bunting'],
  },
  'pretzel-tied-in-knots': {
    sky: 'day',
    ground: 'town',
    sun: [500, 100, 34],
    subjects: [
      S('ringCake', 300, 470, 0.75),
      kid(105, 600, 0.55, { pose: 'hug', mouth: 'smile' }),
      S('wolf', 490, 610, 0.45, { mouth: 'smile' }),
    ],
    props: ['notes'],
  },
  'the-dancing-churro': {
    sky: 'sunset',
    ground: 'town',
    subjects: [
      S('crayon', 300, 440, 0.9, { color: '#d8944a', r: -25 }),
      kid(105, 600, 0.55, { pose: 'up', mouth: 'open' }),
      S('teacup', 490, 640, 0.4, { color: '#ffffff', inside: '#5a3222' }),
    ],
    props: ['notes', 'confetti'],
  },
  'bao-afraid-of-the-steam': {
    sky: 'warm',
    ground: 'room',
    wall: { windowAt: [470, 220] },
    subjects: [
      S('cloudFriend', 300, 450, 0.8, { color: '#fffaf2' }),
      kid(105, 600, 0.55, { pose: 'hug', mouth: 'smile' }),
      S('teapot', 490, 640, 0.35, { color: '#5fae8a' }),
    ],
    props: ['bubbles'],
  },
  'mochi-who-stretched-too-far': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('egg', 300, 520, 0.7, { r: 90, color: '#ffffff', stripe: '#ffffff', stripe2: '#ffffff' }),
      S('egg', 300, 400, 0.5, { r: 90, color: '#ffffff', stripe: '#ffffff', stripe2: '#ffffff' }),
      S('pumpkin', 300, 335, 0.18, { color: '#ff9a3a' }),
      kid(105, 600, 0.55, { pose: 'wave', hat: 'beanie', mouth: 'open' }),
      S('pup', 490, 630, 0.4, { color: '#2b2b38', sleepy: true }),
    ],
    props: ['snow'],
  },
  'pancake-who-flipped-to-the-moon': {
    sky: 'night',
    ground: 'clouds',
    subjects: [
      S('bigMoon', 300, 330, 0.9, { sleepy: true, float: true }),
      S('pancakes', 300, 540, 0.6, { n: 1, float: true }),
      kid(110, 610, 0.52, { pose: 'wave', hat: 'nightcap', sleepy: true }),
      luna(490, 600, 0.4, { sleepy: true }),
    ],
    props: ['zzz', 'stars'],
  },
  'avocado-who-lost-her-pit': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 220] },
    subjects: [
      S('egg', 300, 450, 0.85, { color: '#a8d468', stripe: '#c8e890', stripe2: '#8ac04a' }),
      kid(105, 600, 0.55, { pose: 'point', mouth: 'o' }),
      S('cat', 490, 630, 0.4, { color: '#3a4a8a', hat: 'pirate', mouth: 'smile' }),
      S('seed', 470, 330, 0.35, { float: true, mouth: 'smile' }),
      S('magnifier', 140, 330, 0.3, { float: true }),
    ],
    props: ['sparkles'],
  },
};
