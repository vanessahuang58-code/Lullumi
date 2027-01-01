// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/new-bunny-at-the-burrow/page-01.webp';
import sheet6 from '@/assets/moving/new-bunny-at-the-burrow/page-06.webp';
import sheet7 from '@/assets/moving/new-bunny-at-the-burrow/page-07.webp';
import sheet10 from '@/assets/moving/new-bunny-at-the-burrow/page-10.webp';
import sheet11 from '@/assets/moving/new-bunny-at-the-burrow/page-11.webp';
import sheet14 from '@/assets/moving/new-bunny-at-the-burrow/page-14.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 80] },
        vapor: [{ box: [898, 110, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [798, 130, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 80] },
        vapor: [{ box: [748, 110, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [706, 502] },
        water: [{ box: [485, 649, 706, 502], crop: [0, 0, 706, 502], flow: [-16, 20] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 210] },
        water: [
          { box: [566, 607, 75, 84], crop: [251, 117, 75, 84], flow: [0, 24] },
          { box: [548, 847, 247, 93], crop: [0, 117, 247, 93], flow: [0, 24] },
          { box: [649, 1048, 542, 113], crop: [0, 0, 542, 113], flow: [18, 10] },
        ],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 219] },
        water: [
          { box: [855, 908, 234, 87], crop: [0, 132, 234, 87], flow: [-6, 22] },
          { box: [723, 1048, 468, 128], crop: [0, 0, 468, 128], flow: [-16, 10] },
        ],
      },
    },
  ],
]);
export default pages;
