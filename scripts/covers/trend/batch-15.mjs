const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'freeze-dance-at-the-zoo': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      S('giraffe', 320, 430, 1.0, { r: -8, mouth: 'open' }),
      S('monkey', 490, 600, 0.5, { r: 12, mouth: 'open' }),
      kid(110, 600, 0.5, { pose: 'up', mouth: 'open' }),
      S('flamingo', 230, 660, 0.3),
    ],
    props: ['notes'],
  },
  'hiccup-hokey-pokey': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [450, 230] },
    subjects: [
      S('fox', 300, 450, 0.95, { r: -14, mouth: 'o' }),
      S('hippo', 490, 600, 0.45, { mouth: 'open' }),
      kid(110, 600, 0.5, { pose: 'up', mouth: 'open' }),
      S('drum', 300, 680, 0.28),
    ],
    props: ['bubbles', 'notes'],
  },
  'five-little-frogs-went-to-bed': {
    sky: 'night',
    ground: 'meadow',
    moon: [470, 120, 46, true],
    subjects: [
      S('frog', 300, 540, 0.85, { sleepy: true, mouth: 'smile' }),
      S('frog', 470, 620, 0.32, { sleepy: true }),
      S('frog', 205, 650, 0.22, { sleepy: true }),
      kid(105, 600, 0.48, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
    ],
    props: ['fireflies', 'zzz'],
  },
  'brush-brush-brushasaurus': {
    sky: 'sunny',
    ground: 'jungle',
    subjects: [
      S('dino', 310, 450, 1.05, { mouth: 'open' }),
      S('volcano', 500, 330, 0.35, { float: true }),
      kid(105, 600, 0.5, { pose: 'up', mouth: 'open' }),
      S('broom', 190, 560, 0.4, { r: -30 }),
    ],
    props: ['bubbles'],
  },
  'potty-party-parade': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [150, 230] },
    subjects: [
      kid(300, 450, 0.9, { crown: true, pose: 'up', mouth: 'open' }),
      S('bear', 110, 620, 0.42, { mouth: 'smile' }),
      S('duck', 500, 630, 0.38),
      S('fox', 400, 650, 0.3),
      S('drum', 300, 690, 0.25),
    ],
    props: ['confetti', 'bunting'],
  },
  'case-of-the-glowing-squid': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [480, 110, 38, true],
    subjects: [
      S('octopus', 300, 460, 0.9, { color: '#9ad8f0', float: true }),
      S('submarineCup', 470, 620, 0.35, { float: true }),
      S('cat', 120, 610, 0.42, { mouth: 'o' }),
      S('lighthouse', 90, 330, 0.35, { float: true }),
    ],
    props: ['fireflies', 'stars'],
  },
  'case-of-the-missing-honey': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('hive', 300, 400, 1.0, { float: true }),
      S('bear', 480, 600, 0.48, { mouth: 'o' }),
      S('bunny', 120, 610, 0.42, { mouth: 'o' }),
      S('magnifier', 300, 650, 0.3),
      S('bee', 470, 250, 0.3, { float: true }),
    ],
    props: ['petals'],
  },
  'case-of-the-upside-down-sloth': {
    sky: 'jungle',
    ground: 'jungle',
    subjects: [
      S('sloth', 300, 450, 1.05),
      S('fox', 480, 620, 0.42, { mouth: 'o' }),
      kid(110, 610, 0.48, { pose: 'point', mouth: 'o' }),
      S('bird', 480, 260, 0.3, { color: '#2a2a3a', float: true }),
    ],
    props: ['leaves'],
  },
  'case-of-the-vanishing-chameleon': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('cake', 300, 520, 0.85),
      S('chameleon', 300, 360, 0.6, { color: '#ff9ab8', mouth: 'smile' }),
      S('peacock', 490, 600, 0.45),
      kid(110, 600, 0.5, { pose: 'point', mouth: 'o' }),
      S('magnifier', 190, 690, 0.22),
    ],
    props: ['bunting'],
  },
  'case-of-the-penguin-pebble-gift': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('penguin', 300, 460, 0.95, { mouth: 'o' }),
      S('wolf', 480, 610, 0.45),
      kid(110, 600, 0.5, { hat: 'beanie', pose: 'point' }),
      S('gem', 300, 660, 0.22, { color: '#9aa0a8' }),
    ],
    props: ['snow'],
  },
};
