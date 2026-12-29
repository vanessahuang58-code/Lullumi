// Covers for the Lumiverse stories: the friend big in the middle, the child beside
// them, and the odd thing the story is about. Same spec shape as specs.mjs.

import { S, kid } from './shorthands.mjs';

const wolf = { color: '#9ea3b0', belly: '#eef0f4', extras: ['headstar'] };
const cat = { color: '#9aa3c9', belly: '#e6e9f6' };
const eagle = { color: '#6b4a2e', belly: '#f2efe6', hat: 'wizard' };
const mouse = { color: '#d8b98a', belly: '#fff1dc' };
const koala = { color: '#a7a9ad', belly: '#e8e8ec' };
const panda = { color: '#f4f1ea', belly: '#ffffff', mask: '#2a2a33' };
const axolotl = { color: '#f5a8c4', belly: '#ffe0ec', extras: [] };
const night = { pajamas: true };

export const lumiverseSpecs = {
  'moon-is-closed-on-tuesdays': {
    sky: 'deepnight',
    ground: 'clouds',
    backdrop: [S('ladder', 440, 400, 0.9, { r: 8 })],
    subjects: [
      S('mouse', 290, 490, 0.95, { ...mouse, mouth: 'o' }),
      S('bigMoon', 440, 180, 0.6, { float: true }),
      S('cheese', 480, 630, 0.42),
      kid(110, 615, 0.5, { ...night, pose: 'up' }),
    ],
    props: ['stars'],
  },
  'star-in-the-lost-and-found': {
    sky: 'night',
    ground: 'town',
    subjects: [
      S('wolf', 290, 470, 0.95, { ...wolf, mouth: 'smile' }),
      S('star', 460, 300, 0.45, { float: true, r: 10 }),
      S('umbrella', 490, 600, 0.38),
      kid(110, 615, 0.5, { pose: 'wave' }),
    ],
    props: ['stardust'],
  },
  'barnabys-dream-got-out': {
    sky: 'dusk',
    ground: 'town',
    subjects: [
      S('bear', 300, 480, 1.05, { hat: 'nightcap', sleepy: true, mouth: 'smile' }),
      S('pancakes', 460, 250, 0.45, { float: true, r: 12 }),
      S('fish', 140, 270, 0.4, { float: true }),
      kid(110, 620, 0.48, { ...night, pose: 'up' }),
    ],
    props: ['zzz', 'sparkles'],
  },
  'red-sock-in-with-the-clouds': {
    sky: 'sunset',
    ground: 'hills',
    subjects: [
      S('bunny', 300, 480, 0.95, { mouth: 'o' }),
      S('cloudFriend', 440, 220, 0.55, { float: true }),
      S('sock', 460, 560, 0.4, { r: -12 }),
      kid(110, 620, 0.48, { mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
  'case-of-the-green-moon': {
    sky: 'deepnight',
    ground: 'city',
    subjects: [
      S('cat', 300, 470, 1.0, { ...cat, mouth: 'smile' }),
      S('bigMoon', 450, 180, 0.55, { float: true }),
      S('magnifier', 450, 540, 0.42, { r: 14 }),
      S('frog', 500, 655, 0.32),
      kid(110, 620, 0.48, { pose: 'point' }),
    ],
    props: ['fireflies'],
  },
  'machine-that-put-things-back': {
    sky: 'day',
    ground: 'town',
    subjects: [
      S('raccoon', 290, 480, 1.0, { mouth: 'open' }),
      S('clock', 460, 380, 0.5, { float: true, r: -8 }),
      S('hen', 490, 640, 0.36),
      kid(110, 620, 0.48, { pose: 'up', mouth: 'o' }),
    ],
    props: ['confetti'],
  },
  'cloud-on-stretchs-head': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      S('giraffe', 310, 480, 1.1, { mouth: 'o' }),
      S('cloudFriend', 310, 130, 0.5, { float: true }),
      S('goat', 495, 640, 0.36),
      kid(110, 620, 0.48, { pose: 'up' }),
    ],
    props: ['leaves'],
  },
  'blanket-that-wanted-a-day-off': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      S('bear', 300, 480, 1.0, { ...koala, mouth: 'o' }),
      S('suitcase', 470, 600, 0.42),
      S('quilt', 450, 270, 0.45, { float: true, r: 14 }),
      kid(110, 620, 0.48),
    ],
    props: ['leaves'],
  },
  'who-let-the-sounds-out': {
    sky: 'dawn',
    ground: 'garden',
    subjects: [
      S('owl', 300, 460, 1.0, { mouth: 'o' }),
      S('jar', 455, 570, 0.45, { r: 10 }),
      S('cow', 495, 655, 0.34),
      kid(110, 620, 0.48, { mouth: 'o' }),
    ],
    props: ['notes'],
  },
  'homers-ideas-need-feeding': {
    sky: 'sunny',
    ground: 'meadow',
    backdrop: [S('kite', 460, 200, 0.5, { r: 12 })],
    subjects: [
      S('otter', 300, 470, 1.0, { mouth: 'open' }),
      S('umbrella', 460, 420, 0.36, { r: -10 }),
      S('hat', 480, 640, 0.36),
      kid(110, 620, 0.48, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'welcome-to-the-iceberg-hotel': {
    sky: 'snowy',
    ground: 'sea',
    backdrop: [S('castle', 430, 330, 0.6)],
    subjects: [
      S('penguin', 290, 480, 1.0, { mouth: 'smile' }),
      S('whale', 480, 630, 0.42),
      kid(110, 620, 0.48, { hat: 'beanie' }),
    ],
    props: ['snow'],
  },
  'very-small-merlin': {
    sky: 'day',
    ground: 'garden',
    subjects: [
      kid(230, 500, 0.95, { mouth: 'o' }),
      S('bird', 420, 420, 0.34, { ...eagle, float: true, mouth: 'open' }),
      S('flower', 490, 580, 0.6),
      S('ant', 400, 660, 0.3),
    ],
    props: ['petals'],
  },
  'volcano-says-its-fine': {
    sky: 'sunset',
    ground: 'beach',
    backdrop: [S('volcano', 380, 360, 1.05)],
    subjects: [
      S('bear', 260, 560, 0.7, { ...panda, mouth: 'smile' }),
      S('teapot', 430, 640, 0.36),
      kid(105, 620, 0.48),
    ],
    props: ['stardust'],
  },
  'all-the-way-down-in-maples-bag': {
    sky: 'warm',
    ground: 'hills',
    subjects: [
      S('redpanda', 290, 460, 0.95, { mouth: 'o' }),
      S('backpack', 450, 560, 0.62, { r: 8 }),
      S('sock', 470, 270, 0.4, { float: true, r: 16 }),
      kid(110, 620, 0.48, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'town-on-mimis-back': {
    sky: 'day',
    ground: 'garden',
    subjects: [
      S('turtle', 310, 500, 1.1, { mouth: 'smile' }),
      S('house', 330, 340, 0.3, { float: true }),
      S('magnifier', 190, 470, 0.36, { float: true, r: -20 }),
      kid(100, 620, 0.48, { mouth: 'o' }),
    ],
    props: ['flowersFloat'],
  },
  'bramble-goes-to-the-end-of-the-world': {
    sky: 'dusk',
    ground: 'clouds',
    subjects: [
      S('hedgehog', 300, 480, 1.0, { mouth: 'o' }),
      S('duck', 490, 640, 0.38),
      S('ladder', 460, 330, 0.5, { float: true, r: 10 }),
      kid(110, 620, 0.48, { pose: 'point' }),
    ],
    props: ['stars'],
  },
  'dark-is-afraid-of-lulu': {
    sky: 'deepnight',
    ground: 'meadow',
    subjects: [
      S('ghost', 330, 420, 1.1, { color: '#5a5a9a', float: true }),
      S('firefly', 170, 400, 0.45, { float: true, mouth: 'o' }),
      kid(110, 620, 0.48, night),
    ],
    props: ['fireflies', 'stars'],
  },
  'dont-tell-hypa': {
    sky: 'sunny',
    ground: 'sea',
    subjects: [
      S('whale', 300, 460, 0.95, { color: '#7fa9c9' }),
      S('crab', 480, 630, 0.42),
      kid(110, 620, 0.46, { hat: 'party', pose: 'wave' }),
    ],
    props: ['bunting', 'confetti'],
  },
  'keyhole-at-the-bottom-of-the-sea': {
    sky: 'under',
    ground: 'seabed',
    subjects: [
      S('whale', 310, 420, 0.9, { color: '#b7c6d6', spout: false, float: true }),
      S('fish', 480, 580, 0.36, { color: '#ffd36a', fin: '#fff6e3', float: true }),
      S('seashell', 440, 680, 0.4),
      kid(110, 600, 0.46, { hat: 'helmet', pose: 'point' }),
    ],
    props: ['bubbles'],
  },
  'tinys-egg-hatches-a-moon': {
    sky: 'dusk',
    ground: 'jungle',
    subjects: [
      S('dino', 290, 450, 1.1, { color: '#7fb08a', mouth: 'smile' }),
      S('bigMoon', 460, 590, 0.32),
      kid(110, 625, 0.46, { ...night, pose: 'up' }),
    ],
    props: ['stars', 'leaves'],
  },
  'finally-the-story-about-the-goat': {
    sky: 'night',
    ground: 'forest',
    subjects: [
      S('dragon', 280, 460, 1.05, { color: '#6cc48a', wingColor: '#b8f0d0', mouth: 'open' }),
      S('goat', 475, 590, 0.55, { extras: ['glasses'] }),
      kid(105, 620, 0.48),
    ],
    props: ['stardust', 'fireflies'],
  },
  'asked-for-a-plumber-got-a-unicorn': {
    sky: 'warm',
    ground: 'town',
    backdrop: [S('rainbow', 340, 330, 1.2)],
    subjects: [
      S('unicorn', 310, 470, 1.0, { maneColor: '#ffb38a', mouth: 'smile' }),
      S('bathtub', 480, 640, 0.42),
      kid(110, 620, 0.48, { mouth: 'o' }),
    ],
    props: ['rain'],
  },
  'rory-and-the-valley-where-nobody-roars': {
    sky: 'dawn',
    ground: 'hills',
    subjects: [
      S('lion', 300, 470, 1.05, { mouth: 'open' }),
      S('hare', 490, 635, 0.4),
      kid(110, 620, 0.48, { mouth: 'smile' }),
    ],
    props: ['notes'],
  },
  'letters-got-loose': {
    sky: 'day',
    ground: 'town',
    subjects: [
      S('frog', 300, 470, 1.0, { ...axolotl, mouth: 'smile' }),
      S('book', 465, 590, 0.5, { r: 8 }),
      kid(110, 620, 0.48, { pose: 'up' }),
    ],
    props: ['confetti', 'notes'],
  },
  'letter-for-whoever-needs-it': {
    sky: 'dusk',
    ground: 'hills',
    subjects: [
      S('moth', 300, 400, 0.85, { float: true, mouth: 'smile' }),
      S('moth', 170, 270, 0.42, { float: true }),
      S('moth', 450, 260, 0.42, { float: true }),
      S('homework', 440, 540, 0.36, { float: true, r: 12 }),
      kid(110, 620, 0.48, { pose: 'wave' }),
    ],
    props: ['stars'],
  },
  'thing-under-the-bridge': {
    sky: 'dusk',
    ground: 'garden',
    subjects: [
      S('monster', 330, 440, 1.0, { color: '#6fa88a', mouth: 'smile' }),
      S('bunny', 200, 590, 0.5, { mouth: 'o' }),
      S('cake', 480, 630, 0.4),
      kid(85, 640, 0.42, { mouth: 'o' }),
    ],
    props: ['lanterns'],
  },
  'sun-doesnt-want-to-get-up': {
    sky: 'dawn',
    ground: 'clouds',
    sun: [440, 230, 70],
    subjects: [
      S('fox', 290, 490, 0.95, { mouth: 'open' }),
      S('bed', 470, 600, 0.5),
      kid(110, 620, 0.48, { ...night, pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'map-that-didnt-want-to-end': {
    sky: 'day',
    ground: 'hills',
    subjects: [
      S('fox', 290, 480, 0.95, { mouth: 'smile' }),
      S('map', 450, 400, 0.62, { float: true, r: 8 }),
      kid(110, 620, 0.48, { pose: 'point' }),
    ],
    props: ['leaves'],
  },
  'one-too-many-on-the-night-boat': {
    sky: 'deepnight',
    ground: 'sea',
    moon: [480, 110, 36],
    subjects: [
      S('boat', 300, 560, 1.0),
      S('wolf', 330, 390, 0.62, { ...wolf, mouth: 'yawn', float: true }),
      kid(200, 430, 0.42, { ...night, mouth: 'o', float: true }),
    ],
    props: ['stars', 'zzz'],
  },
  'stars-came-down-for-soup': {
    sky: 'snownight',
    ground: 'snow',
    subjects: [
      S('fox', 200, 490, 0.75, { mouth: 'smile' }),
      S('wolf', 420, 480, 0.78, { ...wolf, mouth: 'smile' }),
      S('soup', 310, 620, 0.5),
      S('star', 310, 260, 0.4, { float: true, r: -10 }),
      kid(100, 640, 0.42, { hat: 'beanie', pose: 'up' }),
    ],
    props: ['stardust', 'snow'],
  },
};
