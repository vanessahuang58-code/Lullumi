const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
const luna = (x, y, s, o = {}) => S('pup', x, y, s, { color: '#f6e6a0', belly: '#fff6d8', ...o });

export default {
  'walrus-who-hid-the-last-page': {
    sky: 'day',
    ground: 'beach',
    sun: [490, 110, 38],
    backdrop: [S('book', 470, 250, 0.55, { color: '#e8443a' })],
    subjects: [
      S('otter', 300, 470, 1.15, {
        color: '#8a6248',
        belly: '#c8a07a',
        mouth: 'o',
        extras: ['mustache'],
      }),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'open' }),
      S('balloon', 495, 520, 0.45, { color: '#e8443a', float: true }),
    ],
    props: ['confetti'],
  },
  'this-book-is-not-sleepy': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    moon: [470, 200, 30],
    subjects: [
      S('book', 300, 450, 1.05, { color: '#ff8a3a', face: true, mouth: 'yawn', r: -6 }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      S('drum', 490, 640, 0.32),
    ],
    props: ['zzz', 'notes'],
  },
  'bop-and-bean-share-an-umbrella': {
    sky: 'day',
    ground: 'meadow',
    backdrop: [S('umbrella', 300, 300, 0.9, { color: '#ffd23a', float: true })],
    subjects: [
      S('flamingo', 330, 470, 1.0, { color: '#9ab0c8', mouth: 'smile' }),
      S('frog', 170, 600, 0.6, { mouth: 'open' }),
      kid(495, 610, 0.48, { pose: 'wave' }),
    ],
    props: ['rain'],
  },
  'gecko-wants-a-turn': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [90, 100, 34],
    backdrop: [S('swing', 380, 420, 0.8)],
    subjects: [
      S('chameleon', 250, 480, 1.0, { color: '#9ad04a', mouth: 'open' }),
      S('duck', 380, 420, 0.4, { float: true }),
      kid(105, 610, 0.5, { pose: 'point', mouth: 'smile' }),
      S('clock', 490, 650, 0.3),
    ],
  },
  'pip-and-tuba-plan-a-surprise': {
    sky: 'warm',
    ground: 'room',
    wall: { windowAt: [470, 210] },
    subjects: [
      S('hippo', 330, 460, 1.2, { mouth: 'smile' }),
      S('mouse', 140, 520, 0.55, { mouth: 'open', hat: 'party' }),
      kid(500, 620, 0.45, { pose: 'up', hat: 'party' }),
      S('balloon', 90, 300, 0.4, { color: '#ff7aa8', float: true }),
    ],
    props: ['confetti', 'bunting'],
  },
  'please-dont-wake-the-moon-giant': {
    sky: 'deepnight',
    ground: 'clouds',
    backdrop: [S('bigMoon', 300, 280, 1.1, { sleepy: true })],
    subjects: [
      S('slipper', 300, 470, 0.7, { color: '#ff9ab8', float: true }),
      kid(120, 600, 0.55, { pajamas: true, pose: 'up', mouth: 'o' }),
      luna(480, 610, 0.45, { mouth: 'smile' }),
    ],
    props: ['stars', 'stardust'],
  },
  'word-that-wouldnt-stay-put': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [120, 210] },
    subjects: [
      S('book', 300, 470, 1.0, { color: '#2a8a8a', face: true, mouth: 'o' }),
      S('cat', 480, 610, 0.5, { color: '#c8945a', mouth: 'open' }),
      kid(110, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('toaster', 460, 300, 0.4, { float: true }),
    ],
    props: ['notes'],
  },
  'moose-is-not-ready': {
    sky: 'sunny',
    ground: 'sea',
    sun: [480, 110, 40],
    backdrop: [S('rainbow', 300, 240, 0.9)],
    subjects: [
      S('reindeer', 300, 450, 1.1, { color: '#7a5034', mouth: 'o' }),
      S('porcupine', 120, 600, 0.55, { mouth: 'open' }),
      kid(490, 610, 0.48, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
  'marble-who-needed-a-tilt': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [470, 200] },
    subjects: [
      S('jar', 300, 450, 1.0, { color: '#8ad0ff' }),
      S('bubble', 440, 600, 0.28, { color: '#3a6ad8', float: true }),
      kid(110, 610, 0.5, { pose: 'point', mouth: 'o' }),
      S('pup', 520, 640, 0.42, { color: '#e0b46a', sleepy: true }),
    ],
    props: ['sparkles'],
  },
  'two-snails-disagree': {
    sky: 'sunny',
    ground: 'garden',
    sun: [490, 100, 36],
    backdrop: [S('heart', 300, 330, 0.75, { color: '#e8303a', float: true })],
    subjects: [
      S('snail', 200, 520, 0.7, { shell: '#d8a05a' }),
      S('snail', 420, 560, 0.6, { shell: '#b8a0e0' }),
      kid(110, 640, 0.42, { pose: 'wave', mouth: 'smile' }),
      S('flower', 520, 660, 0.3, { color: '#ffffff' }),
    ],
    props: ['petals'],
  },
};
