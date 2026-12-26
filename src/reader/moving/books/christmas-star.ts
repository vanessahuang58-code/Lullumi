// Made by scripts/moving/cut.py; do not edit.
import sheet4 from '@/assets/moving/christmas-star/page-04.webp';
import sheet5 from '@/assets/moving/christmas-star/page-05.webp';
import sheet6 from '@/assets/moving/christmas-star/page-06.webp';
import sheet7 from '@/assets/moving/christmas-star/page-07.webp';
import sheet8 from '@/assets/moving/christmas-star/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [1, { shine: [[125, 105, 950, 925, 1]] }],
  [2, { shine: [[125, 105, 950, 925, 1]] }],
  [3, { shine: [[125, 105, 950, 925, 1]] }],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 64] },
        glow: [
          { box: [230, 670, 110, 110], crop: [0, 0, 64, 64] },
          { box: [877, 670, 110, 110], crop: [0, 0, 64, 64] },
        ],
      },
      shine: [[125, 105, 950, 925, 1]],
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 64] },
        glow: [
          { box: [827, 385, 90, 90], crop: [0, 0, 64, 64] },
          { box: [348, 610, 90, 90], crop: [0, 0, 64, 64] },
        ],
      },
      shine: [[125, 105, 950, 925, 1]],
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 240] },
        glow: [{ box: [595, 585, 140, 140], crop: [84, 0, 64, 64] }],
        vapor: [{ box: [800, 210, 80, 80], crop: [0, 0, 80, 240], flow: [0, -40] }],
      },
      shine: [[125, 105, 950, 925, 1]],
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [
          { box: [663, 210, 190, 190], crop: [0, 0, 64, 64] },
          { box: [496, 610, 160, 160], crop: [68, 0, 64, 64] },
        ],
      },
      shine: [[125, 105, 950, 925, 1]],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 64] },
        glow: [{ box: [492, 203, 190, 190], crop: [0, 0, 64, 64] }],
      },
      shine: [[125, 105, 950, 925, 1]],
    },
  ],
]);
export default pages;
