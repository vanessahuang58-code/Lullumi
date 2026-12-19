// Covers for the True Stories shelves of great leaders and ancient worlds:
// the Lullumi friend who tells the story, big in the middle, with a thing
// from the true story, the child, and a place that fits.
import { S, kid } from './shorthands.mjs';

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
  nova: { kind: 'cat', color: '#9aa3c9', belly: '#e6e9f6' },
  barnaby: { kind: 'bear', hat: 'nightcap' },
  cheddar: { kind: 'mouse', color: '#d8b98a', belly: '#fff1dc' },
  mochi: { kind: 'bear', color: '#f4f1ea', belly: '#ffffff', mask: '#2a2a33' },
  moth: { kind: 'moth' },
  homer: { kind: 'otter' },
  bramble: { kind: 'hedgehog' },
  hazel: { kind: 'owl' },
  merlin: { kind: 'eagle' },
  lulu: { kind: 'firefly' },
  tiny: { kind: 'dino', color: '#7fb08a' },
  nori: { kind: 'whale', color: '#b7c6d6', spout: false },
  stretch: { kind: 'giraffe' },
  rascal: { kind: 'raccoon' },
  sparky: { kind: 'dragon' },
  opal: { kind: 'unicorn' },
};
const friend = (who, x, y, s, o = {}) => S(look[who].kind, x, y, s, { ...look[who], ...o });

export const trueStoriesSpecs = {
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
  'ashoka-and-the-kindness-pillars': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      friend('dream', 300, 470, 1.0, { mouth: 'smile' }),
      S('tree', 120, 420, 0.7),
      S('well', 480, 560, 0.5),
      kid(470, 640, 0.42, { pose: 'wave' }),
    ],
    props: ['leaves', 'sparkles'],
  },
  'akbar-and-the-clever-court': {
    sky: 'sunny',
    ground: 'castle',
    subjects: [
      friend('rascal', 300, 470, 1.0, { mouth: 'open' }),
      S('puzzle', 470, 620, 0.45, { r: 10 }),
      S('star', 130, 200, 0.4),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['sparkles'],
  },
  'gandhi-and-the-long-walk-to-the-sea': {
    sky: 'dawn',
    ground: 'beach',
    subjects: [
      friend('bramble', 300, 480, 1.0, { mouth: 'smile' }),
      S('spinningWheel', 470, 600, 0.45),
      kid(120, 610, 0.44, { pose: 'wave' }),
    ],
    props: ['sparkles'],
  },
  'mandela-and-the-rainbow-nation': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      S('rainbow', 300, 260, 0.9),
      friend('luna', 300, 480, 1.0, { mouth: 'smile' }),
      kid(470, 620, 0.44, { pose: 'up' }),
      S('flower', 120, 640, 0.4),
    ],
    props: ['hearts'],
  },
  'martin-luther-king-and-the-big-dream': {
    sky: 'dawn',
    ground: 'city',
    subjects: [
      friend('nova', 300, 480, 1.0, { mouth: 'smile' }),
      S('cloudFriend', 140, 230, 0.55),
      S('heart', 470, 240, 0.4),
      kid(470, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['stars'],
  },
  'abraham-lincoln-and-the-tall-hat': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      friend('stretch', 300, 440, 1.0, { mouth: 'smile' }),
      S('lantern', 470, 600, 0.45),
      S('book', 140, 650, 0.4, { r: -8 }),
      kid(120, 560, 0.42, { pose: 'point' }),
    ],
    props: ['leaves'],
  },
  'teddy-roosevelt-and-the-very-first-teddy-bear': {
    sky: 'sunny',
    ground: 'forest',
    subjects: [
      friend('barnaby', 300, 470, 1.05, { mouth: 'yawn' }),
      S('bear', 470, 620, 0.4, { color: '#c08a52' }),
      kid(120, 620, 0.44, { pose: 'hug' }),
    ],
    props: ['leaves', 'sparkles'],
  },
  'queen-elizabeth-and-the-golden-age': {
    sky: 'dusk',
    ground: 'castle',
    subjects: [
      friend('merlin', 300, 460, 1.0, { hat: 'wizard' }),
      S('book', 470, 620, 0.45, { r: 10 }),
      S('star', 130, 210, 0.4),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['sparkles', 'notes'],
  },
  'hatshepsut-and-the-ships-to-punt': {
    sky: 'sunny',
    ground: 'dunes',
    subjects: [
      friend('tiny', 300, 470, 1.0, { mouth: 'open' }),
      S('boat', 470, 600, 0.5),
      S('tree', 130, 600, 0.45),
      kid(140, 650, 0.4, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'queen-liliuokalani-and-her-songs': {
    sky: 'dusk',
    ground: 'beach',
    subjects: [
      friend('nori', 320, 470, 0.9),
      S('island', 130, 360, 0.5),
      kid(470, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['notes', 'petals'],
  },
  'prince-shotoku-who-listened-to-ten': {
    sky: 'dawn',
    ground: 'hills',
    subjects: [
      friend('hazel', 300, 470, 1.0, { extras: ['glasses'] }),
      S('tower', 470, 520, 0.5),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['petals'],
  },
  'the-kangxi-emperor-and-the-noon-shadow': {
    sky: 'sunny',
    ground: 'castle',
    subjects: [
      friend('mochi', 300, 480, 1.0, { mouth: 'smile' }),
      S('book', 470, 620, 0.45, { r: 8 }),
      S('bamboo', 120, 470, 0.6),
      kid(470, 470, 0.36, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'cyrus-the-great-and-the-paradise-garden': {
    sky: 'dawn',
    ground: 'garden',
    subjects: [
      friend('opal', 300, 470, 1.0),
      S('flower', 470, 620, 0.5, { color: '#ff7aa8' }),
      S('rainbow', 300, 220, 0.7),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['petals'],
  },
  'benito-juarez-the-shepherd-boy-who-learned-to-read': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      friend('lumi', 300, 480, 1.0, { mouth: 'smile' }),
      S('sheep', 470, 600, 0.45),
      S('book', 130, 640, 0.4, { r: -10 }),
      kid(130, 560, 0.42, { pose: 'point' }),
    ],
    props: ['sparkles'],
  },
  'wangari-maathai-and-the-million-trees': {
    sky: 'night',
    ground: 'forest',
    moon: [470, 120, 38],
    subjects: [
      friend('lulu', 300, 430, 1.1),
      S('seed', 300, 640, 0.5),
      S('tree', 120, 470, 0.6),
      kid(470, 620, 0.44, { pose: 'point' }),
    ],
    props: ['fireflies', 'stars'],
  },
  'emperor-pedro-and-the-talking-machine': {
    sky: 'sunny',
    ground: 'jungle',
    subjects: [
      friend('sparky', 300, 460, 1.0, { mouth: 'open' }),
      S('musicBox', 470, 620, 0.45),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['stars', 'sparkles'],
  },
  'alfred-the-great-and-the-burnt-cakes': {
    sky: 'night',
    ground: 'meadow',
    moon: [480, 120, 36],
    subjects: [
      S('lantern', 300, 440, 0.8),
      friend('moth', 180, 330, 0.45),
      friend('moth', 420, 320, 0.4),
      friend('moth', 300, 250, 0.38),
      S('cake', 470, 630, 0.4),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['stars'],
  },
  'jose-rizal-and-the-other-slipper': {
    sky: 'day',
    ground: 'sea',
    subjects: [
      friend('homer', 300, 470, 1.0, { mouth: 'open' }),
      S('slipper', 470, 600, 0.45),
      S('boat', 130, 560, 0.45),
      kid(470, 470, 0.36, { pose: 'wave' }),
    ],
    props: ['bubbles'],
  },
  'king-moshoeshoe-and-the-mountain-of-night': {
    sky: 'night',
    ground: 'hills',
    moon: [470, 120, 36],
    subjects: [
      friend('cheddar', 300, 480, 1.0, { mouth: 'smile' }),
      S('hat', 470, 620, 0.45, { color: '#d9b25c' }),
      S('cheese', 130, 640, 0.4),
      kid(130, 560, 0.42, { pose: 'wave' }),
    ],
    props: ['stars'],
  },
};
