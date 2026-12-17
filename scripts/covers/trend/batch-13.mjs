const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'dollhouse-where-every-room-was-a-world': {
    sky: 'warm',
    wall: { windowAt: [470, 210] },
    ground: 'room',
    subjects: [
      S('house', 300, 440, 1.0, { color: '#fff3dc', roof: '#c8504a', pattern: true }),
      kid(110, 610, 0.5, { pose: 'up', mouth: 'o' }),
      S('cat', 480, 640, 0.35, { color: '#e8a050', belly: '#fff0d8', mouth: 'smile' }),
      S('star', 300, 250, 0.3, { face: true, float: true }),
    ],
    props: ['rain'],
  },
  'craft-box-kitten': {
    sky: 'sunny',
    wall: { windowAt: [470, 210] },
    ground: 'room',
    backdrop: [S('table', 300, 600, 1)],
    subjects: [
      S('cat', 300, 430, 0.9, { color: '#fff0d8', belly: '#ffffff', mouth: 'open', float: true }),
      kid(110, 600, 0.55, { pose: 'up', mouth: 'smile' }),
      S('slipper', 480, 660, 0.35),
      S('crayon', 470, 470, 0.3, { color: '#e86a7a', float: true }),
    ],
    props: ['colorPuffs'],
  },
  'shrink-down-to-snack-size': {
    sky: 'sunny',
    wall: { windowAt: [110, 210] },
    ground: 'room',
    subjects: [
      S('cookieJar', 330, 420, 1.0),
      S('toaster', 130, 520, 0.45),
      kid(250, 640, 0.3, { pose: 'up', mouth: 'open' }),
      S('fox', 430, 660, 0.25, { mouth: 'open' }),
    ],
    props: ['sweets'],
  },
  'music-box-room': {
    sky: 'deepnight',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    moon: [470, 200, 30],
    subjects: [
      S('musicBox', 300, 450, 1.0),
      kid(110, 610, 0.5, { pajamas: true, pose: 'wave', mouth: 'smile' }),
      S('clock', 480, 640, 0.3, { color: '#c8a050' }),
    ],
    props: ['notes', 'zzz'],
  },
  'dollhouse-bakery-surprise': {
    sky: 'festival',
    wall: { windowAt: [110, 200] },
    ground: 'room',
    subjects: [
      S('cake', 300, 360, 0.85, { color: '#ffb8d0', color2: '#ff8ab0', r: -8, float: true }),
      S('unicorn', 450, 590, 0.5, { maneColor: '#b38cff', mouth: 'open' }),
      kid(120, 600, 0.5, { pose: 'up', mouth: 'open' }),
    ],
    props: ['sweets', 'sparkles'],
  },
  'sparkle-garden-in-the-dollhouse': {
    sky: 'dawn',
    ground: 'garden',
    subjects: [
      S('flower', 300, 420, 1.1, { color: '#ff9ad0' }),
      kid(110, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('mole', 480, 640, 0.38, { mouth: 'smile' }),
      S('flower', 470, 430, 0.4, { color: '#b38cff', face: false }),
    ],
    props: ['sparkles', 'notes'],
  },
  'mermaid-bathroom': {
    sky: 'night',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    subjects: [
      S('bathtub', 300, 470, 1.0),
      S('mermaid', 300, 300, 0.5, { float: true }),
      S('duck', 470, 620, 0.35, { color: '#ffd84a', hat: 'pirate' }),
      kid(110, 610, 0.5, { pajamas: true, mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
  'muddiest-puddle-contest': {
    sky: 'day',
    ground: 'meadow',
    sun: [490, 110, 36],
    subjects: [
      kid(300, 440, 0.8, { pose: 'up', mouth: 'open' }),
      S('pup', 110, 620, 0.4, { color: '#a8743e', belly: '#fff0d8', mouth: 'open' }),
      S('frog', 480, 650, 0.3, { mouth: 'smile' }),
    ],
    props: ['rain', 'bunting'],
  },
  'grandpas-wobbly-boat-day': {
    sky: 'sunny',
    ground: 'sea',
    sun: [490, 110, 38],
    subjects: [
      S('boat', 300, 470, 1.0, { color: '#4fa070', float: true, r: -6 }),
      kid(240, 400, 0.4, { pose: 'wave', mouth: 'smile' }),
      S('duck', 380, 445, 0.3, { color: '#a8743e', float: true }),
      S('teacup', 110, 620, 0.3, { float: true }),
    ],
    props: ['sparkles'],
  },
  'badge-for-being-brave': {
    sky: 'deepnight',
    ground: 'forest',
    subjects: [
      S('hedgehog', 300, 480, 0.95, { mouth: 'open' }),
      kid(110, 610, 0.5, { pose: 'up', mouth: 'open' }),
      S('bear', 480, 600, 0.45, { color: '#8a5a3a', mouth: 'open' }),
      S('lantern', 300, 260, 0.35, { color: '#ffd36a', float: true }),
    ],
    props: ['fireflies', 'notes'],
  },
};
