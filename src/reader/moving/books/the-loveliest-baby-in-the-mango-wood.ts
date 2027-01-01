// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-01.webp';
import sheet4 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-04.webp';
import sheet8 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-08.webp';
import sheet11 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-11.webp';
import sheet14 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-14.webp';
import sheet15 from '@/assets/moving/the-loveliest-baby-in-the-mango-wood/page-15.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [759, 385] },
        water: [{ box: [441, 853, 759, 317], crop: [0, 0, 759, 317], flow: [28, 0] }],
        glow: [{ box: [400, 110, 400, 400], crop: [0, 321, 64, 64] }],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 231] },
        water: [{ box: [763, 300, 172, 231], crop: [0, 0, 172, 231], flow: [-4, 36] }],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 198] },
        water: [{ box: [326, 871, 559, 130], crop: [0, 0, 559, 130], flow: [25, 0] }],
        glow: [{ box: [490, 55, 220, 220], crop: [0, 134, 64, 64] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 178] },
        water: [{ box: [535, 911, 372, 178], crop: [0, 0, 372, 178], flow: [22, 0] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 157] },
        water: [{ box: [595, 923, 401, 157], crop: [0, 0, 401, 157], flow: [26, 6] }],
        glow: [{ box: [735, 75, 180, 180], crop: [405, 0, 64, 64] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 190] },
        water: [{ box: [428, 991, 411, 190], crop: [0, 0, 411, 190], flow: [26, 0] }],
        glow: [{ box: [595, 120, 220, 220], crop: [415, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
