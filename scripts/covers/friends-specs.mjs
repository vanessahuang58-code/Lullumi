// Covers for the Meet the Lullumi Friends shelf: each companion big in the
// middle, with the child and a friend or two beside them. Same spec shape as
// specs.mjs.

import { S, kid } from './shorthands.mjs';

/** The friends' looks, so every cover draws a companion the same way. */
const look = {
  lumi: { kind: 'fox' },
  luna: {
    kind: 'pup',
    color: '#c9b8f2',
    belly: '#f4efff',
    extras: ['scarf'],
    scarfColor: '#ffd36a',
  },
  dream: { kind: 'bunny' },
  yutu: { kind: 'moonrabbit' },
  nova: { kind: 'cat', color: '#9aa3c9', belly: '#e6e9f6' },
  storm: { kind: 'wolf' },
  barnaby: { kind: 'bear', hat: 'nightcap' },
  cheddar: { kind: 'mouse', color: '#d8b98a', belly: '#fff1dc' },
  grandma: { kind: 'mouse', color: '#c4c0cc', belly: '#f4f0f6', extras: ['glasses'] },
  mochi: { kind: 'bear', color: '#f4f1ea', belly: '#ffffff', mask: '#2a2a33' },
  moth: { kind: 'moth' },
  pip: { kind: 'penguin' },
  pebble: { kind: 'otter' },
  bramble: { kind: 'hedgehog' },
  gumdrop: { kind: 'bear', color: '#a7a9ad', belly: '#e8e8ec' },
  hazel: { kind: 'owl' },
  mossy: { kind: 'turtle' },
  maple: { kind: 'redpanda' },
  rory: { kind: 'lion' },
  liberty: { kind: 'bird', color: '#6b4a2e', belly: '#f2efe6' },
  lotti: { kind: 'frog', color: '#f5a8c4', belly: '#ffe0ec', extras: [] },
  braille: { kind: 'frog', color: '#f5a8c4', belly: '#ffe0ec', extras: [] },
  lulu: { kind: 'firefly' },
  tiny: { kind: 'dino', color: '#7fb08a' },
  grandpa: { kind: 'wolf', color: '#a0a6b8' },
};
const friend = (who, x, y, s, o = {}) => S(look[who].kind, x, y, s, { ...look[who], ...o });

export const friendsSpecs = {
  'how-lumis-tail-learned-to-glow': {
    sky: 'snownight',
    ground: 'snow',
    subjects: [
      friend('lumi', 300, 470, 1.05, { mouth: 'smile' }),
      kid(115, 610, 0.5, { hat: 'beanie' }),
    ],
    props: ['stardust', 'snow'],
  },
  'lumi-can-do-it-all-by-myself': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [490, 110, 40],
    subjects: [
      friend('lumi', 300, 470, 1.0, { mouth: 'open' }),
      S('cake', 300, 300, 0.45, { r: -14 }),
      kid(110, 610, 0.5, { pose: 'up' }),
      friend('dream', 490, 630, 0.38),
    ],
    props: ['confetti'],
  },
  'the-day-lumi-met-luna': {
    sky: 'dusk',
    ground: 'hills',
    subjects: [
      friend('lumi', 200, 480, 0.8),
      friend('luna', 410, 480, 0.8, { mouth: 'smile' }),
      kid(300, 640, 0.42, { pose: 'up' }),
    ],
    props: ['stars'],
  },
  'luna-fell-out-of-the-sky': {
    sky: 'deepnight',
    ground: 'meadow',
    moon: [470, 110, 36],
    subjects: [
      friend('luna', 300, 430, 1.05, { float: true, mouth: 'o' }),
      kid(115, 620, 0.48, { pajamas: true, pose: 'up' }),
    ],
    props: ['stardust'],
  },
  'just-one-more-minute-luna': {
    sky: 'night',
    ground: 'meadow',
    moon: [460, 120, 44],
    subjects: [
      friend('luna', 300, 470, 1.0, { mouth: 'smile' }),
      friend('mochi', 490, 630, 0.4),
      kid(110, 620, 0.48, { pajamas: true }),
    ],
    props: ['lanterns', 'fireflies'],
  },
  'letters-to-the-moon': {
    sky: 'night',
    ground: 'garden',
    moon: [440, 150, 70, true],
    subjects: [
      friend('dream', 260, 500, 0.95, { mouth: 'smile' }),
      friend('yutu', 440, 160, 0.28),
      kid(110, 620, 0.45, { pajamas: true, pose: 'up' }),
    ],
    props: ['stars'],
  },
  'cheddars-grand-plan-to-eat-the-moon': {
    sky: 'night',
    ground: 'moon',
    moon: [470, 130, 60],
    subjects: [
      friend('cheddar', 300, 450, 1.05, { mouth: 'open' }),
      S('cheese', 480, 630, 0.5),
      kid(115, 600, 0.55, { pose: 'up', hat: 'helmet' }),
    ],
    props: ['stars'],
  },
  'grandma-says-the-moon-is-not-cheese': {
    sky: 'night',
    ground: 'meadow',
    moon: [460, 130, 56],
    subjects: [
      friend('cheddar', 220, 480, 0.9, { mouth: 'open' }),
      friend('grandma', 410, 500, 0.8),
      kid(110, 630, 0.42, { pajamas: true }),
    ],
    props: ['stars'],
  },
  'dreams-biggest-binky': {
    sky: 'sunny',
    ground: 'garden',
    sun: [480, 110, 38],
    subjects: [
      friend('dream', 300, 430, 1.0, { mouth: 'open', float: true }),
      friend('pip', 480, 630, 0.42),
      kid(110, 615, 0.5, { pose: 'up', hat: 'party' }),
    ],
    props: ['confetti', 'bunting'],
  },
  'please-do-not-hug-nova': {
    sky: 'day',
    ground: 'garden',
    subjects: [
      friend('nova', 300, 470, 1.05, { mouth: 'smile' }),
      kid(110, 615, 0.5, { pose: 'wave' }),
      friend('barnaby', 495, 625, 0.4),
    ],
    props: ['hearts'],
  },
  'nova-of-the-rooftops': {
    sky: 'deepnight',
    ground: 'town',
    moon: [460, 120, 44],
    subjects: [
      friend('nova', 300, 450, 1.0),
      friend('moth', 470, 300, 0.4),
      kid(110, 620, 0.46, { pajamas: true, pose: 'point' }),
    ],
    props: ['lanterns', 'stars'],
  },
  'storm-is-not-scared-of-thunder': {
    sky: 'night',
    ground: 'forest',
    subjects: [
      friend('storm', 300, 470, 1.0, { mouth: 'o' }),
      friend('bramble', 480, 630, 0.42),
      kid(115, 620, 0.46, { pajamas: true, pose: 'hug' }),
    ],
    props: ['rain'],
  },
  'im-here-where-are-you': {
    sky: 'day',
    ground: 'snow',
    subjects: [
      friend('storm', 250, 480, 0.95, { mouth: 'open' }),
      friend('grandpa', 450, 470, 0.85),
      kid(110, 625, 0.45, { hat: 'beanie', pose: 'wave' }),
    ],
    props: ['notes'],
  },
  'we-are-not-the-same-moth': {
    sky: 'night',
    ground: 'meadow',
    moon: [470, 120, 40],
    subjects: [
      friend('moth', 180, 380, 0.7),
      friend('moth', 300, 330, 0.7),
      friend('moth', 420, 380, 0.7),
      kid(300, 630, 0.45, { pajamas: true, pose: 'up' }),
    ],
    props: ['fireflies', 'stars'],
  },
  'barnaby-is-awake-almost': {
    sky: 'deepnight',
    ground: 'snow',
    moon: [470, 120, 40],
    subjects: [
      friend('barnaby', 300, 470, 1.1),
      kid(110, 625, 0.45, { pajamas: true }),
      friend('lumi', 490, 640, 0.36),
    ],
    props: ['zzz', 'snow'],
  },
  'the-grumpy-morning-club': {
    sky: 'dawn',
    ground: 'forest',
    sun: [480, 160, 40],
    subjects: [
      friend('barnaby', 230, 480, 0.85),
      friend('nova', 420, 520, 0.6),
      friend('gumdrop', 500, 640, 0.36),
      kid(100, 630, 0.42),
    ],
    props: ['leaves'],
  },
  'lotti-and-the-wiggly-letters': {
    sky: 'day',
    ground: 'seabed',
    subjects: [
      friend('lotti', 300, 460, 1.05, { mouth: 'smile' }),
      friend('pebble', 480, 610, 0.45),
      kid(110, 615, 0.48, { pose: 'point' }),
    ],
    props: ['bubbles'],
  },
  'liberty-is-in-charge': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [490, 100, 36],
    subjects: [
      friend('liberty', 290, 420, 1.0, { float: true }),
      S('kite', 470, 220, 0.5, { r: 12 }),
      kid(110, 620, 0.48, { pose: 'up' }),
      friend('mossy', 480, 640, 0.4),
    ],
    props: ['sparkles'],
  },
  'the-roar-that-got-away': {
    sky: 'sunset',
    ground: 'dunes',
    subjects: [
      friend('rory', 300, 470, 1.05, { mouth: 'open' }),
      friend('mochi', 490, 635, 0.4),
      kid(110, 620, 0.46, { pose: 'wave' }),
    ],
    props: ['notes'],
  },
  'hazel-hears-a-tiny-something': {
    sky: 'night',
    ground: 'forest',
    moon: [470, 120, 40],
    subjects: [
      friend('hazel', 300, 440, 1.0),
      S('bird', 470, 620, 0.28, { color: '#b48a64' }),
      kid(110, 620, 0.46, { pajamas: true, pose: 'point' }),
    ],
    props: ['lanterns', 'stars'],
  },
  'pebble-has-ten-ideas': {
    sky: 'day',
    ground: 'beach',
    subjects: [
      friend('pebble', 300, 460, 1.0, { mouth: 'open' }),
      friend('pip', 480, 630, 0.42),
      kid(110, 620, 0.48, { pose: 'up' }),
    ],
    props: ['rain'],
  },
  'a-very-proper-guide-to-being-new': {
    sky: 'day',
    ground: 'town',
    subjects: [
      friend('pip', 300, 470, 1.05, { mouth: 'smile' }),
      kid(110, 620, 0.48, { pose: 'wave' }),
      friend('lumi', 490, 640, 0.38),
    ],
    props: ['notes'],
  },
  'whats-in-maples-bag': {
    sky: 'sunset',
    ground: 'hills',
    subjects: [
      friend('maple', 300, 470, 1.0, { mouth: 'smile' }),
      S('backpack', 450, 560, 0.4, { r: 10 }),
      kid(110, 620, 0.46, { pose: 'up' }),
      friend('mochi', 500, 650, 0.34),
    ],
    props: ['leaves'],
  },
  'mochis-quiet-minute': {
    sky: 'night',
    ground: 'meadow',
    moon: [470, 120, 40],
    subjects: [friend('mochi', 300, 480, 1.05), kid(110, 625, 0.45, { pajamas: true })],
    props: ['lanterns', 'fireflies'],
  },
  'mossy-takes-the-long-way': {
    sky: 'night',
    ground: 'garden',
    moon: [460, 130, 48],
    subjects: [
      friend('mossy', 300, 500, 1.05),
      S('snail', 400, 455, 0.26),
      kid(110, 620, 0.46, { pajamas: true, pose: 'wave' }),
    ],
    props: ['fireflies', 'stars'],
  },
  'what-if-said-bramble': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      friend('bramble', 300, 480, 1.05, { mouth: 'o' }),
      S('umbrella', 450, 360, 0.45, { r: 10 }),
      kid(110, 620, 0.48, { pose: 'point' }),
    ],
    props: ['leaves'],
  },
  'gumdrop-will-not-eat-that': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [480, 110, 36],
    subjects: [
      friend('gumdrop', 300, 470, 1.0, { mouth: 'o' }),
      S('cake', 470, 600, 0.38),
      kid(110, 620, 0.46, { pose: 'wave' }),
    ],
    props: ['leaves'],
  },
  'lulus-secret-blinks': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [460, 120, 44],
    subjects: [
      friend('lulu', 300, 380, 1.2, { float: true }),
      kid(110, 620, 0.46, { pajamas: true, pose: 'up' }),
      friend('moth', 470, 520, 0.4),
    ],
    props: ['fireflies', 'stars'],
  },
  'ripple-has-something-to-say': {
    sky: 'sunny',
    ground: 'sea',
    sun: [480, 110, 38],
    subjects: [
      S('whale', 300, 470, 0.9, { color: '#7fa9c9', spout: true }),
      friend('pip', 470, 620, 0.4),
      kid(110, 620, 0.46, { pose: 'wave' }),
    ],
    props: ['bubbles'],
  },
  'nori-and-the-staring-fish': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [460, 120, 40],
    subjects: [
      S('whale', 300, 480, 0.9, { color: '#b7c6d6', spout: false }),
      S('fish', 470, 600, 0.4, { color: '#c8d4e4', fin: '#ffffff' }),
      kid(110, 620, 0.46, { hat: 'beanie', pose: 'point' }),
    ],
    props: ['stars', 'snow'],
  },
  'tiny-is-not-tiny': {
    sky: 'dusk',
    ground: 'meadow',
    subjects: [
      friend('tiny', 300, 450, 1.25, { mouth: 'smile' }),
      kid(110, 630, 0.42, { pose: 'up' }),
      friend('lumi', 490, 645, 0.32),
    ],
    props: ['lanterns'],
  },
  'how-the-lullumi-friends-found-each-other': {
    sky: 'night',
    ground: 'meadow',
    moon: [470, 110, 40],
    subjects: [
      friend('lumi', 170, 520, 0.6),
      friend('luna', 300, 470, 0.7, { mouth: 'smile' }),
      friend('barnaby', 440, 500, 0.65),
      friend('dream', 230, 640, 0.36),
      friend('cheddar', 380, 650, 0.32),
      kid(300, 640, 0.36, { pajamas: true, pose: 'up' }),
    ],
    props: ['lanterns', 'fireflies', 'stars'],
  },
  // True Stories shelf: the friend big in the middle with the namesake's
  // thing, under a star.
  'six-little-dots': {
    sky: 'day',
    ground: 'seabed',
    subjects: [
      friend('braille', 300, 470, 1.05, { mouth: 'smile' }),
      S('book', 470, 330, 0.5, { r: 10 }),
      S('star', 130, 170, 0.45),
      kid(110, 615, 0.48, { pose: 'point' }),
    ],
    props: ['bubbles', 'sparkles'],
  },
  // Great Leaders: Cheddar crosses the desert with Mansa Musa's golden caravan.
  'mansa-musa-and-the-golden-road': {
    sky: 'dusk',
    ground: 'dunes',
    subjects: [
      S('camel', 330, 470, 0.95),
      friend('cheddar', 210, 560, 0.7, { mouth: 'open' }),
      S('book', 330, 670, 0.4, { r: 8 }),
      S('star', 120, 170, 0.4),
      kid(480, 560, 0.42, { pose: 'up' }),
    ],
    props: ['coins', 'sparkles'],
  },
};
