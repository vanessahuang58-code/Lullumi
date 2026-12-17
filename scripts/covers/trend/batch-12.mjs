const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'lunas-star-rescue-squad': {
    sky: 'day',
    ground: 'sea',
    sun: [90, 110, 36],
    backdrop: [S('lighthouse', 470, 330, 0.75, { float: true })],
    subjects: [
      S('cat', 280, 420, 0.95, { color: '#f2a03a', belly: '#fff6e3', mouth: 'o', float: true }),
      S('boat', 140, 640, 0.42, { sail: '#ffd36a', float: true }),
      luna(470, 610, 0.42, { float: true }),
      S('wolf', 120, 470, 0.35, { color: '#9a9ab0', float: true }),
    ],
    props: ['bubbles'],
  },
  'cuddle-crew-missing-purr': {
    sky: 'day',
    ground: 'town',
    sun: [490, 110, 36],
    subjects: [
      S('cat', 300, 420, 1.1, { color: '#f2a03a', belly: '#fff6e3', hat: 'crown', sleepy: true }),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'o' }),
      S('pup', 480, 630, 0.42, { color: '#a8743e', belly: '#e8c8a0', mouth: 'smile' }),
      S('magnifier', 490, 470, 0.3, { float: true }),
    ],
    props: ['hearts'],
  },
  'super-snack-squad': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [490, 110, 40],
    subjects: [
      S('sandwich', 300, 420, 1.0, { float: true }),
      kid(105, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('fox', 480, 630, 0.42, { mouth: 'open' }),
      S('bunny', 470, 470, 0.3, { color: '#c8c4d8', float: true }),
    ],
    props: ['sweets'],
  },
  'no-job-too-tiny': {
    sky: 'dawn',
    ground: 'garden',
    backdrop: [S('flower', 470, 360, 0.8, { color: '#b38cff', face: false })],
    subjects: [
      S('leaf', 290, 430, 1.1, { color: '#7ac45a', mouth: 'smile', float: true }),
      kid(115, 600, 0.5, { pose: 'up', hat: 'helmet', mouth: 'smile' }),
      S('snail', 470, 640, 0.35),
      S('acorn', 300, 250, 0.3, { float: true }),
    ],
    props: ['petals'],
  },
  'night-watch-owls': {
    sky: 'night',
    ground: 'town',
    moon: [470, 120, 40],
    subjects: [
      S('owl', 300, 420, 1.05, { color: '#c8a87a', belly: '#f6ead0' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'wave', mouth: 'smile' }),
      S('hedgehog', 480, 640, 0.35, { sleepy: true }),
      S('owl', 470, 470, 0.3, { color: '#9a9ab0', float: true }),
    ],
    props: ['stars'],
  },
  'captain-kindly-and-the-kitten-express': {
    sky: 'day',
    ground: 'hills',
    sun: [90, 110, 36],
    subjects: [
      S('train', 320, 430, 0.95, { color: '#4fb07a', color2: '#f6d19d' }),
      kid(105, 610, 0.5, { pose: 'wave', mouth: 'smile' }),
      S('cat', 480, 640, 0.35, { color: '#3a3a4a', hat: 'straw' }),
      S('cat', 400, 660, 0.28, { color: '#e8b86a' }),
    ],
    props: ['bunting'],
  },
  'hero-who-helped-quietly': {
    sky: 'day',
    ground: 'town',
    sun: [480, 110, 36],
    subjects: [
      kid(300, 430, 0.9, { look: 3, pose: 'hug', mouth: 'smile' }),
      kid(110, 600, 0.5, { pose: 'wave', mouth: 'smile' }),
      S('bird', 480, 620, 0.35, { color: '#c8905a' }),
      S('bird', 470, 470, 0.25, { color: '#a8743e', float: true }),
    ],
    props: ['notes', 'hearts'],
  },
  'spider-who-knitted-a-bridge': {
    sky: 'dawn',
    ground: 'forest',
    subjects: [
      S('hare', 300, 430, 1.0, { color: '#a8743e' }),
      kid(110, 600, 0.5, { pose: 'up', mouth: 'smile' }),
      S('lantern', 480, 470, 0.35, { float: true }),
      S('goose', 480, 640, 0.38),
    ],
    props: ['leaves'],
  },
  'rescue-rangers-rainbow-reef': {
    sky: 'under',
    ground: 'seabed',
    subjects: [
      S('octopus', 300, 420, 1.05, { color: '#ff8a9a', float: true }),
      S('turtle', 120, 600, 0.4, { float: true }),
      S('fish', 480, 250, 0.45, { color: '#f2a03a', float: true }),
      S('crab', 470, 640, 0.38),
    ],
    props: ['bubbles', 'fish'],
  },
  'lifeguard-seals': {
    sky: 'sunny',
    ground: 'beach',
    sun: [490, 110, 40],
    subjects: [
      S('otter', 300, 430, 1.05, { color: '#8a8aa0', belly: '#c8c8d8', mouth: 'open' }),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'open' }),
      S('turtle', 480, 640, 0.35),
      S('sandcastle', 490, 520, 0.4),
    ],
    props: [],
  },
};
