// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/secret-garden-kingdom/page-01.webp';
import sheet4 from '@/assets/moving/secret-garden-kingdom/page-04.webp';
import sheet5 from '@/assets/moving/secret-garden-kingdom/page-05.webp';
import sheet6 from '@/assets/moving/secret-garden-kingdom/page-06.webp';
import sheet7 from '@/assets/moving/secret-garden-kingdom/page-07.webp';
import sheet8 from '@/assets/moving/secret-garden-kingdom/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 240] },
        glow: [{ box: [663, 660, 140, 140], crop: [84, 0, 64, 64] }],
        vapor: [{ box: [680, 478, 110, 153], crop: [0, 0, 80, 240], flow: [0, -77] }],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [{ box: [725, 220, 180, 100], crop: [0, 0, 240, 80], flow: [90, 0] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [786, 307] },
        water: [{ box: [205, 752, 786, 239], crop: [0, 0, 786, 239], flow: [34, 2] }],
        glow: [
          { box: [480, 395, 90, 90], crop: [0, 243, 64, 64] },
          { box: [595, 448, 84, 84], crop: [0, 243, 64, 64] },
          { box: [358, 618, 84, 84], crop: [0, 243, 64, 64] },
          { box: [589, 599, 72, 72], crop: [0, 243, 64, 64] },
          { box: [796, 578, 84, 84], crop: [0, 243, 64, 64] },
          { box: [828, 650, 80, 80], crop: [0, 243, 64, 64] },
          { box: [803, 778, 84, 84], crop: [68, 243, 64, 64] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        glow: [
          { box: [482, 250, 190, 190], crop: [244, 0, 64, 64] },
          { box: [845, 255, 90, 90], crop: [312, 0, 64, 64] },
          { box: [225, 790, 90, 90], crop: [244, 0, 64, 64] },
        ],
        vapor: [{ box: [604, 230, 173, 90], crop: [0, 0, 240, 80], flow: [87, 0] }],
      },
      shine: [[663, 640, 42, 45, 0.2]],
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [{ box: [413, 740, 260, 260], crop: [0, 0, 64, 64] }],
      },
      shine: [
        [510, 837, 68, 66, 1],
        [347, 522, 70, 58, 0.2],
      ],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 64] },
        glow: [{ box: [330, 255, 340, 340], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
