// Made by scripts/moving/cut.py; do not edit.
import sheet6 from '@/assets/moving/rennick-tattersnoot-is-going-to-tell/page-06.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 248] },
        water: [{ box: [595, 497, 595, 248], crop: [0, 0, 595, 248], flow: [18, 0] }],
      },
    },
  ],
]);
export default pages;
