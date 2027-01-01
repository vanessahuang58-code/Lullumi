// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/whale-with-the-hiccups/page-01.webp';
import sheet2 from '@/assets/moving/whale-with-the-hiccups/page-02.webp';
import sheet3 from '@/assets/moving/whale-with-the-hiccups/page-03.webp';
import sheet4 from '@/assets/moving/whale-with-the-hiccups/page-04.webp';
import sheet5 from '@/assets/moving/whale-with-the-hiccups/page-05.webp';
import sheet6 from '@/assets/moving/whale-with-the-hiccups/page-06.webp';
import sheet7 from '@/assets/moving/whale-with-the-hiccups/page-07.webp';
import sheet8 from '@/assets/moving/whale-with-the-hiccups/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 164] },
        glow: [{ box: [852, 785, 170, 170], crop: [488, 84, 64, 64] }],
        vapor: [
          { box: [90, 480, 280, 110], crop: [0, 0, 240, 80], flow: [140, 0] },
          { box: [140, 690, 320, 120], crop: [244, 0, 240, 80], flow: [160, 0] },
          { box: [644, 60, 333, 110], crop: [0, 84, 240, 80], flow: [167, 0] },
          { box: [84, 1080, 333, 110], crop: [244, 84, 240, 80], flow: [167, 0] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [854, 327] },
        water: [{ box: [0, 956, 854, 159], crop: [0, 0, 854, 159], flow: [41, 5] }],
        glow: [
          { box: [435, 256, 100, 100], crop: [244, 247, 64, 64] },
          { box: [923, 222, 100, 100], crop: [244, 247, 64, 64] },
        ],
        vapor: [
          { box: [100, 480, 280, 110], crop: [0, 163, 240, 80], flow: [140, 0] },
          { box: [555, 680, 220, 110], crop: [244, 163, 240, 80], flow: [110, 0] },
          { box: [644, 50, 333, 110], crop: [488, 163, 240, 80], flow: [167, 0] },
          { box: [86, 1090, 267, 100], crop: [0, 247, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [1200, 1116] },
        water: [
          { box: [0, 950, 1200, 250], crop: [0, 782, 1200, 250], flow: [44, 7] },
          { box: [299, 273, 901, 778], crop: [0, 0, 901, 778], flow: [-60, 60] },
        ],
        vapor: [
          { box: [144, 50, 333, 110], crop: [0, 1036, 240, 80], flow: [167, 0] },
          { box: [85, 640, 220, 120], crop: [244, 1036, 240, 80], flow: [110, 0] },
          { box: [864, 700, 253, 120], crop: [488, 1036, 240, 80], flow: [127, 0] },
          { box: [90, 1080, 280, 110], crop: [732, 1036, 240, 80], flow: [140, 0] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [812, 358] },
        water: [{ box: [248, 1010, 812, 190], crop: [0, 0, 812, 190], flow: [41, 5] }],
        glow: [{ box: [282, 863, 110, 110], crop: [244, 278, 64, 64] }],
        vapor: [
          { box: [584, 60, 333, 110], crop: [0, 194, 240, 80], flow: [167, 0] },
          { box: [90, 640, 280, 120], crop: [244, 194, 240, 80], flow: [140, 0] },
          { box: [822, 1080, 287, 110], crop: [488, 194, 240, 80], flow: [143, 0] },
          { box: [75, 1070, 220, 110], crop: [0, 278, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [945, 436] },
        water: [{ box: [115, 932, 945, 268], crop: [0, 0, 945, 268], flow: [41, 5] }],
        vapor: [
          { box: [104, 200, 173, 140], crop: [0, 272, 240, 80], flow: [87, 0] },
          { box: [654, 870, 373, 130], crop: [244, 272, 240, 80], flow: [187, 0] },
          { box: [84, 1090, 253, 100], crop: [488, 272, 240, 80], flow: [127, 0] },
          { box: [830, 60, 280, 110], crop: [0, 356, 240, 80], flow: [140, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [736, 406] },
        water: [{ box: [272, 941, 736, 238], crop: [0, 0, 736, 238], flow: [37, 5] }],
        vapor: [
          { box: [104, 60, 333, 110], crop: [0, 242, 240, 80], flow: [167, 0] },
          { box: [740, 80, 320, 110], crop: [244, 242, 240, 80], flow: [160, 0] },
          { box: [75, 440, 220, 100], crop: [488, 242, 240, 80], flow: [110, 0] },
          { box: [85, 1080, 220, 100], crop: [0, 326, 240, 80], flow: [110, 0] },
          { box: [846, 1090, 267, 100], crop: [244, 326, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [1073, 318] },
        water: [{ box: [0, 946, 1073, 234], crop: [0, 0, 1073, 234], flow: [41, 5] }],
        glow: [
          { box: [435, 256, 100, 100], crop: [976, 238, 64, 64] },
          { box: [923, 222, 100, 100], crop: [976, 238, 64, 64] },
        ],
        vapor: [
          { box: [144, 60, 333, 110], crop: [0, 238, 240, 80], flow: [167, 0] },
          { box: [90, 640, 280, 120], crop: [244, 238, 240, 80], flow: [140, 0] },
          { box: [880, 640, 240, 110], crop: [488, 238, 240, 80], flow: [120, 0] },
          { box: [100, 1080, 320, 110], crop: [732, 238, 240, 80], flow: [160, 0] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 291] },
        water: [{ box: [0, 946, 566, 123], crop: [0, 0, 566, 123], flow: [37, 5] }],
        glow: [{ box: [852, 780, 170, 170], crop: [244, 211, 64, 64] }],
        vapor: [
          { box: [644, 60, 333, 110], crop: [0, 127, 240, 80], flow: [167, 0] },
          { box: [100, 640, 320, 120], crop: [244, 127, 240, 80], flow: [160, 0] },
          { box: [216, 800, 267, 90], crop: [0, 211, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
]);
export default pages;
