const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'beach-day-that-kept-blowing-away': {
    sky: 'sunny',
    ground: 'beach',
    sun: [500, 100, 40],
    subjects: [
      S('kite', 300, 300, 1.0, { color: '#e8443a', color2: '#ffd36a', float: true, r: -12 }),
      kid(120, 590, 0.6, { pose: 'up', mouth: 'open' }),
      S('umbrella', 470, 470, 0.55, { color: '#e8443a', r: 35, float: true }),
      S('sandcastle', 470, 660, 0.4),
    ],
    props: ['leaves'],
  },
  'grandparents-pretend-parade': {
    sky: 'day',
    ground: 'town',
    sun: [90, 100, 34],
    subjects: [
      S('wagon', 320, 540, 0.85),
      kid(110, 590, 0.6, { pose: 'up', hat: 'crown', mouth: 'open' }),
      S('drum', 490, 640, 0.35),
    ],
    props: ['bunting', 'leaves'],
  },
  'birthday-party-for-the-dog': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [460, 220] },
    subjects: [
      S('pup', 300, 450, 1.1, { color: '#d9b48c', hat: 'party', mouth: 'open' }),
      kid(110, 600, 0.58, { pose: 'hug', mouth: 'smile' }),
      S('cake', 480, 640, 0.42, { color: '#ff9a4a', color2: '#ffb87a', face: false }),
      S('cat', 110, 300, 0.3, { color: '#9a9aa8', mouth: 'smile' }),
    ],
    props: ['bubbles', 'bunting'],
  },
  'monster-who-couldnt-share-crayons': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      S('monster', 300, 440, 1.1, { color: '#3a6ae0', belly: '#9ab8f8', mouth: 'open' }),
      kid(110, 600, 0.56, { pose: 'point', mouth: 'smile' }),
      S('crayon', 470, 640, 0.32, { color: '#ffd36a', r: 20 }),
      S('crayon', 530, 650, 0.28, { color: '#3a6ae0', r: -15 }),
    ],
    props: ['colorPuffs'],
  },
  'baby-brothers-very-loud-day': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      kid(270, 470, 0.9, { pose: 'wave', mouth: 'open' }),
      kid(460, 610, 0.45, { look: 3, pose: 'up', mouth: 'open' }),
      S('giraffe', 110, 630, 0.35, { color: '#ffd36a' }),
    ],
    props: ['notes', 'hearts'],
  },
  'monster-next-door-bakes-muffins': {
    sky: 'sunny',
    ground: 'town',
    sun: [500, 100, 38],
    subjects: [
      S('monster', 300, 470, 1.1, {
        color: '#6aa85a',
        belly: '#b8e0a0',
        ears: 'tiny',
        mouth: 'smile',
      }),
      kid(110, 600, 0.58, { pose: 'up', mouth: 'open' }),
      S('cupcake', 485, 640, 0.5, { color: '#f0c66a', frosting: '#8a6ad8', face: false }),
    ],
    props: ['confetti'],
  },
  'little-whales-bath-bubble-song': {
    sky: 'under',
    ground: 'seabed',
    subjects: [
      S('whale', 300, 420, 1.1, { color: '#8ac8f0', float: true }),
      S('crab', 470, 640, 0.35, { mouth: 'smile' }),
      S('bubble', 130, 220, 0.35, { float: true }),
    ],
    props: ['bubbles', 'notes'],
  },
  'lunchbox-detectives': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [450, 220] },
    subjects: [
      S('magpie', 300, 440, 1.0, {
        color: '#2e2e46',
        belly: '#44445e',
        facePatch: '#44445e',
        wingColor: '#4a3a7a',
        mouth: 'smile',
      }),
      kid(110, 600, 0.56, { pose: 'point', mouth: 'o' }),
      S('cat', 480, 630, 0.4, { color: '#9a9aa8' }),
      S('magnifier', 230, 680, 0.25, { r: -20 }),
    ],
    props: ['coins'],
  },
  'talking-plush-who-lost-its-voice': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      S('owl', 300, 450, 1.05, { color: '#c8945a', belly: '#f0d8b0', mouth: 'open' }),
      kid(110, 600, 0.58, { pose: 'hug', mouth: 'smile' }),
      S('book', 480, 640, 0.42),
    ],
    props: ['notes'],
  },
  'last-episode-before-bed': {
    sky: 'deepnight',
    ground: 'room',
    wall: { windowAt: [460, 200] },
    subjects: [
      luna(300, 450, 1.0, { mouth: 'yawn', glow: true }),
      kid(110, 600, 0.58, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      S('nightLight', 480, 640, 0.35),
    ],
    props: ['zzz', 'stars'],
  },
};
