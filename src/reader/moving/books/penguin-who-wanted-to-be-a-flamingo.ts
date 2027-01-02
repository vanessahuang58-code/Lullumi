// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-01.webp';
import sheet2 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-02.webp';
import sheet5 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-05.webp';
import sheet6 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-06.webp';
import sheet7 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-07.webp';
import sheet8 from '@/assets/moving/penguin-who-wanted-to-be-a-flamingo/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 222] },
        water: [
          { box: [445, 682, 296, 222], crop: [0, 0, 296, 222], flow: [31, 3] },
          { box: [1001, 676, 199, 113], crop: [300, 0, 199, 113], flow: [31, 0] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 188] },
        water: [{ box: [732, 511, 399, 188], crop: [0, 0, 399, 188], flow: [27, 3] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 64] },
        glow: [{ box: [502, 205, 190, 190], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [630, 240, 280, 130], crop: [0, 0, 240, 80], flow: [140, 0] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [791, 359] },
        water: [{ box: [110, 700, 791, 359], crop: [0, 0, 791, 359], flow: [27, 7] }],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        vapor: [{ box: [590, 230, 200, 120], crop: [0, 0, 240, 80], flow: [100, 0] }],
      },
      shine: [[610, 620, 45, 45, 1]],
    },
  ],
]);
export default pages;
