// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-01.webp';
import sheet4 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-04.webp';
import sheet5 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-05.webp';
import sheet6 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-06.webp';
import sheet7 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-07.webp';
import sheet8 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-08.webp';
import sheet9 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-09.webp';
import sheet10 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-10.webp';
import sheet11 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-11.webp';
import sheet12 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-12.webp';
import sheet14 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-14.webp';
import sheet15 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-15.webp';
import sheet16 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-16.webp';
import sheet19 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-19.webp';
import sheet20 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-20.webp';
import sheet21 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-21.webp';
import sheet22 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-22.webp';
import sheet23 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-23.webp';
import sheet24 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-24.webp';
import sheet25 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-25.webp';
import sheet26 from '@/assets/moving/twelve-princesses-and-the-thirteenth-swan/page-26.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 64] },
        glow: [
          { box: [110, 645, 50, 50], crop: [0, 0, 64, 64] },
          { box: [148, 248, 44, 44], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [2, { shine: [[573, 282, 60, 24, 0.2]] }],
  [
    3,
    {
      shine: [
        [290, 254, 98, 38, 0.2],
        [505, 630, 50, 62, 0.4],
      ],
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 64] },
        glow: [
          { box: [513, 847, 60, 60], crop: [0, 0, 64, 64] },
          { box: [225, 787, 56, 56], crop: [68, 0, 64, 64] },
          { box: [853, 990, 56, 56], crop: [136, 0, 64, 64] },
          { box: [675, 973, 50, 50], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 148] },
        glow: [
          { box: [568, 724, 56, 56], crop: [488, 0, 64, 64] },
          { box: [894, 168, 56, 56], crop: [488, 0, 64, 64] },
          { box: [982, 399, 52, 52], crop: [0, 84, 64, 64] },
        ],
        vapor: [
          { box: [76, 350, 187, 90], crop: [0, 0, 240, 80], flow: [93, 0] },
          { box: [614, 240, 213, 90], crop: [244, 0, 240, 80], flow: [107, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 240] },
        vapor: [{ box: [660, 455, 100, 100], crop: [0, 0, 80, 240], flow: [0, -50] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [{ box: [36, 585, 220, 220], crop: [0, 0, 64, 64] }],
        fire: [
          {
            box: [122, 671, 48, 47],
            flame: [136, 0, 48, 47],
            ground: [188, 0, 48, 47],
            light: { box: [95, 647, 102, 102], crop: [68, 0, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 64] },
        glow: [
          { box: [272, 888, 50, 50], crop: [0, 0, 64, 64] },
          { box: [930, 910, 50, 50], crop: [68, 0, 64, 64] },
          { box: [1035, 1022, 50, 50], crop: [68, 0, 64, 64] },
          { box: [1043, 552, 50, 50], crop: [136, 0, 64, 64] },
        ],
      },
      shine: [
        [914, 120, 34, 38, 0.6],
        [1031, 194, 30, 35, 0.6],
      ],
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [656, 403] },
        water: [{ box: [544, 862, 656, 319], crop: [0, 0, 656, 319], flow: [14, 4] }],
        glow: [{ box: [705, -50, 220, 220], crop: [244, 323, 64, 64] }],
        vapor: [{ box: [950, 400, 200, 100], crop: [0, 323, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 411] },
        water: [
          { box: [420, 111, 468, 90], crop: [0, 321, 468, 90], flow: [14, 0] },
          { box: [455, 864, 477, 317], crop: [0, 0, 477, 317], flow: [14, 2] },
        ],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 306] },
        water: [{ box: [851, 280, 123, 306], crop: [0, 0, 123, 306], flow: [12, 2] }],
        vapor: [{ box: [750, 250, 200, 90], crop: [127, 0, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 253] },
        water: [
          { box: [560, 723, 137, 169], crop: [0, 0, 137, 169], flow: [12, 0] },
          { box: [650, 1060, 401, 121], crop: [141, 0, 401, 121], flow: [12, 2] },
        ],
        vapor: [
          { box: [835, 590, 220, 90], crop: [0, 173, 240, 80], flow: [110, 0] },
          { box: [695, 90, 220, 80], crop: [244, 173, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [13, { shine: [[402, 290, 102, 32, 0.2]] }],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [652, 266] },
        water: [{ box: [306, 981, 652, 198], crop: [0, 0, 652, 198], flow: [12, 2] }],
        glow: [
          { box: [617, 517, 56, 56], crop: [0, 202, 64, 64] },
          { box: [906, 490, 52, 52], crop: [0, 202, 64, 64] },
          { box: [206, 606, 52, 52], crop: [0, 202, 64, 64] },
        ],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 89] },
        water: [{ box: [640, 440, 381, 89], crop: [0, 0, 381, 89], flow: [12, 0] }],
        glow: [
          { box: [532, 565, 80, 80], crop: [385, 0, 64, 64] },
          { box: [1000, 707, 56, 56], crop: [385, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 252] },
        water: [{ box: [712, 830, 386, 168], crop: [0, 0, 386, 168], flow: [13, 2] }],
        glow: [{ box: [700, -40, 220, 220], crop: [244, 172, 64, 64] }],
        vapor: [{ box: [930, 440, 200, 90], crop: [0, 172, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [17, { shine: [[97, 394, 60, 28, 0.2]] }],
  [18, { shine: [[394, 458, 104, 40, 0.2]] }],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 196] },
        water: [{ box: [570, 800, 476, 128], crop: [0, 0, 476, 128], flow: [13, 2] }],
        glow: [
          { box: [108, 505, 64, 64], crop: [480, 0, 64, 64] },
          { box: [544, 845, 56, 56], crop: [0, 132, 64, 64] },
          { box: [900, 1044, 56, 56], crop: [480, 0, 64, 64] },
          { box: [417, 377, 50, 50], crop: [480, 0, 64, 64] },
        ],
      },
      shine: [[268, 408, 92, 30, 0.2]],
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 248] },
        water: [{ box: [544, 991, 481, 180], crop: [0, 0, 481, 180], flow: [13, 2] }],
        glow: [
          { box: [413, 1014, 60, 60], crop: [485, 0, 64, 64] },
          { box: [1072, 877, 56, 56], crop: [0, 184, 64, 64] },
        ],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 99] },
        water: [{ box: [319, 1014, 454, 99], crop: [0, 0, 454, 99], flow: [12, 0] }],
        glow: [
          { box: [225, 854, 64, 64], crop: [458, 0, 64, 64] },
          { box: [126, 1070, 68, 68], crop: [526, 0, 64, 64] },
          { box: [1026, 858, 56, 56], crop: [458, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 91] },
        water: [{ box: [325, 1020, 453, 91], crop: [0, 0, 453, 91], flow: [12, 0] }],
        glow: [
          { box: [105, 693, 56, 56], crop: [457, 0, 64, 64] },
          { box: [126, 1071, 68, 68], crop: [457, 0, 64, 64] },
          { box: [1057, 640, 56, 56], crop: [457, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [600, 85] },
        water: [{ box: [590, 850, 362, 85], crop: [0, 0, 362, 85], flow: [13, 2] }],
        glow: [
          { box: [360, 460, 160, 160], crop: [366, 0, 64, 64] },
          { box: [417, 377, 50, 50], crop: [434, 0, 64, 64] },
          { box: [900, 1044, 56, 56], crop: [434, 0, 64, 64] },
        ],
      },
      shine: [[254, 404, 90, 30, 0.2]],
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [600, 69] },
        water: [{ box: [485, 1101, 291, 69], crop: [0, 0, 291, 69], flow: [12, 0] }],
        glow: [
          { box: [454, 66, 52, 52], crop: [295, 0, 64, 64] },
          { box: [704, 845, 56, 56], crop: [363, 0, 64, 64] },
          { box: [520, 957, 56, 56], crop: [363, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 107] },
        water: [{ box: [546, 902, 375, 107], crop: [0, 0, 375, 107], flow: [13, 2] }],
        glow: [
          { box: [830, 170, 60, 60], crop: [379, 0, 64, 64] },
          { box: [419, 637, 56, 56], crop: [447, 0, 64, 64] },
          { box: [832, 637, 56, 56], crop: [447, 0, 64, 64] },
          { box: [402, 517, 56, 56], crop: [447, 0, 64, 64] },
          { box: [696, 884, 56, 56], crop: [447, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    26,
    {
      cutOuts: {
        sheet: { picture: sheet26, size: [600, 64] },
        glow: [
          { box: [198, 45, 160, 160], crop: [0, 0, 64, 64] },
          { box: [847, 45, 160, 160], crop: [0, 0, 64, 64] },
          { box: [125, 245, 80, 80], crop: [68, 0, 64, 64] },
          { box: [383, 245, 80, 80], crop: [136, 0, 64, 64] },
          { box: [736, 245, 80, 80], crop: [136, 0, 64, 64] },
          { box: [1010, 245, 80, 80], crop: [68, 0, 64, 64] },
          { box: [595, 203, 100, 100], crop: [204, 0, 64, 64] },
        ],
      },
      shine: [[292, 368, 66, 28, 0.2]],
    },
  ],
]);
export default pages;
