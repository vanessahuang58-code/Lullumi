const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
export default {
  'mellow-moose-missing-hat': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      S('reindeer', 300, 470, 1.05, { color: '#8a5a3c', mouth: 'smile', sleepy: true }),
      S('leaf', 300, 300, 0.35, { color: '#e8743a', float: true }),
      S('bird', 480, 260, 0.3, { float: true }),
      kid(110, 620, 0.45, { pose: 'point' }),
    ],
    props: ['leaves'],
  },
  'where-did-blankie-go': {
    sky: 'day',
    ground: 'city',
    subjects: [
      S('quilt', 300, 430, 0.85, { r: -8 }),
      kid(120, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('duck', 480, 630, 0.4, { mouth: 'o' }),
    ],
    props: ['bubbles'],
  },
  'snuggle-sloth-went-to-the-moon': {
    sky: 'night',
    ground: 'moon',
    subjects: [
      S('sloth', 300, 450, 1.0, { sleepy: true }),
      S('rocket', 480, 330, 0.4, { color: '#c8a070', cardboard: true, float: true, r: 20 }),
      kid(110, 620, 0.45, { pajamas: true }),
      S('pup', 490, 630, 0.35, { color: '#ffe08a' }),
    ],
    props: [{ kind: 'zzz', x: 390, y: 290 }, 'stars'],
  },
  'library-book-that-opened-a-volcano': {
    sky: 'sunny',
    ground: 'beach',
    subjects: [
      S('volcano', 300, 400, 1.0),
      S('book', 470, 640, 0.4),
      kid(110, 620, 0.45, { mouth: 'o', pose: 'point' }),
      S('fox', 300, 640, 0.35),
    ],
  },
  'the-chalk-door': {
    sky: 'dusk',
    ground: 'town',
    subjects: [
      S('dragon', 300, 460, 0.9, { color: '#9ac8f0', mouth: 'smile' }),
      S('balloon', 470, 300, 0.45, { color: '#e8443a', float: true }),
      kid(110, 620, 0.45, { pose: 'up' }),
      S('crayon', 480, 640, 0.25, { color: '#5a8ae0', r: 60 }),
    ],
    props: ['colorPuffs'],
  },
  'year-day-is-called-night': {
    sky: 'sunny',
    ground: 'city',
    subjects: [
      S('fox', 300, 490, 1.0, { mouth: 'none' }),
      S('shoe', 300, 330, 0.55, { color: '#ffd36a', float: true }),
      kid(110, 620, 0.45, { pajamas: true }),
      S('shoe', 110, 500, 0.22, { color: '#5a8ae0', float: true }),
    ],
  },
  'treehouse-that-visited-the-dinosaurs': {
    sky: 'jungle',
    ground: 'jungle',
    subjects: [
      S('dino', 300, 470, 0.95, { color: '#8aa86a', extras: ['plates'], mouth: 'smile' }),
      S('egg', 470, 640, 0.3, { color: '#f3e6c8' }),
      kid(110, 620, 0.45),
      S('cat', 480, 470, 0.3, { color: '#9a9aa8', float: true }),
    ],
    props: ['leaves'],
  },
  'glow-crayon-at-midnight': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [470, 110, 40],
    subjects: [
      S('whale', 300, 500, 0.9, { sleepy: true }),
      S('boat', 300, 330, 0.4, { sail: '#fff6e3', float: true }),
      S('crayon', 130, 300, 0.3, { color: '#ffe08a', float: true, r: -30 }),
    ],
    props: ['stars', { kind: 'zzz', x: 430, y: 380 }],
  },
  'crab-with-the-shiniest-shell': {
    sky: 'sunny',
    ground: 'beach',
    subjects: [
      S('crab', 300, 470, 1.0, { mouth: 'smile' }),
      S('seashell', 480, 640, 0.3),
      kid(110, 620, 0.45, { hat: 'straw' }),
    ],
    props: ['sparkles'],
  },
  'sheep-with-a-squeaky-beep': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('sheep', 300, 460, 1.05, { mouth: 'open' }),
      S('shoe', 470, 640, 0.3, { color: '#ffd36a' }),
      S('flower', 300, 290, 0.25, { color: '#fff6f0', float: true, face: false }),
      kid(110, 620, 0.45, { mouth: 'open', pose: 'up' }),
    ],
    props: ['notes'],
  },
};
