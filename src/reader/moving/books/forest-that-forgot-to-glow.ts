// Made by scripts/moving/cut.py; do not edit.
import sheet4 from '@/assets/moving/forest-that-forgot-to-glow/page-04.webp';
import sheet6 from '@/assets/moving/forest-that-forgot-to-glow/page-06.webp';
import sheet7 from '@/assets/moving/forest-that-forgot-to-glow/page-07.webp';
import sheet8 from '@/assets/moving/forest-that-forgot-to-glow/page-08.webp';
import sheet9 from '@/assets/moving/forest-that-forgot-to-glow/page-09.webp';
import sheet10 from '@/assets/moving/forest-that-forgot-to-glow/page-10.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 397] },
        water: [{ box: [416, 689, 495, 397], crop: [0, 0, 495, 397], flow: [-26, 18] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [{ box: [645, 707, 260, 260], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [{ box: [420, 605, 440, 440], crop: [0, 0, 64, 64] }],
      },
      shine: [[562, 745, 158, 165, 1]],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 64] },
        glow: [{ box: [560, 137, 140, 140], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 64] },
        glow: [{ box: [332, 382, 340, 340], crop: [0, 0, 64, 64] }],
      },
      shine: [[438, 485, 132, 132, 1]],
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 64] },
        glow: [{ box: [597, 865, 220, 220], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
