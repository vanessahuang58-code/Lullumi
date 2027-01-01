// Made by scripts/moving/cut.py; do not edit.
import sheet9 from '@/assets/moving/how-to-catch-a-snow-sprite/page-09.webp';
import sheet14 from '@/assets/moving/how-to-catch-a-snow-sprite/page-14.webp';
import sheet25 from '@/assets/moving/how-to-catch-a-snow-sprite/page-25.webp';
import sheet26 from '@/assets/moving/how-to-catch-a-snow-sprite/page-26.webp';
import sheet33 from '@/assets/moving/how-to-catch-a-snow-sprite/page-33.webp';
import sheet34 from '@/assets/moving/how-to-catch-a-snow-sprite/page-34.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 240] },
        vapor: [{ box: [480, 550, 65, 120], crop: [0, 0, 80, 240], flow: [0, -60] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 64] },
        glow: [{ box: [870, 654, 180, 180], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 64] },
        glow: [
          { box: [603, 147, 150, 150], crop: [0, 0, 64, 64] },
          { box: [621, 475, 90, 90], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    26,
    {
      cutOuts: {
        sheet: { picture: sheet26, size: [600, 64] },
        glow: [
          { box: [140, 522, 180, 180], crop: [0, 0, 64, 64] },
          { box: [906, 430, 100, 100], crop: [68, 0, 64, 64] },
          { box: [1016, 440, 80, 80], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    33,
    {
      cutOuts: {
        sheet: { picture: sheet33, size: [600, 240] },
        vapor: [{ box: [1030, 500, 80, 240], crop: [0, 0, 80, 240], flow: [0, -120] }],
      },
    },
  ],
  [
    34,
    {
      cutOuts: {
        sheet: { picture: sheet34, size: [600, 64] },
        glow: [{ box: [380, 212, 260, 260], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
