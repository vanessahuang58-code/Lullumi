// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/everyone-cries-when-olga-walks-in/page-02.webp';
import sheet11 from '@/assets/moving/everyone-cries-when-olga-walks-in/page-11.webp';
import sheet12 from '@/assets/moving/everyone-cries-when-olga-walks-in/page-12.webp';
import sheet15 from '@/assets/moving/everyone-cries-when-olga-walks-in/page-15.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 240] },
        vapor: [{ box: [600, 205, 130, 220], crop: [0, 0, 80, 240], flow: [0, -110] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 227] },
        water: [
          { box: [614, 507, 53, 184], crop: [176, 0, 53, 184], flow: [-2, 22] },
          { box: [756, 512, 72, 193], crop: [100, 0, 72, 193], flow: [2, 22] },
          { box: [535, 783, 96, 227], crop: [0, 0, 96, 227], flow: [-3, 26] },
          { box: [734, 822, 37, 124], crop: [233, 0, 37, 124], flow: [0, 22] },
        ],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 240] },
        vapor: [
          { box: [495, 658, 60, 73], crop: [0, 0, 80, 240], flow: [0, -37] },
          { box: [765, 586, 60, 107], crop: [84, 0, 80, 240], flow: [0, -53] },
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
          { box: [295, -18, 90, 90], crop: [0, 0, 64, 64] },
          { box: [408, 22, 90, 90], crop: [68, 0, 64, 64] },
          { box: [526, 38, 90, 90], crop: [136, 0, 64, 64] },
          { box: [611, 43, 90, 90], crop: [204, 0, 64, 64] },
          { box: [698, 39, 90, 90], crop: [68, 0, 64, 64] },
          { box: [782, 26, 90, 90], crop: [272, 0, 64, 64] },
          { box: [875, 4, 90, 90], crop: [340, 0, 64, 64] },
          { box: [975, -25, 90, 90], crop: [408, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
