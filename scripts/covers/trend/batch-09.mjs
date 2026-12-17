const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
export default {
  'house-that-kept-getting-fuller': {
    sky: 'day',
    ground: 'garden',
    backdrop: [S('rainbow', 300, 300, 1.1)],
    subjects: [
      S('house', 300, 440, 0.95, { color: '#d8483a', face: true, mouth: 'o' }),
      S('sheep', 470, 600, 0.5, { mouth: 'smile' }),
      S('goat', 150, 620, 0.42),
      S('duck', 330, 650, 0.34, { mouth: 'open' }),
      kid(530, 650, 0.42, { pose: 'wave', mouth: 'smile' }),
    ],
    props: ['rain'],
  },
  'snowball-that-rolled-through-town': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('snowman', 300, 450, 1.1),
      S('pup', 300, 250, 0.38, { mouth: 'open', float: true }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'o', hat: 'beanie' }),
      S('sock', 500, 650, 0.3, { color: '#3a6ad8' }),
    ],
    props: ['snow'],
  },
  'nothing-to-do-machine': {
    sky: 'warm',
    wall: { windowAt: [470, 220] },
    ground: 'room',
    subjects: [
      S('boat', 300, 470, 0.85, { sail: '#e8483a' }),
      S('dragon', 480, 600, 0.42, { color: '#f08a3a', mouth: 'smile' }),
      kid(120, 590, 0.6, { pose: 'up', hat: 'pirate', mouth: 'open' }),
    ],
    props: ['rain'],
  },
  'never-tell-a-goldfish-a-secret': {
    sky: 'day',
    wall: { windowAt: [300, 230] },
    ground: 'room',
    subjects: [
      S('fish', 300, 430, 1.0, { color: '#f28a2a', float: true }),
      S('bird', 490, 600, 0.42, { color: '#4fb04a' }),
      S('tortoise', 300, 640, 0.38),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'o' }),
    ],
    props: ['bubbles'],
  },
  'does-a-penguin-wear-pajamas': {
    sky: 'night',
    wall: { windowAt: [450, 210] },
    ground: 'room',
    moon: [450, 210, 30],
    subjects: [
      S('penguin', 300, 450, 1.0, { hat: 'nightcap', mouth: 'smile' }),
      kid(110, 600, 0.55, { pajamas: true, mouth: 'yawn', pose: 'hug' }),
      S('pup', 490, 620, 0.42, { color: '#d8dcf0', sleepy: true }),
    ],
    props: ['zzz', 'stars'],
  },
  'axolotl-who-kept-smiling': {
    sky: 'under',
    ground: 'seabed',
    backdrop: [S('boat', 300, 150, 0.55, { sail: '#ff9a3a', float: true })],
    subjects: [
      S('chameleon', 300, 460, 1.0, { color: '#e89ab0', mouth: 'smile' }),
      S('frog', 490, 620, 0.4, { mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
    ],
    props: ['bubbles', 'petals'],
  },
  'mole-who-hoarded-big-words': {
    sky: 'day',
    ground: 'meadow',
    backdrop: [
      S('jar', 110, 330, 0.5, { color: '#ffd36a' }),
      S('jar', 490, 340, 0.55, { color: '#b8e0ff' }),
      S('jar', 300, 230, 0.45, { color: '#ffb8d8' }),
    ],
    subjects: [
      S('mole', 300, 470, 1.05, { mouth: 'o' }),
      kid(110, 610, 0.55, { pose: 'point', mouth: 'smile' }),
      S('bunny', 490, 620, 0.42),
    ],
    props: ['sparkles'],
  },
  'are-you-sure-youre-a-monster': {
    sky: 'warm',
    wall: { windowAt: [460, 210] },
    ground: 'room',
    subjects: [
      S('monster', 300, 450, 0.95, { color: '#9a6ad8', mouth: 'open' }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'smile' }),
      S('nightLight', 490, 640, 0.35),
    ],
    props: ['sparkles'],
  },
  'recess-on-the-moon': {
    sky: 'space',
    ground: 'moon',
    backdrop: [
      S('planet', 470, 150, 0.65, { color: '#4a9ae8', face: false }),
      S('rocket', 120, 300, 0.55, { color: '#f2c43a', float: true }),
    ],
    subjects: [
      kid(300, 430, 0.75, { pose: 'up', hat: 'helmet', mouth: 'open', float: true }),
      kid(110, 610, 0.5, { look: 3, hat: 'helmet', pose: 'wave', mouth: 'smile' }),
      S('swing', 480, 590, 0.45),
    ],
    props: ['stardust'],
  },
  'old-cat-teaches-kitten-to-nap': {
    sky: 'warm',
    wall: { windowAt: [300, 220] },
    ground: 'room',
    subjects: [
      S('cat', 300, 470, 1.05, { color: '#8a8f9a', belly: '#f2f2f2', sleepy: true }),
      S('cat', 490, 610, 0.42, { color: '#f0a050', mouth: 'o' }),
      kid(110, 600, 0.55, { mouth: 'yawn', pose: 'hug' }),
    ],
    props: ['zzz'],
  },
};
