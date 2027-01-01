// Made by scripts/moving/cut.py; do not edit.
import sheet3 from '@/assets/moving/prince-pemrose-is-perfectly-safe/page-03.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 84] },
        glow: [
          { box: [1018, 530, 220, 220], crop: [76, 0, 64, 64] },
          { box: [-26, 710, 100, 100], crop: [144, 0, 64, 64] },
        ],
        fire: [
          {
            box: [1111, 615, 34, 84],
            flame: [0, 0, 34, 84],
            ground: [38, 0, 34, 84],
            light: { box: [1038, 573, 180, 180], crop: [212, 0, 64, 64] },
          },
        ],
      },
    },
  ],
]);
export default pages;
