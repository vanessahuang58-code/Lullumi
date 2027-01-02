// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/godfrey-bushwell-might-need-that/page-01.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 240] },
        glow: [
          { box: [708, 425, 100, 100], crop: [84, 0, 64, 64] },
          { box: [887, 645, 80, 80], crop: [152, 0, 64, 64] },
        ],
        vapor: [{ box: [1000, 366, 110, 107], crop: [0, 0, 80, 240], flow: [0, -53] }],
      },
    },
  ],
]);
export default pages;
