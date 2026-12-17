const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'zibble-zabble-zoo': {
    sky: 'day',
    ground: 'hills',
    sun: [490, 110, 38],
    subjects: [
      S('monster', 300, 440, 1.0, { color: '#f6d04a', mouth: 'open' }),
      kid(120, 590, 0.62, { pose: 'point', mouth: 'o', hat: 'straw' }),
      S('goat', 485, 600, 0.5, { color: '#4fb0a8', mouth: 'smile' }),
      S('sock', 230, 700, 0.18, { color: '#ff7a6a', stripe: '#fff6e3', r: -20 }),
      S('sock', 330, 715, 0.16, { color: '#ff7a6a', stripe: '#fff6e3', r: 15 }),
    ],
    props: ['notes'],
  },
  'hats-on-a-hippo': {
    sky: 'sunny',
    ground: 'town',
    sun: [500, 100, 36],
    subjects: [
      S('hippo', 300, 540, 0.95, { color: '#b8a2e0', mouth: 'smile' }),
      S('hat', 300, 400, 0.36, { color: '#ffd36a', float: true, r: -6 }),
      S('hat', 325, 315, 0.3, { color: '#4fb07a', float: true, r: 14 }),
      S('hat', 292, 240, 0.26, { color: '#e86a7a', float: true, r: -16 }),
      kid(110, 610, 0.55, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['bunting'],
  },
  'what-will-the-wumbleberry-be': {
    sky: 'day',
    ground: 'garden',
    sun: [480, 110, 36],
    subjects: [
      S('tree', 300, 430, 1.0),
      kid(120, 600, 0.58, { pose: 'up', mouth: 'o' }),
      S('fox', 480, 625, 0.42, { mouth: 'smile' }),
      S('seed', 300, 680, 0.25, { color: '#ff8fb0' }),
    ],
    props: ['petals'],
  },
  'try-it-tib': {
    sky: 'day',
    ground: 'meadow',
    sun: [90, 110, 34],
    backdrop: [S('kite', 470, 200, 0.55, { color: '#e8443a', color2: '#ffd36a', float: true })],
    subjects: [
      S('monster', 300, 450, 1.05, { color: '#d8c0a0', mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'smile' }),
      S('soup', 300, 650, 0.4),
      S('frog', 490, 630, 0.4, { mouth: 'smile' }),
    ],
    props: ['colorPuffs'],
  },
  'road-that-went-every-way': {
    sky: 'dawn',
    ground: 'hills',
    backdrop: [S('rainbow', 300, 330, 1.1, { float: true })],
    subjects: [
      kid(300, 520, 0.85, { pose: 'wave', mouth: 'smile' }),
      S('crayon', 130, 620, 0.4, { color: '#9a9aa8', r: -20 }),
      S('bird', 470, 380, 0.45, { float: true }),
    ],
    props: ['petals'],
  },
  'socks-have-something-to-say': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      S('sock', 300, 430, 0.95, { color: '#e8443a', stripe: '#fff6e3', face: true }),
      kid(110, 610, 0.55, { pose: 'point', mouth: 'o' }),
      S('sock', 470, 600, 0.45, { color: '#c8a8f0', stripe: '#e8d8ff', face: true, r: 10 }),
      S('sock', 240, 680, 0.3, { color: '#6ab07a', stripe: '#8ad0a0', r: -15 }),
    ],
    props: ['confetti'],
  },
  'dear-moon-love-night-light': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [450, 200] },
    moon: [460, 190, 46],
    subjects: [
      S('nightLight', 270, 480, 0.85, { sleepy: true }),
      kid(110, 610, 0.55, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      luna(480, 560, 0.45, { float: true, sleepy: true }),
    ],
    props: ['zzz', 'stars'],
  },
  'toys-went-on-strike': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      S('bear', 300, 440, 1.0, { mouth: 'open' }),
      kid(110, 610, 0.55, { pose: 'point', mouth: 'o' }),
      S('blocks', 470, 640, 0.4),
      S('soccer', 230, 690, 0.22),
      S('flag', 410, 330, 0.4, { color: '#e8443a', float: true }),
    ],
    props: ['confetti'],
  },
  'postcards-from-a-runaway-kite': {
    sky: 'day',
    ground: 'beach',
    sun: [90, 110, 34],
    subjects: [
      S('kite', 330, 300, 0.95, {
        color: '#e8443a',
        color2: '#ffd36a',
        color3: '#5a8ae0',
        face: true,
        float: true,
        r: 12,
      }),
      kid(120, 600, 0.6, { pose: 'up', mouth: 'smile' }),
      S('fox', 480, 630, 0.42, { mouth: 'open' }),
      S('map', 300, 670, 0.35),
    ],
    props: ['leaves'],
  },
  'vegetables-wrote-a-complaint': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    backdrop: [S('table', 300, 600, 1, { color: '#e05a5a', dots: '#fff6e3' })],
    subjects: [
      S('carrot', 300, 420, 0.9, { r: -8 }),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'o' }),
      S('potato', 470, 480, 0.4),
      S('pea', 190, 500, 0.3),
      S('magnifier', 480, 640, 0.3),
    ],
    props: ['notes'],
  },
};
