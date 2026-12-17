const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'floor-is-lava-kingdom': {
    sky: 'sunset',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    backdrop: [S('volcano', 500, 530, 0.4)],
    subjects: [
      S('boat', 290, 580, 0.8, { sail: '#ff9ec0', sail2: '#fff6e3' }),
      kid(340, 470, 0.5, { pose: 'up', crown: true, float: true, mouth: 'open' }),
      S('sock', 110, 330, 0.3, { r: -20, float: true, color: '#ffd36a' }),
      S('sock', 500, 300, 0.28, { r: 25, float: true }),
    ],
    props: ['sparkles'],
  },
  'hotel-pillow-fort': {
    sky: 'warm',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    subjects: [
      S('pillowFort', 300, 470, 0.95),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('sandwich', 490, 650, 0.3),
    ],
    props: ['notes'],
  },
  'shrinking-spoon-game': {
    sky: 'day',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    backdrop: [S('table', 320, 560, 1.1)],
    subjects: [
      S('teacup', 380, 470, 0.45, { float: true }),
      kid(260, 470, 0.17, { pose: 'wave', float: true, look: 2 }),
      kid(100, 600, 0.55, { pose: 'point', mouth: 'o' }),
    ],
    props: ['sparkles'],
  },
  'doctor-teddys-busy-clinic': {
    sky: 'day',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    subjects: [
      S('bear', 300, 450, 0.95, { mouth: 'smile' }),
      kid(110, 600, 0.55, { pose: 'hug', mouth: 'smile' }),
      S('robot', 490, 620, 0.35),
      S('dragon', 490, 380, 0.3, { color: '#8ad08a', float: true }),
    ],
    props: ['hearts'],
  },
  'grocery-store-spy-game': {
    sky: 'day',
    ground: 'town',
    subjects: [
      S('shoppingCart', 330, 560, 1.0, { r: -4 }),
      kid(110, 600, 0.55, { pose: 'point', mouth: 'o' }),
      S('magnifier', 480, 640, 0.3),
      S('carrot', 500, 380, 0.3, { float: true, r: 20 }),
    ],
  },
  'grandmas-taxi-to-nowhere': {
    sky: 'sunny',
    ground: 'city',
    moon: [480, 110, 38],
    subjects: [
      S('car', 340, 600, 1.0, { color: '#ffc23a', face: true }),
      kid(110, 600, 0.55, { pose: 'wave' }),
      S('suitcase', 500, 440, 0.28, { float: true }),
    ],
    props: ['stars'],
  },
  'rainy-day-restaurant': {
    sky: 'snowy',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    backdrop: [S('table', 300, 580, 1)],
    subjects: [
      S('spaghetti', 300, 470, 0.7, { float: true }),
      kid(110, 590, 0.55, { pose: 'up', mouth: 'open' }),
      S('soup', 490, 620, 0.32),
    ],
    props: ['sweets'],
  },
  'sleepy-statue-game': {
    sky: 'night',
    wall: { windowAt: [460, 200] },
    ground: 'room',
    subjects: [
      S('musicBox', 300, 480, 0.85),
      kid(110, 600, 0.55, { pajamas: true, pose: 'hug', mouth: 'yawn' }),
      S('cat', 490, 630, 0.38, { sleepy: true }),
    ],
    props: ['zzz', 'notes'],
  },
  'backyard-camping-on-mars': {
    sky: 'night',
    ground: 'dunes',
    backdrop: [S('planet', 470, 150, 0.5, { color: '#e0683a', face: false })],
    subjects: [
      S('rocket', 300, 420, 0.9, { fin: '#e0683a' }),
      kid(110, 600, 0.55, { hat: 'helmet', pose: 'up' }),
      S('pup', 490, 630, 0.4, { hat: 'helmet' }),
    ],
    props: ['stars'],
  },
  'big-sister-swap': {
    sky: 'sunny',
    ground: 'garden',
    sun: [480, 110, 36],
    backdrop: [S('swing', 300, 430, 0.8)],
    subjects: [
      kid(300, 470, 0.75, { pose: 'up', mouth: 'smile', look: 4 }),
      kid(110, 600, 0.55, { pose: 'wave', mouth: 'smile' }),
      S('sandwich', 490, 650, 0.3),
    ],
    props: ['hearts'],
  },
};
