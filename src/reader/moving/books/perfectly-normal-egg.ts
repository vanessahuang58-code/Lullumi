// Made by scripts/moving/cut.py; do not edit.
import sheet5 from '@/assets/moving/perfectly-normal-egg/page-05.webp';
import sheet6 from '@/assets/moving/perfectly-normal-egg/page-06.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [629, 192] },
        water: [
          { box: [286, 522, 629, 60], crop: [0, 132, 629, 60], flow: [26, 0] },
          { box: [411, 601, 492, 128], crop: [0, 0, 492, 128], flow: [24, 0] },
        ],
      },
      shine: [[295, 520, 110, 430, 0.2]],
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [
          { box: [376, 460, 120, 120], crop: [0, 0, 64, 64] },
          { box: [825, 732, 240, 240], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
