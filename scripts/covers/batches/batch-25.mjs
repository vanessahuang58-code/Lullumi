import { S, kid, pal } from '../shorthands.mjs';

export default {
  'why-did-you-move-here': {
    sky: 'sunny',
    ground: 'town',
    subjects: [
      S('suitcase', 530, 680, 0.5),
      kid(430, 560, 0.75, { mouth: 'smile', look: 3 }),
      kid(150, 560, 0.75, { pose: 'up', mouth: 'smile' }),
      pal('bunny', 290, 670, 0.45),
    ],
    props: ['hearts'],
  },
  'passport-with-no-stamps': {
    sky: 'dawn',
    ground: 'hills',
    subjects: [
      S('passport', 330, 500, 1.15),
      S('suitcase', 480, 650, 0.5),
      kid(110, 610, 0.6, { mouth: 'smile' }),
    ],
    props: ['sparkles'],
  },
  'what-if-there-were-no-rules': {
    sky: 'sunset',
    ground: 'city',
    subjects: [
      pal('cat', 350, 580, 1.05),
      S('icecream', 510, 660, 0.45),
      kid(130, 600, 0.65, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['confetti'],
  },
  'ladybug-law': {
    sky: 'day',
    ground: 'meadow',
    subjects: [
      S('beetle', 340, 500, 1.1),
      S('flower', 500, 660, 0.5),
      kid(120, 610, 0.6, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['petals'],
  },
  'case-of-the-purple-van': {
    sky: 'day',
    ground: 'town',
    subjects: [S('iceCreamVan', 350, 625, 1.15), kid(110, 640, 0.65, { pose: 'point' })],
    props: ['bunting'],
  },
  'how-to-buy-a-cheese': {
    sky: 'warm',
    ground: 'town',
    subjects: [
      S('cheese', 390, 560, 1.5),
      pal('mouse', 330, 680, 0.6),
      kid(130, 600, 0.65, { mouth: 'smile' }),
    ],
    props: ['coins'],
  },
  'gus-the-germ-goes-on-vacation': {
    sky: 'dawn',
    ground: 'hills',
    subjects: [
      S('germ', 350, 520, 1.15),
      S('suitcase', 510, 670, 0.55),
      kid(120, 610, 0.65, { pose: 'up', mouth: 'smile' }),
    ],
    props: ['bubbles'],
  },
};
