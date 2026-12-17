const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'night-night-noisy-farm': {
    sky: 'dusk',
    ground: 'hills',
    moon: [480, 120, 34],
    subjects: [
      S('cow', 300, 450, 1.0, { sleepy: true }),
      kid(110, 600, 0.52, { pajamas: true, mouth: 'smile', pose: 'wave' }),
      S('owl', 480, 250, 0.38, { float: true }),
      S('bird', 470, 660, 0.22, { color: '#ffd84a' }),
    ],
    props: ['zzz', 'stars'],
  },
  'pajama-parade': {
    sky: 'night',
    wall: { windowAt: [460, 200] },
    ground: 'room',
    subjects: [
      S('cat', 300, 440, 0.95, { hat: 'nightcap', mouth: 'smile' }),
      kid(110, 600, 0.55, { pajamas: true, pose: 'up', mouth: 'open' }),
      S('bear', 485, 630, 0.38, { mouth: 'smile' }),
    ],
    props: ['notes'],
  },
  'goat-is-fine-really': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('goat', 300, 460, 1.0),
      S('cloudFriend', 300, 230, 0.4, { color: '#8a8aa8', storm: true, float: true }),
      kid(110, 610, 0.5, { mouth: 'smile' }),
      S('duck', 490, 640, 0.36),
      S('bee', 500, 340, 0.22, { float: true }),
    ],
    props: ['rain'],
  },
  'feelings-jar-mix-up': {
    sky: 'day',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    subjects: [
      S('bunny', 300, 470, 0.95, { mouth: 'o' }),
      { kind: 'jar', x: 115, y: 390, s: 0.5, color: '#ffd84a', float: true },
      { kind: 'jar', x: 300, y: 215, s: 0.45, color: '#7ab0ff', float: true },
      { kind: 'jar', x: 490, y: 410, s: 0.5, color: '#ff6a6a', float: true },
      kid(150, 640, 0.45, { pose: 'up', mouth: 'open' }),
    ],
    props: ['colorPuffs'],
  },
  'nobody-fixed-it': {
    sky: 'day',
    ground: 'beach',
    sun: [490, 110, 38],
    subjects: [
      S('sandcastle', 300, 450, 1.0),
      S('turtle', 470, 640, 0.42, { sleepy: true }),
      kid(110, 610, 0.5, { mouth: 'smile' }),
      S('fox', 300, 660, 0.3),
    ],
    props: ['bubbles'],
  },
  'worry-that-grew-wings': {
    sky: 'dusk',
    ground: 'town',
    subjects: [
      S('moth', 300, 360, 0.95, { color: '#a8a4b4', wingColor: '#d0ccd8', float: true }),
      kid(120, 600, 0.55, { pose: 'up', mouth: 'o' }),
      S('moth', 480, 560, 0.25, { color: '#ffd36a', wingColor: '#ffeaa0', float: true }),
    ],
    props: ['sparkles'],
  },
  'sorry-sandwich': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('sandwich', 300, 420, 1.05),
      kid(110, 610, 0.5, { pose: 'wave', mouth: 'smile' }),
      kid(490, 610, 0.5, { look: 3, outfit: '#3fa0c8', pose: 'wave', mouth: 'smile' }),
      S('car', 300, 680, 0.3, { color: '#e04a3a' }),
    ],
    props: ['hearts'],
  },
  'jelly-the-jealous-jellyfish': {
    sky: 'under',
    ground: 'seabed',
    subjects: [
      S('octopus', 300, 380, 0.9, { color: '#ff9ac8', float: true }),
      kid(120, 600, 0.48, { pose: 'wave', float: true }),
      S('fish', 480, 600, 0.38, { float: true }),
    ],
    props: ['bubbles', 'fish'],
  },
  'the-day-lumi-was-brave-ish': {
    sky: 'sunny',
    ground: 'sea',
    sun: [480, 110, 40],
    subjects: [
      S('fox', 300, 340, 0.9, { float: true, mouth: 'open', r: -10 }),
      S('ladder', 500, 470, 0.6),
      kid(120, 600, 0.5, { pose: 'up', mouth: 'open' }),
    ],
    props: ['bubbles'],
  },
  'kindness-pebbles': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('cat', 300, 440, 0.9, { mouth: 'smile' }),
      S('wolf', 490, 600, 0.42, { mouth: 'smile' }),
      kid(110, 610, 0.5, { pose: 'point', mouth: 'smile' }),
      S('frog', 300, 670, 0.22),
      S('cygnet', 400, 700, 0.2),
    ],
    props: ['hearts'],
  },
};
