// Made by scripts/moving/cut.py; do not edit.
import sheet3 from '@/assets/moving/prince-pemrose-is-perfectly-safe/page-03.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [
          { box: [1018, 530, 220, 220], crop: [0, 0, 64, 64] },
          { box: [-26, 710, 100, 100], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
