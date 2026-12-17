const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const lumi = (x, y, s, o = {}) => S('fox', x, y, s, o);
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'baguette-band': {
    sky: 'dawn',
    ground: 'town',
    sun: [480, 130, 34],
    subjects: [
      S('drum', 300, 480, 0.85, { mouth: 'open' }),
      S('sticks', 300, 300, 0.6, { color: '#d9a050', float: true }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'open' }),
      S('jar', 490, 640, 0.32, { color: '#ffb05a' }),
    ],
    props: ['notes', 'bunting'],
  },
  'banana-scared-of-spots': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      S('cake', 300, 500, 0.9, { color: '#c88a4a', color2: '#e8b46a', face: false }),
      kid(105, 600, 0.56, { pose: 'point', mouth: 'o' }),
      S('fridge', 500, 560, 0.45),
    ],
    props: ['hearts'],
  },
  'onigiri-mountain-hike': {
    sky: 'dawn',
    ground: 'hills',
    sun: [300, 250, 60],
    subjects: [
      S('egg', 300, 460, 0.8, { color: '#fbf8f0', stripe: '#2f4a3a', stripe2: '#e8443a' }),
      kid(120, 590, 0.58, { pose: 'up', mouth: 'smile' }),
      S('mouse', 470, 640, 0.4, { mouth: 'open' }),
      S('lantern', 500, 420, 0.3, { float: true }),
    ],
    props: ['leaves'],
  },
  'empanada-who-kept-a-secret': {
    sky: 'sunny',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      S('mooncake', 290, 470, 0.95),
      S('jar', 480, 560, 0.45, { color: '#7ac25a' }),
      kid(105, 600, 0.56, { pose: 'point', mouth: 'o' }),
    ],
    props: ['sparkles'],
  },
  'jollof-rice-party': {
    sky: 'sunny',
    ground: 'garden',
    sun: [500, 100, 36],
    subjects: [
      S('pot', 300, 470, 0.85, { inside: '#e0532a', color: '#8a8aa0' }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'open' }),
      S('pot', 490, 630, 0.38, { inside: '#d8682a', color: '#3a3240' }),
      S('kenteCloth', 300, 680, 0.3),
    ],
    props: ['bunting', 'confetti'],
  },
  'waffle-who-wanted-squares': {
    sky: 'day',
    ground: 'garden',
    sun: [90, 100, 32],
    subjects: [
      S('squareCake', 300, 450, 0.95, { face: true, r: 14 }),
      kid(110, 590, 0.58, { pose: 'point', mouth: 'open' }),
      S('duck', 480, 640, 0.38, { mouth: 'open' }),
    ],
    props: ['leaves'],
  },
  'marshmallows-in-the-cocoa-sea': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [450, 200] },
    moon: [450, 200, 34],
    subjects: [
      S('teacup', 300, 470, 0.95, { color: '#f3e6d0', inside: '#7a4a2a' }),
      luna(480, 620, 0.42, { sleepy: true }),
      kid(110, 600, 0.55, { pose: 'hug', sleepy: true, pajamas: true, mouth: 'smile' }),
    ],
    props: ['zzz', 'stars'],
  },
  'macaron-who-wanted-every-color': {
    sky: 'dusk',
    ground: 'city',
    subjects: [
      S('cupcake', 300, 440, 1.0, { color: '#ff9ec0', frosting: '#b8e8b0', mouth: 'open' }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'open' }),
      lumi(480, 620, 0.42, { mouth: 'open' }),
      S('bird', 470, 260, 0.35, { color: '#a8a8b8' }),
    ],
    props: ['confetti', 'petals'],
  },
  'meatball-who-sailed-through-venice': {
    sky: 'sunny',
    ground: 'sea',
    sun: [500, 100, 34],
    subjects: [
      S('boat', 300, 470, 0.95, {
        color: '#d9a050',
        sail: '#e8443a',
        sail2: '#fff6e3',
        float: true,
      }),
      S('potato', 300, 330, 0.45, { color: '#8a4a2a', float: true }),
      kid(110, 590, 0.56, { pose: 'wave', mouth: 'smile' }),
      S('cat', 480, 620, 0.4, { color: '#9a9aa8', mouth: 'o' }),
    ],
    props: ['notes'],
  },
  'rice-cake-who-learned-to-bounce': {
    sky: 'night',
    ground: 'hills',
    moon: [300, 190, 70],
    subjects: [
      S('bunny', 300, 470, 0.95, { color: '#f8f4ff', mouth: 'open' }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'open' }),
      S('mooncake', 480, 650, 0.3),
      S('paperLantern', 500, 330, 0.35, { float: true }),
    ],
    props: ['lanterns'],
  },
  'pancake-stack-who-wanted-the-top': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      S('pancakes', 300, 470, 0.9, { n: 5 }),
      kid(105, 600, 0.56, { pose: 'up', mouth: 'open' }),
      S('bottle', 490, 620, 0.35, { color: '#c8782a' }),
    ],
    props: ['sweets'],
  },
  'pineapple-who-learned-to-surf': {
    sky: 'sunny',
    ground: 'beach',
    sun: [500, 100, 38],
    subjects: [
      S('island', 300, 450, 0.95, { float: true }),
      kid(110, 590, 0.58, { pose: 'up', mouth: 'open' }),
      lumi(480, 630, 0.42, { mouth: 'smile' }),
      S('turtle', 300, 660, 0.35, { color: '#5fa070' }),
    ],
    props: ['flowersFloat'],
  },
};
