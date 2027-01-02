// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-02.webp';
import sheet5 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-05.webp';
import sheet6 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-06.webp';
import sheet8 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-08.webp';
import sheet9 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-09.webp';
import sheet13 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-13.webp';
import sheet16 from '@/assets/moving/whatever-you-do-dont-say-itchy/page-16.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [1, { shine: [[350, 225, 510, 510, 1]] }],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        vapor: [{ box: [838, 50, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [3, { shine: [[552, 376, 34, 34, 1]] }],
  [4, { shine: [[415, 685, 64, 64, 1]] }],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 80] },
        vapor: [{ box: [905, 60, 220, 100], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [974, 170, 175, 90], crop: [0, 0, 240, 80], flow: [87, 0] }],
      },
    },
  ],
  [
    7,
    {
      shine: [
        [322, 640, 48, 52, 1],
        [802, 752, 40, 40, 1],
      ],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        vapor: [{ box: [896, 60, 227, 100], crop: [0, 0, 240, 80], flow: [113, 0] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 80] },
        vapor: [{ box: [748, 120, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    10,
    {
      shine: [
        [375, 890, 420, 200, 0.15],
        [85, 990, 230, 100, 0.15],
        [875, 975, 240, 120, 0.15],
      ],
    },
  ],
  [11, { shine: [[370, 555, 34, 40, 1]] }],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 80] },
        vapor: [{ box: [915, 40, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [14, { shine: [[234, 602, 36, 40, 1]] }],
  [15, { shine: [[824, 692, 36, 42, 1]] }],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 80] },
        vapor: [{ box: [85, 60, 220, 100], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [17, { shine: [[574, 680, 38, 38, 1]] }],
]);
export default pages;
