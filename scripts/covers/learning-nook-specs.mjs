// Covers for the Learning Nook shelves: the friend who guides the book, big in
// the middle, with a thing from the topic, the child, and a place that fits.
import { S, kid } from './shorthands.mjs';
import { friend } from './true-stories-specs.mjs';

export const learningNookSpecs = {
  'the-sun-our-very-own-star': {
    sky: 'sunny',
    ground: 'meadow',
    sun: [430, 170, 80],
    subjects: [
      friend('sparky', 280, 490, 0.95, { mouth: 'open' }),
      S('flower', 470, 630, 0.42),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['sparkles'],
  },
  'the-moon-is-not-cheese': {
    sky: 'night',
    ground: 'hills',
    subjects: [
      S('bigMoon', 440, 190, 0.6),
      friend('cheddar', 290, 480, 1.0, { mouth: 'open' }),
      S('cheese', 470, 640, 0.42),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['stars'],
  },
  'mercury-and-venus-the-hot-neighbours': {
    sky: 'dusk',
    ground: 'space',
    subjects: [
      friend('nova', 300, 480, 1.0, { mouth: 'smile' }),
      S('planet', 130, 200, 0.4, { color: '#a7a3a0' }),
      S('planet', 460, 210, 0.55, { color: '#f2d38a' }),
      kid(470, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['stars'],
  },
  'earth-our-blue-home': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      friend('dream', 300, 480, 1.0, { mouth: 'smile' }),
      S('planet', 460, 200, 0.6, { color: '#4f9be0' }),
      S('tree', 120, 440, 0.6),
      kid(470, 630, 0.44, { pose: 'wave' }),
    ],
    props: ['leaves'],
  },
  'mars-the-red-planet': {
    sky: 'dusk',
    ground: 'dunes',
    subjects: [
      friend('rascal', 300, 470, 1.0, { mouth: 'open' }),
      S('planet', 460, 190, 0.5, { color: '#d0643c' }),
      S('magnifier', 470, 640, 0.4),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['stardust'],
  },
  'jupiter-the-giant-planet': {
    sky: 'deepnight',
    ground: 'space',
    subjects: [
      S('planet', 300, 230, 0.95, { color: '#d9a66b' }),
      friend('barnaby', 300, 520, 0.9, { mouth: 'open' }),
      kid(120, 630, 0.42, { pose: 'wave' }),
    ],
    props: ['stars'],
  },
  'saturn-and-its-sparkly-rings': {
    sky: 'deepnight',
    ground: 'space',
    subjects: [
      S('planet', 300, 220, 0.85, { color: '#e8c98a', ring: true }),
      friend('nori', 300, 520, 0.9, { mouth: 'open' }),
      kid(470, 620, 0.42, { pose: 'up' }),
    ],
    props: ['stars', 'notes'],
  },
  'uranus-neptune-and-little-pluto': {
    sky: 'deepnight',
    ground: 'space',
    subjects: [
      friend('stretch', 300, 470, 1.0, { mouth: 'smile' }),
      S('planet', 120, 200, 0.45, { color: '#8fd6d8' }),
      S('planet', 470, 260, 0.45, { color: '#3d63c9' }),
      S('heart', 470, 620, 0.3),
      kid(120, 630, 0.42, { pose: 'up' }),
    ],
    props: ['stars'],
  },
  'stars-and-star-pictures': {
    sky: 'deepnight',
    ground: 'hills',
    subjects: [
      friend('luna', 300, 480, 1.0, { mouth: 'open' }),
      S('star', 130, 180, 0.45),
      S('star', 470, 220, 0.35),
      kid(470, 620, 0.44, { pose: 'up' }),
    ],
    props: ['stars', 'stardust'],
  },
  'astronauts-and-rockets': {
    sky: 'dusk',
    ground: 'hills',
    subjects: [
      S('rocket', 470, 380, 0.8),
      friend('merlin', 280, 480, 0.95, { mouth: 'open' }),
      kid(120, 630, 0.44, { pose: 'up' }),
    ],
    props: ['stars'],
  },
  'whales-the-giants-of-the-sea': {
    sky: 'day',
    ground: 'sea',
    subjects: [
      S('whale', 400, 560, 0.9, { color: '#5c7fb3' }),
      friend('homer', 200, 440, 0.8, { mouth: 'open' }),
      kid(120, 640, 0.4, { pose: 'wave' }),
    ],
    props: ['bubbles'],
  },
  'the-octopus-and-its-eight-arms': {
    sky: 'day',
    ground: 'seabed',
    subjects: [
      friend('bramble', 300, 480, 1.0, { mouth: 'smile' }),
      S('seashell', 470, 640, 0.4),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['bubbles', 'fish'],
  },
  'coral-reefs-and-sea-turtles': {
    sky: 'day',
    ground: 'seabed',
    subjects: [
      friend('mimi', 300, 480, 1.0, { mouth: 'smile' }),
      S('seashell', 120, 650, 0.35),
      kid(470, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['fish', 'bubbles'],
  },
  'glowing-creatures-of-the-deep-sea': {
    sky: 'deepnight',
    ground: 'seabed',
    subjects: [
      friend('lulu', 300, 440, 0.9, { mouth: 'smile' }),
      S('lantern', 470, 600, 0.4),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['fireflies', 'bubbles'],
  },
  'tyrannosaurus-rex-the-tyrant-lizard-king': {
    sky: 'sunny',
    ground: 'jungle',
    subjects: [
      friend('tiny', 300, 470, 1.05, { mouth: 'open' }),
      S('fossil', 470, 640, 0.42),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['leaves'],
  },
  'the-long-neck-dinosaurs': {
    sky: 'day',
    ground: 'jungle',
    subjects: [
      S('dino', 430, 420, 1.0, { color: '#8fb27a' }),
      friend('stretch', 220, 460, 0.95, { mouth: 'smile' }),
      kid(120, 640, 0.4, { pose: 'wave' }),
    ],
    props: ['leaves'],
  },
  'mary-anning-and-the-fossil-beach': {
    sky: 'day',
    ground: 'beach',
    subjects: [
      friend('hazel', 300, 470, 1.0, { mouth: 'smile' }),
      S('fossil', 470, 630, 0.42),
      S('magnifier', 130, 640, 0.36),
      kid(470, 470, 0.36, { pose: 'point' }),
    ],
    props: ['sparkles'],
  },
  'dinosaurs-that-became-birds': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      friend('merlin', 300, 460, 1.0, { mouth: 'open' }),
      S('egg', 470, 640, 0.38),
      S('dino', 120, 600, 0.45, { color: '#e0a35a' }),
      kid(470, 470, 0.34, { pose: 'wave' }),
    ],
    props: ['leaves'],
  },
  'from-the-wheel-to-the-bicycle': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      friend('rascal', 300, 470, 1.0, { mouth: 'smile' }),
      S('car', 470, 620, 0.5),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['sparkles'],
  },
  'the-light-bulb-and-the-long-glow': {
    sky: 'night',
    ground: 'room',
    subjects: [
      friend('lulu', 300, 430, 0.9, { mouth: 'smile' }),
      S('nightLight', 470, 620, 0.45),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['fireflies'],
  },
  'the-telephone-from-wires-to-video-calls': {
    sky: 'dusk',
    ground: 'hills',
    subjects: [
      friend('dream', 300, 470, 1.0, { mouth: 'smile' }),
      S('heart', 470, 380, 0.4),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['hearts'],
  },
  'the-wright-brothers-first-flight': {
    sky: 'day',
    ground: 'dunes',
    subjects: [
      S('kite', 450, 240, 0.6, { r: 12 }),
      friend('sparky', 280, 470, 1.0, { mouth: 'open' }),
      kid(120, 630, 0.44, { pose: 'point' }),
    ],
    props: ['sparkles'],
  },
  'my-heart-goes-thump': {
    sky: 'sunny',
    ground: 'meadow',
    subjects: [
      friend('rory', 300, 470, 1.0, { mouth: 'open' }),
      S('heart', 470, 360, 0.45),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['hearts'],
  },
  'my-busy-brain': {
    sky: 'day',
    ground: 'beach',
    subjects: [
      friend('homer', 300, 470, 1.0, { mouth: 'open' }),
      S('seashell', 470, 640, 0.36),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['bubbles', 'sparkles'],
  },
  'the-big-food-journey': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      S('tree', 470, 430, 0.9),
      friend('gumdrop', 290, 480, 1.0, { mouth: 'smile' }),
      S('carrot', 130, 650, 0.36),
      kid(470, 640, 0.4, { pose: 'wave' }),
    ],
    props: ['leaves'],
  },
  'my-five-senses': {
    sky: 'dusk',
    ground: 'forest',
    subjects: [
      friend('hazel', 300, 450, 1.0, { mouth: 'smile' }),
      S('flower', 470, 640, 0.4),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['fireflies', 'notes'],
  },
  'thunder-and-lightning': {
    sky: 'deepnight',
    ground: 'hills',
    subjects: [
      friend('luna', 300, 470, 1.0, { mouth: 'open' }),
      S('cloudFriend', 450, 220, 0.6),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['rain'],
  },
  'where-rain-comes-from': {
    sky: 'dawn',
    ground: 'garden',
    subjects: [
      S('bamboo', 500, 470, 0.8),
      friend('mochi', 290, 470, 1.0, { mouth: 'smile' }),
      kid(120, 640, 0.4, { pose: 'up' }),
    ],
    props: ['rain'],
  },
  'the-four-seasons': {
    sky: 'day',
    ground: 'forest',
    subjects: [
      friend('maple', 300, 470, 1.0, { mouth: 'smile' }),
      S('bamboo', 480, 520, 0.6),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['leaves', 'petals'],
  },
  'snow-ice-and-winter-sleep': {
    sky: 'dawn',
    ground: 'snow',
    subjects: [
      friend('barnaby', 300, 470, 1.0, { mouth: 'smile' }),
      S('tree', 490, 450, 0.8),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['snow'],
  },
  'drums-of-west-africa': {
    sky: 'dusk',
    ground: 'dunes',
    subjects: [
      friend('rory', 280, 460, 1.0, { mouth: 'open' }),
      S('drum', 470, 610, 0.5),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['notes'],
  },
  'the-steelpan-of-trinidad': {
    sky: 'sunny',
    ground: 'beach',
    subjects: [
      friend('nori', 300, 420, 0.9, { mouth: 'smile' }),
      S('steelDrum', 470, 620, 0.5),
      kid(120, 630, 0.42, { pose: 'wave' }),
    ],
    props: ['notes', 'sparkles'],
  },
  'sitar-and-tabla-of-india': {
    sky: 'dusk',
    ground: 'garden',
    subjects: [
      friend('opal', 300, 460, 1.0, { mouth: 'smile' }),
      S('drum', 470, 630, 0.4),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['notes', 'petals'],
  },
  'instruments-around-the-world': {
    sky: 'night',
    ground: 'hills',
    subjects: [
      friend('moth', 160, 330, 0.5),
      friend('moth', 440, 310, 0.5),
      friend('moth', 300, 200, 0.45),
      S('drum', 450, 620, 0.42),
      kid(220, 620, 0.44, { pose: 'up' }),
    ],
    props: ['notes', 'stars'],
  },
  'van-gogh-and-the-starry-night': {
    sky: 'deepnight',
    ground: 'hills',
    moon: [460, 130, 42],
    subjects: [
      friend('nova', 300, 470, 1.0, { mouth: 'smile' }),
      S('flower', 470, 630, 0.45),
      kid(120, 620, 0.44, { pose: 'point' }),
    ],
    props: ['stars', 'stardust'],
  },
  'frida-kahlo-paints-herself': {
    sky: 'sunny',
    ground: 'garden',
    subjects: [
      friend('braille', 300, 470, 1.0, { mouth: 'smile' }),
      S('frame', 470, 560, 0.5),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['petals'],
  },
  'hokusai-and-the-great-wave': {
    sky: 'dawn',
    ground: 'beach',
    subjects: [
      friend('mochi', 300, 470, 1.0, { mouth: 'smile' }),
      S('boat', 470, 540, 0.45),
      kid(120, 600, 0.42, { pose: 'point' }),
    ],
    props: ['bubbles'],
  },
  'matisse-paints-with-scissors': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      friend('bramble', 300, 480, 1.0, { mouth: 'smile' }),
      S('star', 470, 300, 0.5),
      S('leaf', 130, 300, 0.45),
      kid(470, 630, 0.42, { pose: 'up' }),
    ],
    props: ['confetti'],
  },
  'when-i-feel-angry': {
    sky: 'sunny',
    ground: 'room',
    subjects: [
      friend('rory', 280, 450, 1.0, { mouth: 'open' }),
      S('blocks', 470, 620, 0.5),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['confetti'],
  },
  'when-i-feel-worried': {
    sky: 'dawn',
    ground: 'meadow',
    subjects: [
      friend('bramble', 300, 480, 1.0, { mouth: 'smile' }),
      S('jar', 470, 620, 0.45),
      kid(120, 620, 0.44, { pose: 'wave' }),
    ],
    props: ['bubbles'],
  },
  'when-i-miss-someone': {
    sky: 'night',
    ground: 'hills',
    subjects: [
      S('bigMoon', 440, 190, 0.7),
      friend('dream', 280, 470, 1.0, { mouth: 'smile' }),
      kid(120, 620, 0.44, { pose: 'up' }),
    ],
    props: ['stars', 'hearts'],
  },
  'asking-for-help-is-brave': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('tree', 470, 430, 0.95),
      S('kite', 470, 220, 0.45, { r: 12 }),
      friend('lumi', 270, 480, 1.0, { mouth: 'smile' }),
      kid(110, 630, 0.42, { pose: 'point' }),
    ],
    props: ['leaves'],
  },
};
