// Covers for the Meet the Lullumi Friends shelf: each companion big in the
// middle, with the child and a friend or two beside them. Same spec shape as
// specs.mjs.

const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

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
};
