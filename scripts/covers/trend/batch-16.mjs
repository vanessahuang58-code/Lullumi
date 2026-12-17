const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x, y, s = 0.5, o = {}) => ({ kind: 'child', x, y, s, ...o });
const pomPom = { color: '#c8e04a', belly: '#f0f08a' };
export default {
  'case-of-the-snoring-mountain': {
    sky: 'day',
    ground: 'hills',
    sun: [480, 120],
    subjects: [
      S('volcano', 300, 400, 1.15, { color: '#8a9a7a' }),
      S('otter', 450, 610, 0.5, { color: '#c8963a', belly: '#f0dca0', hat: 'beanie', mouth: 'o' }),
      kid(130, 600, 0.5, { pose: 'point', mouth: 'o' }),
    ],
    props: ['bubbles'],
  },
  'case-of-the-midnight-lights': {
    sky: 'night',
    ground: 'meadow',
    moon: [470, 130],
    subjects: [
      S('firefly', 300, 330, 0.9, { float: true }),
      kid(150, 600, 0.52, { pose: 'up', mouth: 'o' }),
      S('pup', 430, 630, 0.45, { color: '#b8c8e8', mouth: 'smile' }),
      S('firefly', 130, 260, 0.35, { float: true }),
      S('firefly', 480, 430, 0.3, { float: true }),
    ],
    props: ['fireflies'],
  },
  'case-of-the-marching-map': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('sandwich', 300, 440, 0.95),
      S('cat', 470, 620, 0.45, { color: '#9aa0a8' }),
      kid(130, 610, 0.5, { pose: 'point', mouth: 'o' }),
      S('magnifier', 470, 300, 0.4, { float: true, r: -15 }),
    ],
    props: ['leaves'],
  },
  'case-of-the-bat-who-slept-all-day': {
    sky: 'sunset',
    ground: 'garden',
    subjects: [
      S('house', 300, 420, 1.0, { color: '#c84a3a' }),
      S('bunny', 450, 630, 0.42, { mouth: 'o' }),
      kid(140, 620, 0.48, { pose: 'wave', mouth: 'smile' }),
      S('moth', 420, 260, 0.35, { float: true }),
    ],
    props: ['stars'],
  },
  'case-of-the-dolphin-whistle-code': {
    sky: 'sunny',
    ground: 'sea',
    subjects: [
      S('whale', 310, 480, 1.0, { color: '#8a9aac', float: true }),
      S('whale', 140, 610, 0.42, { color: '#a8b8c8', float: true, spout: false }),
      S('boat', 470, 600, 0.55),
      S('goose', 470, 470, 0.38, { hat: 'pirate', float: true }),
    ],
    props: ['notes', 'bubbles'],
  },
  'cheeky-mouse-and-patient-bear': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      S('bear', 300, 440, 1.2, { mouth: 'o' }),
      S('mouse', 300, 230, 0.35, { hat: 'party', mouth: 'open', float: true }),
      kid(110, 620, 0.46, { pose: 'wave', mouth: 'smile' }),
      S('paintbrush', 480, 620, 0.35),
    ],
    props: ['colorPuffs'],
  },
  'pom-pom-explores-the-kitchen': {
    sky: 'day',
    ground: 'room',
    wall: { windowAt: [460, 260] },
    subjects: [
      S('blob', 300, 430, 1.0, { ...pomPom, mouth: 'open', float: true }),
      S('fridge', 110, 520, 0.6),
      S('toaster', 480, 600, 0.4),
      kid(300, 650, 0.38, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['snow'],
  },
  'pom-pom-at-the-laundromat': {
    sky: 'day',
    ground: 'city',
    subjects: [
      S('blob', 300, 420, 1.05, { ...pomPom, mouth: 'smile', float: true }),
      S('sock', 460, 560, 0.5, { r: -15 }),
      S('sock', 150, 330, 0.35, { r: 25, float: true }),
      kid(130, 620, 0.46, { pose: 'point', mouth: 'o' }),
    ],
    props: ['bubbles'],
  },
  'retired-circus-walrus': {
    sky: 'sunny',
    ground: 'town',
    subjects: [
      S('otter', 310, 470, 1.15, { color: '#8a5a3a', mouth: 'smile' }),
      S('soccer', 310, 250, 0.35, { float: true }),
      kid(120, 620, 0.46, { pose: 'up', mouth: 'open' }),
      S('drum', 480, 650, 0.35),
    ],
    props: ['bunting', 'confetti'],
  },
  'pom-pom-big-bubble-bath': {
    sky: 'night',
    ground: 'room',
    wall: { windowAt: [460, 230] },
    subjects: [
      S('bathtub', 300, 540, 0.9),
      S('bubble', 300, 280, 0.85, { float: true }),
      S('blob', 300, 285, 0.5, { ...pomPom, mouth: 'smile', float: true }),
      kid(110, 640, 0.42, { pose: 'up', mouth: 'smile' }),
      S('duck', 470, 660, 0.3),
    ],
    props: ['bubbles', 'zzz'],
  },
};
