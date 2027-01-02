// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/bell-under-the-lake-2/page-01.webp';
import sheet2 from '@/assets/moving/bell-under-the-lake-2/page-02.webp';
import sheet3 from '@/assets/moving/bell-under-the-lake-2/page-03.webp';
import sheet4 from '@/assets/moving/bell-under-the-lake-2/page-04.webp';
import sheet5 from '@/assets/moving/bell-under-the-lake-2/page-05.webp';
import sheet6 from '@/assets/moving/bell-under-the-lake-2/page-06.webp';
import sheet7 from '@/assets/moving/bell-under-the-lake-2/page-07.webp';
import sheet8 from '@/assets/moving/bell-under-the-lake-2/page-08.webp';
import sheet9 from '@/assets/moving/bell-under-the-lake-2/page-09.webp';
import sheet10 from '@/assets/moving/bell-under-the-lake-2/page-10.webp';
import sheet11 from '@/assets/moving/bell-under-the-lake-2/page-11.webp';
import sheet12 from '@/assets/moving/bell-under-the-lake-2/page-12.webp';
import sheet13 from '@/assets/moving/bell-under-the-lake-2/page-13.webp';
import sheet14 from '@/assets/moving/bell-under-the-lake-2/page-14.webp';
import sheet15 from '@/assets/moving/bell-under-the-lake-2/page-15.webp';
import sheet16 from '@/assets/moving/bell-under-the-lake-2/page-16.webp';
import sheet17 from '@/assets/moving/bell-under-the-lake-2/page-17.webp';
import sheet18 from '@/assets/moving/bell-under-the-lake-2/page-18.webp';
import sheet19 from '@/assets/moving/bell-under-the-lake-2/page-19.webp';
import sheet20 from '@/assets/moving/bell-under-the-lake-2/page-20.webp';
import sheet21 from '@/assets/moving/bell-under-the-lake-2/page-21.webp';
import sheet22 from '@/assets/moving/bell-under-the-lake-2/page-22.webp';
import sheet23 from '@/assets/moving/bell-under-the-lake-2/page-23.webp';
import sheet24 from '@/assets/moving/bell-under-the-lake-2/page-24.webp';
import sheet25 from '@/assets/moving/bell-under-the-lake-2/page-25.webp';
import sheet26 from '@/assets/moving/bell-under-the-lake-2/page-26.webp';
import sheet27 from '@/assets/moving/bell-under-the-lake-2/page-27.webp';
import sheet28 from '@/assets/moving/bell-under-the-lake-2/page-28.webp';
import sheet29 from '@/assets/moving/bell-under-the-lake-2/page-29.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 323] },
        water: [{ box: [950, 420, 250, 323], crop: [0, 0, 250, 323], flow: [14, 0] }],
        glow: [
          { box: [828, 55, 122, 122], crop: [254, 0, 64, 64] },
          { box: [680, 507, 104, 104], crop: [322, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        glow: [
          { box: [637, 101, 104, 104], crop: [244, 0, 64, 64] },
          { box: [797, 559, 94, 94], crop: [312, 0, 64, 64] },
        ],
        vapor: [{ box: [488, 84, 161, 84], crop: [0, 0, 240, 80], flow: [81, 0] }],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [{ box: [524, 550, 130, 130], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        glow: [{ box: [602, 416, 82, 82], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [59, 242, 236, 93], crop: [0, 0, 240, 80], flow: [118, 0] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [934, 322] },
        water: [{ box: [266, 1, 934, 322], crop: [0, 0, 934, 322], flow: [12, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [701, 347] },
        water: [{ box: [55, 95, 701, 279], crop: [0, 0, 701, 279], flow: [12, 0] }],
        glow: [{ box: [676, 555, 120, 120], crop: [0, 283, 64, 64] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [629, 198] },
        water: [{ box: [374, 0, 629, 130], crop: [0, 0, 629, 130], flow: [12, 0] }],
        glow: [
          { box: [268, 125, 104, 104], crop: [0, 134, 64, 64] },
          { box: [982, 320, 68, 68], crop: [68, 134, 64, 64] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 148] },
        water: [{ box: [146, 793, 194, 148], crop: [0, 0, 194, 148], flow: [14, 0] }],
        glow: [{ box: [754, 521, 94, 94], crop: [198, 0, 64, 64] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 206] },
        water: [{ box: [445, 64, 378, 206], crop: [0, 0, 378, 206], flow: [-12, 0] }],
        glow: [{ box: [416, 563, 104, 104], crop: [382, 0, 64, 64] }],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [800, 783] },
        water: [
          { box: [400, 20, 800, 521], crop: [0, 0, 800, 521], flow: [12, 0] },
          { box: [635, 936, 565, 258], crop: [0, 525, 565, 258], flow: [14, 0] },
        ],
        glow: [{ box: [488, 833, 104, 104], crop: [569, 525, 64, 64] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 64] },
        glow: [{ box: [703, 600, 104, 104], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 64] },
        glow: [{ box: [585, 888, 68, 68], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 64] },
        glow: [{ box: [874, 112, 96, 96], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 64] },
        glow: [{ box: [693, 112, 112, 112], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 64] },
        glow: [{ box: [583, 909, 82, 82], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [{ box: [1016, 853, 82, 82], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 80] },
        glow: [{ box: [807, 735, 96, 96], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [326, 522, 187, 84], crop: [0, 0, 240, 80], flow: [93, 0] }],
      },
    },
  ],
  [
    18,
    {
      cutOuts: {
        sheet: { picture: sheet18, size: [600, 64] },
        glow: [{ box: [684, 484, 112, 112], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 64] },
        glow: [{ box: [808, 264, 68, 68], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 80] },
        glow: [{ box: [279, 997, 112, 112], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [221, 112, 211, 84], crop: [0, 0, 240, 80], flow: [106, 0] }],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 64] },
        glow: [{ box: [756, 961, 90, 90], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 64] },
        glow: [{ box: [887, 828, 96, 96], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [600, 64] },
        glow: [{ box: [638, 744, 96, 96], crop: [0, 0, 64, 64] }],
      },
      shine: [[950, 326, 149, 168, 0.5]],
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [600, 64] },
        glow: [{ box: [659, 896, 90, 90], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 64] },
        glow: [{ box: [684, 540, 112, 112], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    26,
    {
      cutOuts: {
        sheet: { picture: sheet26, size: [719, 404] },
        water: [
          { box: [193, 923, 719, 223], crop: [0, 0, 719, 223], flow: [12, 0] },
          { box: [378, 37, 589, 177], crop: [0, 227, 589, 177], flow: [12, 0] },
        ],
        glow: [{ box: [138, 486, 90, 90], crop: [593, 227, 64, 64] }],
      },
    },
  ],
  [
    27,
    {
      cutOuts: {
        sheet: { picture: sheet27, size: [700, 300] },
        water: [{ box: [500, 962, 700, 232], crop: [0, 0, 700, 232], flow: [14, 0] }],
        glow: [
          { box: [798, 80, 156, 156], crop: [0, 236, 64, 64] },
          { box: [505, 742, 82, 82], crop: [68, 236, 64, 64] },
        ],
      },
    },
  ],
  [
    28,
    {
      cutOuts: {
        sheet: { picture: sheet28, size: [600, 216] },
        water: [{ box: [0, 363, 277, 216], crop: [0, 0, 277, 216], flow: [10, 0] }],
        glow: [{ box: [257, 24, 120, 120], crop: [281, 0, 64, 64] }],
      },
    },
  ],
  [
    29,
    {
      cutOuts: {
        sheet: { picture: sheet29, size: [600, 64] },
        glow: [{ box: [675, 585, 134, 134], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
