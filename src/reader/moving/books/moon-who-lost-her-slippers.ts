// Made by scripts/moving/cut.py; do not edit.
import sheet5 from '@/assets/moving/moon-who-lost-her-slippers/page-05.webp';
import sheet6 from '@/assets/moving/moon-who-lost-her-slippers/page-06.webp';
import sheet7 from '@/assets/moving/moon-who-lost-her-slippers/page-07.webp';
import sheet8 from '@/assets/moving/moon-who-lost-her-slippers/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [1, { shine: [[857, 600, 46, 60, 1]] }],
  [2, { shine: [[573, 520, 95, 360, 1]] }],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [621, 349] },
        water: [{ box: [76, 652, 621, 349], crop: [0, 0, 621, 349], flow: [31, 3] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 422] },
        water: [{ box: [507, 354, 300, 422], crop: [0, 0, 300, 422], flow: [14, 34] }],
        vapor: [{ box: [850, 560, 200, 110], crop: [304, 0, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 164] },
        vapor: [
          { box: [875, 340, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [100, 570, 160, 90], crop: [244, 0, 240, 80], flow: [80, 0] },
          { box: [824, 830, 253, 90], crop: [0, 84, 240, 80], flow: [127, 0] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 86] },
        water: [{ box: [63, 959, 197, 86], crop: [0, 0, 197, 86], flow: [10, 1] }],
        vapor: [{ box: [184, 400, 333, 90], crop: [201, 0, 240, 80], flow: [167, 0] }],
      },
      shine: [[573, 520, 95, 360, 1]],
    },
  ],
]);
export default pages;
