const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'very-rude-rutabaga': {
    sky: 'day',
    ground: 'town',
    sun: [480, 110, 40],
    backdrop: [S('table', 300, 590, 1, { color: '#a8743e' })],
    subjects: [
      S('egg', 300, 420, 1.05, { color: '#9a5ab0', stripe: '#b878c8', stripe2: '#ffd36a', r: -12 }),
      kid(105, 610, 0.5, { pose: 'wave', mouth: 'smile' }),
      S('carrot', 490, 640, 0.3, { r: 20 }),
    ],
    props: ['bunting'],
  },
  'bossy-bagel': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    backdrop: [S('table', 300, 580, 1, { color: '#e05a5a', dots: '#fff6e3' })],
    subjects: [
      S('ringCake', 300, 430, 0.95),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'open' }),
      S('toaster', 480, 470, 0.4),
      S('teapot', 140, 470, 0.35),
    ],
    props: ['notes'],
  },
  'sour-little-lemon': {
    sky: 'sunny',
    ground: 'garden',
    sun: [490, 110, 44],
    subjects: [
      S('planet', 300, 380, 1.1, { color: '#ffe03a', r: 95, mouth: 'o', float: true }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'smile' }),
      S('jar', 480, 620, 0.45, { color: '#ff9ec0' }),
      S('planet', 400, 660, 0.25, { color: '#e8304a', r: 80, mouth: 'smile' }),
    ],
    props: [],
  },
  'brave-little-pea': {
    sky: 'day',
    ground: 'garden',
    sun: [90, 110, 36],
    backdrop: [S('beanstalk', 480, 420, 0.7)],
    subjects: [
      S('planet', 300, 420, 0.95, { color: '#6ac84a', r: 75, mouth: 'o', float: true }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'o' }),
      S('potato', 480, 650, 0.35),
    ],
    props: [],
  },
  'muffin-who-bragged': {
    sky: 'dawn',
    ground: 'town',
    subjects: [
      S('cupcake', 300, 420, 1.2, { color: '#5a7ad8', frosting: '#e8b86a', mouth: 'open' }),
      kid(105, 610, 0.5, { pose: 'wave', mouth: 'smile' }),
      S('cupcake', 485, 640, 0.35, { color: '#c8905a', frosting: '#f6ead0' }),
    ],
    props: ['sweets'],
  },
  'everything-about-moon-moles': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [460, 210] },
    moon: [460, 200, 40],
    backdrop: [S('table', 300, 600, 1, { color: '#8ac4ff', dots: '#fff6e3' })],
    subjects: [
      S('pancakes', 300, 470, 0.85),
      S('mole', 190, 250, 0.45, { color: '#b8b8c8', belly: '#e8e8f0', float: true, mouth: 'o' }),
      S('mole', 330, 210, 0.4, { color: '#b8b8c8', belly: '#e8e8f0', float: true, mouth: 'open' }),
      kid(105, 615, 0.5, { pose: 'up', mouth: 'o' }),
    ],
    props: ['stars'],
  },
  'pterodactyl-who-only-ate-circles': {
    sky: 'sunny',
    ground: 'town',
    subjects: [
      S('dragon', 300, 380, 0.95, {
        color: '#ff8a7a',
        belly: '#ffe0d0',
        wingColor: '#ffb8a8',
        extras: ['wings'],
        hat: 'party',
        mouth: 'open',
        float: true,
      }),
      kid(105, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('clock', 480, 610, 0.38),
      S('pizza', 300, 660, 0.3),
    ],
    props: ['confetti'],
  },
  'never-feed-a-cloud-a-pickle': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      S('cloudFriend', 300, 290, 0.9, { color: '#c8f0a8', mouth: 'o', float: true }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'open' }),
      S('jar', 470, 630, 0.42, { color: '#6ab84a' }),
      S('duck', 300, 660, 0.3),
    ],
    props: ['rain'],
  },
  'how-to-throw-a-porcupine-party': {
    sky: 'sunny',
    ground: 'forest',
    subjects: [
      S('porcupine', 300, 450, 1.05, { mouth: 'open', hat: 'party' }),
      kid(105, 610, 0.5, { pose: 'wave', mouth: 'smile' }),
      S('cake', 485, 640, 0.35),
    ],
    props: ['bubbles', 'bunting'],
  },
  'how-to-catch-a-falling-star': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [300, 220] },
    subjects: [
      S('star', 300, 230, 0.55, { sleepy: true, float: true }),
      kid(150, 600, 0.55, { pajamas: true, pose: 'up', mouth: 'smile' }),
      luna(440, 630, 0.45, { mouth: 'smile' }),
    ],
    props: ['zzz'],
  },
};
