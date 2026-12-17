const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'starlight-girl-band': {
    sky: 'deepnight',
    ground: 'meadow',
    moon: [480, 110, 36],
    subjects: [
      S('drum', 300, 560, 0.6, { color: '#c85ab0' }),
      S('cat', 450, 450, 0.7, { color: '#9aa0b0', mouth: 'open' }),
      S('bunny', 160, 450, 0.7, { mouth: 'open' }),
      kid(300, 360, 0.55, { pose: 'up', mouth: 'open' }),
    ],
    props: ['stars', 'notes', 'sparkles'],
  },
  'song-that-chased-away-the-grumbles': {
    sky: 'day',
    ground: 'town',
    sun: [500, 110, 36],
    backdrop: [
      S('tower', 300, 330, 0.8),
      S('cloudFriend', 120, 170, 0.35, { color: '#f7b3cc', float: true }),
      S('cloudFriend', 470, 230, 0.3, { color: '#a8a8b8', float: true }),
    ],
    subjects: [
      S('pup', 420, 590, 0.65, { mouth: 'open' }),
      kid(170, 580, 0.6, { pose: 'up', mouth: 'open' }),
    ],
    props: ['notes'],
  },
  'shy-singer-moon-stage': {
    sky: 'space',
    ground: 'moon',
    backdrop: [S('planet', 470, 150, 0.55, { color: '#5aa8e8', face: false })],
    subjects: [
      S('bunny', 300, 450, 1.05, { mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('mole', 490, 620, 0.42),
      S('lantern', 120, 420, 0.3, { float: true }),
    ],
    props: ['notes', 'stardust'],
  },
  'glitter-hair-concert': {
    sky: 'festival',
    ground: 'hills',
    subjects: [
      S('poodle', 300, 440, 1.05, { mouth: 'open', color: '#c9a8e8' }),
      S('lion', 120, 610, 0.5, { mouth: 'open' }),
      S('sheep', 480, 615, 0.45),
      kid(300, 640, 0.42, { pose: 'up', mouth: 'open' }),
    ],
    props: ['sparkles', 'notes', 'bunting'],
  },
  'boy-band-of-busy-beavers': {
    sky: 'dusk',
    ground: 'meadow',
    moon: [480, 110, 34],
    backdrop: [S('tree', 90, 380, 0.7)],
    subjects: [
      S('otter', 300, 450, 1.0, { color: '#8a5a3a', mouth: 'open' }),
      kid(130, 600, 0.55, { pose: 'up', mouth: 'open' }),
      S('frog', 480, 640, 0.4),
      S('sticks', 470, 470, 0.35),
    ],
    props: ['notes', 'fireflies'],
  },
  'rainbow-microphone': {
    sky: 'sunny',
    ground: 'clouds',
    sun: [500, 110, 36],
    backdrop: [
      S('rainbow', 300, 300, 0.9, { float: true }),
      S('castle', 470, 330, 0.45, { float: true }),
    ],
    subjects: [kid(260, 520, 0.85, { pose: 'up', mouth: 'open' }), S('goose', 480, 620, 0.45)],
    props: ['notes', 'sparkles'],
  },
  'cowpoke-and-runaway-triceratops': {
    sky: 'sunset',
    ground: 'dunes',
    subjects: [
      S('dino', 310, 450, 0.95, { color: '#9cc48a', mouth: 'smile' }),
      kid(110, 590, 0.6, { pose: 'wave', mouth: 'open', hat: 'straw' }),
      S('fox', 490, 620, 0.45),
      S('butterfly', 420, 260, 0.4, { float: true }),
    ],
    props: ['notes'],
  },
  'sticker-critter-who-hatched': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [450, 260] },
    subjects: [
      S('egg', 300, 470, 0.85, { color: '#d8f0c0', stripe: '#6cbf5a', stripe2: '#ffd36a' }),
      S('book', 300, 640, 0.45),
      kid(110, 590, 0.6, { pose: 'point', mouth: 'o' }),
      S('butterfly', 460, 360, 0.4, { float: true }),
    ],
    props: ['sparkles', 'leaves'],
  },
  'race-car-that-loved-the-slow-lane': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [500, 110, 38],
    subjects: [
      S('car', 300, 540, 0.95, { color: '#e04848', face: true }),
      S('turtle', 300, 690, 0.32),
      S('cow', 480, 610, 0.48),
      kid(105, 600, 0.5, { pose: 'wave', mouth: 'smile' }),
    ],
    props: ['petals'],
  },
  'loop-de-loop-toy-race': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [450, 250] },
    subjects: [
      S('car', 300, 560, 0.8, { color: '#e04848', face: true }),
      S('monsterTruck', 470, 680, 0.3),
      S('digger', 300, 690, 0.3),
      kid(110, 590, 0.6, { pose: 'up', mouth: 'open' }),
      S('fox', 480, 420, 0.35, { float: true }),
    ],
    props: ['confetti'],
  },
};
