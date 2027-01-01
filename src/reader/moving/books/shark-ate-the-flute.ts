// Made by scripts/moving/cut.py; do not edit.
import sheet6 from '@/assets/moving/shark-ate-the-flute/page-06.webp';
import sheet7 from '@/assets/moving/shark-ate-the-flute/page-07.webp';
import sheet8 from '@/assets/moving/shark-ate-the-flute/page-08.webp';
import sheet9 from '@/assets/moving/shark-ate-the-flute/page-09.webp';
import sheet17 from '@/assets/moving/shark-ate-the-flute/page-17.webp';
import sheet20 from '@/assets/moving/shark-ate-the-flute/page-20.webp';
import sheet22 from '@/assets/moving/shark-ate-the-flute/page-22.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      shine: [
        [914, 304, 32, 32, 1],
        [834, 362, 32, 32, 1],
        [754, 419, 32, 32, 1],
      ],
    },
  ],
  [5, { shine: [[615, 330, 250, 250, 1]] }],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [644, 235, 173, 90], crop: [0, 0, 240, 80], flow: [87, 0] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [1200, 504] },
        water: [
          { box: [0, 986, 1200, 214], crop: [0, 0, 1200, 214], flow: [14, 0] },
          { box: [0, 854, 1200, 202], crop: [0, 218, 1200, 202], flow: [-14, 0] },
        ],
        vapor: [
          { box: [694, 70, 213, 90], crop: [0, 424, 240, 80], flow: [107, 0] },
          { box: [42, 330, 167, 80], crop: [244, 424, 240, 80], flow: [83, 0] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [1200, 241] },
        water: [{ box: [0, 1043, 1200, 157], crop: [0, 0, 1200, 157], flow: [14, 0] }],
        vapor: [
          { box: [200, 190, 200, 90], crop: [0, 161, 240, 80], flow: [100, 0] },
          { box: [975, 250, 180, 90], crop: [244, 161, 240, 80], flow: [90, 0] },
        ],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 181] },
        water: [
          { box: [640, 290, 191, 111], crop: [100, 0, 191, 111], flow: [14, 0] },
          { box: [850, 440, 96, 181], crop: [0, 0, 96, 181], flow: [0, 14] },
          { box: [775, 670, 116, 106], crop: [295, 0, 116, 106], flow: [-14, 3] },
        ],
      },
      shine: [[265, 480, 270, 250, 1]],
    },
  ],
  [10, { shine: [[630, 675, 64, 130, 0.2]] }],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 80] },
        vapor: [{ box: [740, 540, 160, 90], crop: [0, 0, 240, 80], flow: [80, 0] }],
      },
      shine: [
        [974, 364, 32, 32, 1],
        [914, 416, 32, 32, 1],
        [854, 469, 32, 32, 1],
        [774, 762, 32, 32, 1],
        [844, 829, 32, 32, 1],
        [414, 739, 32, 32, 1],
        [464, 676, 32, 32, 1],
      ],
    },
  ],
  [18, { shine: [[395, 603, 205, 26, 0.3]] }],
  [
    19,
    {
      shine: [
        [497, 604, 195, 26, 0.3],
        [870, 620, 205, 165, 1],
      ],
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 80] },
        vapor: [{ box: [854, 590, 213, 100], crop: [0, 0, 240, 80], flow: [107, 0] }],
      },
    },
  ],
  [21, { shine: [[872, 610, 205, 175, 1]] }],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 80] },
        vapor: [{ box: [754, 250, 173, 90], crop: [0, 0, 240, 80], flow: [87, 0] }],
      },
      shine: [[887, 615, 205, 175, 1]],
    },
  ],
]);
export default pages;
