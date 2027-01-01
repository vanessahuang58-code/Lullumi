// Made by scripts/moving/cut.py; do not edit.
import sheet4 from '@/assets/moving/how-to-get-seven-goats-out-of-a-cave/page-04.webp';
import sheet14 from '@/assets/moving/how-to-get-seven-goats-out-of-a-cave/page-14.webp';
import sheet16 from '@/assets/moving/how-to-get-seven-goats-out-of-a-cave/page-16.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 134] },
        water: [{ box: [0, 556, 390, 134], crop: [0, 0, 390, 134], flow: [25, 0] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 321] },
        water: [{ box: [420, 860, 460, 321], crop: [0, 0, 460, 321], flow: [25, 0] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [
          { box: [136, 290, 120, 120], crop: [0, 0, 64, 64] },
          { box: [256, 358, 100, 100], crop: [68, 0, 64, 64] },
          { box: [128, 405, 110, 110], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
