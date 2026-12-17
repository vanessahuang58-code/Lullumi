const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

export default {
  'somebody-took-the-moons-spoon': {
    sky: 'deepnight',
    ground: 'forest',
    subjects: [
      S('bigMoon', 300, 250, 0.85, { sleepy: false, mouth: 'o', float: true }),
      S('raccoon', 330, 560, 0.75),
      kid(110, 600, 0.5, { pajamas: true, pose: 'point', mouth: 'o' }),
      S('owl', 495, 545, 0.36),
      S('teacup', 470, 690, 0.28),
    ],
    props: ['stars'],
  },
  'quiet-fox-knows-where-the-acorn-is': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      S('fox', 300, 450, 1.0, { color: '#d9826a' }),
      S('squirrel', 490, 620, 0.45, { mouth: 'o' }),
      kid(110, 600, 0.5, { pose: 'point' }),
      S('acorn', 300, 690, 0.3),
    ],
    props: ['leaves'],
  },
  'pebble-and-pinecone-go-fishing': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('frog', 300, 450, 0.95, { mouth: 'smile' }),
      kid(110, 590, 0.55),
      S('sandwich', 230, 690, 0.22),
      S('acorn', 480, 650, 0.32),
    ],
    props: ['bubbles'],
  },
  'all-the-things-your-hands-will-do': {
    sky: 'sunny',
    ground: 'garden',
    sun: [500, 110, 40],
    subjects: [
      S('heart', 300, 300, 0.75, { float: true }),
      kid(300, 540, 0.8, { pose: 'up', mouth: 'smile' }),
      S('fox', 490, 630, 0.42),
      S('flower', 110, 640, 0.35, { color: '#ffd36a' }),
    ],
    props: ['sparkles'],
  },
  'when-you-wake-up-tomorrow': {
    sky: 'night',
    wall: { windowAt: [450, 200] },
    ground: 'room',
    subjects: [
      S('bed', 280, 520, 0.95, { quilt: '#8a7ad8' }),
      kid(230, 455, 0.42, { pajamas: true, float: true, mouth: 'smile' }),
      S('cat', 470, 640, 0.4, { color: '#a8a8b8', sleepy: true }),
      S('shoe', 110, 680, 0.25),
    ],
    props: ['rain', 'zzz'],
  },
  'star-that-picked-you': {
    sky: 'deepnight',
    ground: 'hills',
    subjects: [
      S('star', 300, 280, 0.75, { float: true }),
      S('pup', 470, 600, 0.55, { color: '#fff4d8' }),
      kid(140, 590, 0.55, { pajamas: true, pose: 'point', mouth: 'o' }),
    ],
    props: ['stars', 'stardust'],
  },
  'how-to-catch-a-snow-sprite': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('butterfly', 330, 290, 0.6, { float: true, color: '#cfe8ff' }),
      kid(230, 560, 0.75, { pose: 'up', mouth: 'o', hat: 'beanie' }),
      S('teacup', 470, 650, 0.4),
      S('magnifier', 470, 520, 0.3, { float: true, r: -20 }),
    ],
    props: ['snow'],
  },
  'how-to-build-a-trap-for-a-birthday-wish': {
    sky: 'warm',
    wall: { windowAt: [470, 200] },
    ground: 'room',
    subjects: [
      S('cake', 300, 470, 0.95),
      S('jar', 470, 300, 0.45, { color: '#ffe08a', float: true }),
      kid(110, 590, 0.55, { hat: 'party', pose: 'up', mouth: 'open' }),
      S('pup', 490, 640, 0.4, { color: '#c89a6a' }),
    ],
    props: ['confetti'],
  },
  'pumpkin-who-wanted-to-be-picked': {
    sky: 'sunset',
    ground: 'hills',
    subjects: [
      S('pumpkin', 300, 460, 1.0, { color: '#e8862a' }),
      S('scarecrow', 500, 520, 0.45),
      kid(110, 590, 0.55, { pose: 'point', mouth: 'smile' }),
      S('pumpkin', 450, 680, 0.28, { color: '#f5962a' }),
    ],
    props: ['leaves'],
  },
  'grumpy-snowman': {
    sky: 'snowy',
    ground: 'snow',
    subjects: [
      S('snowman', 280, 440, 0.95, { scarf: '#4a9a5a' }),
      S('pup', 470, 620, 0.5, { color: '#f4f8ff' }),
      kid(110, 610, 0.5, { hat: 'beanie' }),
      S('bird', 220, 260, 0.22, { float: true, color: '#c8603a' }),
    ],
    props: ['snow'],
  },
};
