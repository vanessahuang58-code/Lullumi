// Made by scripts/moving/cut.py; do not edit.
import sheet6 from '@/assets/moving/perfectly-normal-egg/page-06.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [5, { shine: [[295, 520, 110, 430, 0.2]] }],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [
          { box: [376, 460, 120, 120], crop: [0, 0, 64, 64] },
          { box: [825, 732, 240, 240], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
