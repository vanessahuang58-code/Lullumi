// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/race-that-ran-on-lunch/page-02.webp';
import sheet10 from '@/assets/moving/race-that-ran-on-lunch/page-10.webp';
import sheet11 from '@/assets/moving/race-that-ran-on-lunch/page-11.webp';
import sheet12 from '@/assets/moving/race-that-ran-on-lunch/page-12.webp';
import sheet14 from '@/assets/moving/race-that-ran-on-lunch/page-14.webp';
import sheet15 from '@/assets/moving/race-that-ran-on-lunch/page-15.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        vapor: [{ box: [605, 20, 180, 80], crop: [0, 0, 240, 80], flow: [90, 0] }],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 80] },
        water: [{ box: [669, 213, 73, 43], crop: [244, 0, 73, 43], flow: [-3, 11] }],
        vapor: [{ box: [274, 20, 213, 90], crop: [0, 0, 240, 80], flow: [107, 0] }],
      },
    },
  ],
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
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 80] },
        vapor: [{ box: [290, 80, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 96] },
        water: [{ box: [918, 345, 64, 96], crop: [0, 0, 64, 96], flow: [1, 12] }],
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
