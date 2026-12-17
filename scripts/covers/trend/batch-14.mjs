const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'sticker-for-listening': {
    sky: 'day',
    ground: 'hills',
    sun: [490, 110, 38],
    backdrop: [S('house', 470, 330, 0.45, { color: '#6ab07a' })],
    subjects: [
      S('pup', 290, 430, 1.25, { color: '#d8a868', belly: '#f6e2c0', mouth: 'smile' }),
      kid(105, 610, 0.52, { pose: 'up', mouth: 'open' }),
      S('cake', 475, 640, 0.38, { color: '#f6d88a' }),
      S('hedgehog', 380, 680, 0.3),
    ],
    props: ['stars'],
  },
  'squeeze-the-lemon': {
    sky: 'sunny',
    ground: 'garden',
    sun: [490, 110, 40],
    subjects: [
      S('wolf', 300, 440, 1.1, { mouth: 'smile' }),
      kid(105, 610, 0.52, { pose: 'hug', mouth: 'smile' }),
      S('planet', 470, 640, 0.3, { color: '#ffe03a', r: 80, mouth: 'smile' }),
      S('blocks', 490, 300, 0.3, { float: true }),
    ],
    props: ['petals'],
  },
  'when-something-new-happens': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      S('bunny', 300, 440, 1.1, { mouth: 'o' }),
      kid(105, 610, 0.52, { pose: 'wave', mouth: 'smile' }),
      S('drum', 480, 645, 0.4),
    ],
    props: ['notes'],
  },
  'grown-ups-come-back': {
    sky: 'dawn',
    ground: 'town',
    backdrop: [S('house', 300, 300, 0.7, { color: '#f0b8a0' })],
    subjects: [
      kid(300, 500, 0.95, { pose: 'up', mouth: 'smile' }),
      S('paintbrush', 490, 660, 0.3, { r: 20 }),
    ],
    props: ['hearts'],
  },
  'bike-with-no-pedals': {
    sky: 'day',
    ground: 'meadow',
    sun: [90, 110, 36],
    backdrop: [S('tree', 480, 330, 0.7)],
    subjects: [
      kid(290, 480, 0.95, { pose: 'up', mouth: 'open' }),
      S('icecream', 480, 640, 0.38),
      S('leaf', 110, 640, 0.35, { r: 30 }),
    ],
    props: ['leaves'],
  },
  'wiggle-your-wings-little-moth': {
    sky: 'night',
    ground: 'garden',
    moon: [470, 120, 46],
    subjects: [
      S('moth', 300, 400, 1.1, { float: true, mouth: 'smile' }),
      S('moth', 150, 300, 0.35, { float: true, r: -15 }),
      kid(110, 610, 0.52, { pajamas: true, pose: 'up', mouth: 'yawn' }),
      luna(480, 630, 0.42),
    ],
    props: ['stardust', 'zzz'],
  },
  'dance-off-at-the-dino-disco': {
    sky: 'festival',
    ground: 'jungle',
    subjects: [
      S('dino', 300, 430, 1.2, { mouth: 'open' }),
      kid(105, 610, 0.52, { pose: 'up', mouth: 'open' }),
      S('dino', 480, 640, 0.4, { color: '#b8a0e0', belly: '#efe6ff', mouth: 'smile' }),
    ],
    props: ['confetti'],
  },
  'clap-stomp-wiggle-rocket': {
    sky: 'space',
    ground: 'moon',
    backdrop: [S('planet', 480, 150, 0.6, { color: '#ff9ad0', face: false })],
    subjects: [
      S('rocket', 300, 400, 1.05, { color: '#ff8ab8' }),
      kid(105, 610, 0.52, { hat: 'helmet', pose: 'up', mouth: 'open' }),
      S('cat', 480, 630, 0.42, { color: '#9aa0b0' }),
      S('alien', 140, 300, 0.32, { float: true }),
    ],
    props: ['stars'],
  },
  'rub-a-dub-submarine': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      kid(200, 440, 0.72, { pose: 'up', mouth: 'smile' }),
      S('bathtub', 300, 590, 0.95),
      S('crab', 480, 690, 0.3),
    ],
    props: ['bubbles'],
  },
  'first-words-farm-parade': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [480, 110, 40],
    backdrop: [S('flower', 520, 360, 0.6, { color: '#ffd23a' })],
    subjects: [
      S('goose', 300, 430, 1.15, { mouth: 'open' }),
      kid(105, 610, 0.52, { pose: 'up', mouth: 'open' }),
      S('cow', 480, 640, 0.42),
    ],
    props: ['bunting'],
  },
};
