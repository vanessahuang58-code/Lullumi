// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/halloween-costume-came-alive/page-01.webp';
import sheet3 from '@/assets/moving/halloween-costume-came-alive/page-03.webp';
import sheet4 from '@/assets/moving/halloween-costume-came-alive/page-04.webp';
import sheet5 from '@/assets/moving/halloween-costume-came-alive/page-05.webp';
import sheet6 from '@/assets/moving/halloween-costume-came-alive/page-06.webp';
import sheet7 from '@/assets/moving/halloween-costume-came-alive/page-07.webp';
import sheet8 from '@/assets/moving/halloween-costume-came-alive/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 164] },
        vapor: [
          { box: [94, 50, 133, 80], crop: [0, 0, 240, 80], flow: [67, 0] },
          { box: [724, 120, 173, 90], crop: [244, 0, 240, 80], flow: [87, 0] },
          { box: [522, 230, 127, 70], crop: [0, 84, 240, 80], flow: [63, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 240] },
        vapor: [{ box: [900, 82, 80, 87], crop: [0, 0, 80, 240], flow: [0, -43] }],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [{ box: [124, 50, 133, 80], crop: [0, 0, 240, 80], flow: [67, 0] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 80] },
        water: [
          { box: [656, 641, 19, 50], crop: [244, 0, 19, 50], flow: [0, 20] },
          { box: [752, 641, 14, 50], crop: [267, 0, 14, 50], flow: [0, 20] },
          { box: [677, 571, 69, 30], crop: [285, 0, 69, 30], flow: [0, 8] },
        ],
        vapor: [{ box: [136, 40, 147, 80], crop: [0, 0, 240, 80], flow: [73, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 240] },
        vapor: [
          { box: [124, 40, 133, 80], crop: [84, 0, 240, 80], flow: [67, 0] },
          { box: [990, 252, 90, 87], crop: [0, 0, 80, 240], flow: [0, -43] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 240] },
        vapor: [
          { box: [130, 30, 90, 80], crop: [0, 0, 80, 240], flow: [0, -40] },
          { box: [890, 28, 90, 73], crop: [84, 0, 80, 240], flow: [0, -37] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 308] },
        glow: [{ box: [257, -15, 280, 280], crop: [0, 244, 64, 64] }],
        vapor: [
          { box: [124, 40, 133, 80], crop: [84, 0, 240, 80], flow: [67, 0] },
          { box: [930, 104, 100, 93], crop: [0, 0, 80, 240], flow: [0, -47] },
          { box: [724, 140, 173, 90], crop: [328, 0, 240, 80], flow: [87, 0] },
        ],
      },
    },
  ],
]);
export default pages;
