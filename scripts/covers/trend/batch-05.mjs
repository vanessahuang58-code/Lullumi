const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'monday-seed-sunday-sunflower': {
    sky: 'sunny',
    ground: 'garden',
    sun: [490, 110, 44],
    subjects: [
      S('flower', 300, 330, 1.25, { color: '#ffcc2a' }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'o' }),
      S('squirrel', 490, 620, 0.45, { mouth: 'smile' }),
      S('seed', 395, 690, 0.22, { mouth: 'smile' }),
    ],
    props: ['leaves'],
  },
  'seven-days-of-snacks-for-a-snail': {
    sky: 'day',
    ground: 'garden',
    sun: [90, 110, 36],
    subjects: [
      S('snail', 300, 450, 1.15, { shell: '#b07a48', body: '#c8e08a' }),
      kid(110, 590, 0.56, { pose: 'point', mouth: 'smile' }),
      S('leaf', 480, 600, 0.45, { color: '#7ac45a' }),
      S('crayon', 470, 690, 0.3, { color: '#9a5ad8', r: 30 }),
    ],
    props: ['petals'],
  },
  'ten-moons-sleeping': {
    sky: 'night',
    ground: 'clouds',
    backdrop: [
      S('bigMoon', 100, 170, 0.28, { float: true }),
      S('bigMoon', 220, 110, 0.22, { float: true }),
      S('bigMoon', 380, 110, 0.24, { float: true }),
      S('bigMoon', 500, 180, 0.3, { float: true }),
      S('bigMoon', 160, 290, 0.2, { float: true }),
      S('bigMoon', 450, 300, 0.2, { float: true }),
    ],
    subjects: [
      S('bigMoon', 300, 450, 0.95, { float: true, nightcap: true }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      luna(490, 625, 0.42),
    ],
    props: ['zzz', 'stars'],
  },
  'tadpoles-big-week': {
    sky: 'day',
    ground: 'meadow',
    sun: [490, 110, 40],
    subjects: [
      S('frog', 300, 450, 1.1, { mouth: 'open' }),
      kid(110, 590, 0.56, { pose: 'wave', mouth: 'smile' }),
      S('duck', 490, 620, 0.42),
    ],
    props: ['bubbles'],
  },
  'puppy-who-counted-everything': {
    sky: 'sunny',
    ground: 'town',
    sun: [90, 100, 36],
    backdrop: [
      S('bubble', 130, 220, 0.35, { color: '#b8e0ff', float: true }),
      S('bubble', 470, 200, 0.45, { color: '#ffb8e0', float: true }),
      S('bubble', 330, 160, 0.25, { color: '#d8f0b8', float: true }),
    ],
    subjects: [
      S('pup', 300, 460, 1.1, { color: '#f6ecd8', mouth: 'open' }),
      kid(110, 595, 0.56, { pose: 'up', mouth: 'o' }),
      S('shoe', 470, 700, 0.3, { color: '#e8443a' }),
    ],
    props: ['bubbles'],
  },
  'goodnight-spaceship': {
    sky: 'space',
    ground: 'space',
    backdrop: [S('planet', 470, 160, 0.6, { color: '#6ac46a', ring: true, sleepy: true })],
    subjects: [
      S('robot', 300, 460, 0.95, { color: '#c8d4e8', accent: '#5aa8e8' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'wave', mouth: 'smile' }),
      luna(490, 625, 0.4),
      S('sock', 150, 260, 0.35, { float: true, r: -20, color: '#e8443a' }),
    ],
    props: ['stars'],
  },
  'goodnight-playground': {
    sky: 'dusk',
    ground: 'garden',
    moon: [480, 110, 34],
    subjects: [
      S('swing', 320, 430, 0.72, { mouth: 'smile' }),
      kid(95, 610, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('nightLight', 490, 610, 0.4),
    ],
    props: ['fireflies'],
  },
  'i-love-you-more-than-moon-pie': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [450, 220] },
    subjects: [
      S('heart', 300, 400, 0.9, { float: true, color: '#e86a8a' }),
      kid(140, 600, 0.6, { pajamas: true, pose: 'up', mouth: 'smile' }),
      S('cake', 470, 640, 0.35, { color: '#8a5ab8' }),
    ],
    props: ['hearts'],
  },
  'glow-that-stretches': {
    sky: 'deepnight',
    ground: 'hills',
    moon: [480, 110, 40],
    backdrop: [S('house', 120, 330, 0.3)],
    subjects: [
      S('heart', 300, 420, 0.75, { float: true, color: '#f6c66a' }),
      kid(120, 600, 0.56, { pajamas: true, pose: 'hug', mouth: 'smile' }),
      luna(490, 625, 0.42),
    ],
    props: ['stardust', 'stars'],
  },
  'hurry-up-moonbeam': {
    sky: 'night',
    ground: 'forest',
    moon: [480, 110, 44, true],
    subjects: [
      S('owl', 300, 440, 1.05, { mouth: 'smile' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'wave', mouth: 'smile' }),
      S('owl', 470, 640, 0.42, { color: '#f0e4cc' }),
      S('jar', 210, 250, 0.4, { color: '#e8f0ff', float: true }),
    ],
    props: ['stars'],
  },
};
