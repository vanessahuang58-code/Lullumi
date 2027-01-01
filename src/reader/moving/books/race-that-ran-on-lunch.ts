// Made by scripts/moving/cut.py; do not edit.
import sheet11 from '@/assets/moving/race-that-ran-on-lunch/page-11.webp';
import sheet15 from '@/assets/moving/race-that-ran-on-lunch/page-15.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 240] },
        glow: [{ box: [778, 290, 110, 110], crop: [328, 0, 64, 64] }],
        vapor: [
          { box: [805, 202, 70, 87], crop: [0, 0, 80, 240], flow: [0, -43] },
          { box: [44, 320, 173, 90], crop: [84, 0, 240, 80], flow: [87, 0] },
        ],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 64] },
        glow: [
          { box: [111, 242, 90, 90], crop: [0, 0, 64, 64] },
          { box: [190, 252, 90, 90], crop: [68, 0, 64, 64] },
          { box: [284, 252, 90, 90], crop: [0, 0, 64, 64] },
          { box: [402, 235, 90, 90], crop: [0, 0, 64, 64] },
          { box: [508, 206, 90, 90], crop: [0, 0, 64, 64] },
          { box: [615, 162, 90, 90], crop: [0, 0, 64, 64] },
          { box: [720, 92, 90, 90], crop: [0, 0, 64, 64] },
          { box: [768, 51, 90, 90], crop: [0, 0, 64, 64] },
          { box: [828, 68, 90, 90], crop: [136, 0, 64, 64] },
          { box: [950, 168, 90, 90], crop: [0, 0, 64, 64] },
          { box: [1008, 199, 90, 90], crop: [0, 0, 64, 64] },
          { box: [1091, 215, 90, 90], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
