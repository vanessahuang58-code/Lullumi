// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/new-bunny-at-the-burrow/page-01.webp';
import sheet2 from '@/assets/moving/new-bunny-at-the-burrow/page-02.webp';
import sheet3 from '@/assets/moving/new-bunny-at-the-burrow/page-03.webp';
import sheet4 from '@/assets/moving/new-bunny-at-the-burrow/page-04.webp';
import sheet5 from '@/assets/moving/new-bunny-at-the-burrow/page-05.webp';
import sheet6 from '@/assets/moving/new-bunny-at-the-burrow/page-06.webp';
import sheet7 from '@/assets/moving/new-bunny-at-the-burrow/page-07.webp';
import sheet8 from '@/assets/moving/new-bunny-at-the-burrow/page-08.webp';
import sheet9 from '@/assets/moving/new-bunny-at-the-burrow/page-09.webp';
import sheet10 from '@/assets/moving/new-bunny-at-the-burrow/page-10.webp';
import sheet11 from '@/assets/moving/new-bunny-at-the-burrow/page-11.webp';
import sheet12 from '@/assets/moving/new-bunny-at-the-burrow/page-12.webp';
import sheet13 from '@/assets/moving/new-bunny-at-the-burrow/page-13.webp';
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
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        vapor: [{ box: [118, 110, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 80] },
        vapor: [{ box: [798, 110, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [{ box: [208, 150, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 80] },
        vapor: [{ box: [932, 165, 207, 95], crop: [0, 0, 240, 80], flow: [103, 0] }],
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
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        vapor: [{ box: [698, 120, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 80] },
        vapor: [{ box: [188, 100, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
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
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 80] },
        water: [
          { box: [739, 493, 173, 43], crop: [244, 0, 173, 43], flow: [14, 3] },
          { box: [684, 490, 33, 21], crop: [421, 0, 33, 21], flow: [14, 3] },
        ],
        vapor: [{ box: [758, 110, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 80] },
        vapor: [{ box: [855, 170, 220, 100], crop: [0, 0, 240, 80], flow: [110, 0] }],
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
