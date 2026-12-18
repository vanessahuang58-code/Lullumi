import { S, kid } from '../shorthands.mjs';

export default {
  'brave-little-samosa': {
    sky: 'festival',
    ground: 'city',
    subjects: [
      S('diya', 320, 500, 0.85),
      S('diya', 480, 650, 0.32),
      S('diya', 300, 690, 0.28),
      S('mooncake', 480, 560, 0.22, { float: true }),
      kid(110, 600, 0.56, { pose: 'point', mouth: 'smile' }),
    ],
    props: ['marigolds', 'sparkles'],
  },
};
