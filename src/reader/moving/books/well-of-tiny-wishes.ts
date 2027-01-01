// Made by scripts/moving/cut.py; do not edit.
import sheet13 from '@/assets/moving/well-of-tiny-wishes/page-13.webp';
import sheet15 from '@/assets/moving/well-of-tiny-wishes/page-15.webp';
import sheet16 from '@/assets/moving/well-of-tiny-wishes/page-16.webp';
import sheet22 from '@/assets/moving/well-of-tiny-wishes/page-22.webp';
import sheet23 from '@/assets/moving/well-of-tiny-wishes/page-23.webp';
import sheet24 from '@/assets/moving/well-of-tiny-wishes/page-24.webp';
import sheet25 from '@/assets/moving/well-of-tiny-wishes/page-25.webp';
import sheet26 from '@/assets/moving/well-of-tiny-wishes/page-26.webp';
import sheet27 from '@/assets/moving/well-of-tiny-wishes/page-27.webp';
import sheet28 from '@/assets/moving/well-of-tiny-wishes/page-28.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 80] },
        vapor: [{ box: [478, 380, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [895, 702] },
        water: [{ box: [172, 451, 895, 634], crop: [0, 0, 895, 634], flow: [14, 0] }],
        glow: [{ box: [723, 13, 150, 150], crop: [0, 638, 64, 64] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [{ box: [750, -11, 130, 130], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 370] },
        water: [{ box: [561, 829, 334, 370], crop: [0, 0, 334, 370], flow: [-4, 13] }],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [868, 263] },
        water: [{ box: [327, 932, 868, 263], crop: [0, 0, 868, 263], flow: [13, 0] }],
      },
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [733, 410] },
        water: [{ box: [312, 841, 733, 342], crop: [0, 0, 733, 342], flow: [14, 0] }],
        glow: [{ box: [696, 48, 180, 180], crop: [0, 346, 64, 64] }],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 336] },
        water: [
          { box: [716, 455, 162, 47], crop: [0, 289, 162, 47], flow: [0, 14] },
          { box: [584, 868, 599, 285], crop: [0, 0, 599, 285], flow: [-5, 12] },
        ],
      },
    },
  ],
  [
    26,
    {
      cutOuts: {
        sheet: { picture: sheet26, size: [600, 281] },
        water: [{ box: [795, 667, 400, 281], crop: [0, 0, 400, 281], flow: [14, 0] }],
        glow: [{ box: [678, 48, 240, 240], crop: [404, 0, 64, 64] }],
      },
    },
  ],
  [
    27,
    {
      cutOuts: {
        sheet: { picture: sheet27, size: [632, 340] },
        water: [{ box: [230, 938, 632, 256], crop: [0, 0, 632, 256], flow: [13, 0] }],
        vapor: [{ box: [618, 415, 233, 100], crop: [0, 260, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    28,
    {
      cutOuts: {
        sheet: { picture: sheet28, size: [600, 185] },
        water: [
          { box: [934, 432, 43, 107], crop: [429, 0, 43, 107], flow: [0, 20] },
          { box: [450, 849, 425, 185], crop: [0, 0, 425, 185], flow: [13, 0] },
        ],
      },
    },
  ],
]);
export default pages;
