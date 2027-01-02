// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-01.webp';
import sheet2 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-02.webp';
import sheet3 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-03.webp';
import sheet4 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-04.webp';
import sheet5 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-05.webp';
import sheet6 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-06.webp';
import sheet7 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-07.webp';
import sheet10 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-10.webp';
import sheet11 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-11.webp';
import sheet12 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-12.webp';
import sheet13 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-13.webp';
import sheet14 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-14.webp';
import sheet15 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-15.webp';
import sheet16 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-16.webp';
import sheet17 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-17.webp';
import sheet18 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-18.webp';
import sheet19 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-19.webp';
import sheet20 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-20.webp';
import sheet21 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-21.webp';
import sheet22 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-22.webp';
import sheet23 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-23.webp';
import sheet24 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-24.webp';
import sheet25 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-25.webp';
import sheet26 from '@/assets/moving/beauty-the-beast-and-the-borrowed-stars/page-26.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 64] },
        water: [{ box: [608, 756, 105, 40], crop: [204, 0, 105, 40], flow: [12, 0] }],
        glow: [
          { box: [181, 89, 220, 220], crop: [0, 0, 64, 64] },
          { box: [85, 64, 70, 70], crop: [0, 0, 64, 64] },
          { box: [1026, 76, 76, 76], crop: [0, 0, 64, 64] },
          { box: [814, 92, 56, 56], crop: [0, 0, 64, 64] },
          { box: [419, 289, 60, 60], crop: [68, 0, 64, 64] },
          { box: [728, 670, 160, 160], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 64] },
        glow: [
          { box: [570, 480, 160, 160], crop: [0, 0, 64, 64] },
          { box: [1000, 600, 260, 260], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [
          { box: [587, 330, 70, 70], crop: [0, 0, 64, 64] },
          { box: [577, 382, 80, 80], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 240] },
        glow: [{ box: [391, 320, 180, 180], crop: [228, 0, 64, 64] }],
        fire: [
          {
            box: [447, 370, 68, 65],
            flame: [84, 0, 68, 65],
            ground: [156, 0, 68, 65],
            light: { box: [412, 338, 138, 138], crop: [296, 0, 64, 64] },
          },
          {
            box: [169, 476, 38, 39],
            flame: [432, 0, 38, 39],
            ground: [474, 0, 38, 39],
            light: { box: [146, 456, 84, 84], crop: [364, 0, 64, 64] },
          },
          {
            box: [206, 483, 38, 39],
            flame: [516, 0, 38, 39],
            ground: [558, 0, 38, 39],
            light: { box: [183, 463, 84, 84], crop: [364, 0, 64, 64] },
          },
        ],
        vapor: [{ box: [425, 658, 75, 73], crop: [0, 0, 80, 240], flow: [0, -37] }],
      },
      shine: [[502, 682, 52, 32, 0.9]],
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 240] },
        glow: [
          { box: [176, 430, 140, 140], crop: [84, 0, 64, 64] },
          { box: [113, 440, 100, 100], crop: [152, 0, 64, 64] },
          { box: [223, 115, 90, 90], crop: [220, 0, 64, 64] },
        ],
        fire: [
          {
            box: [217, 473, 58, 54],
            flame: [356, 0, 58, 54],
            ground: [418, 0, 58, 54],
            light: { box: [189, 447, 114, 114], crop: [288, 0, 64, 64] },
          },
        ],
        vapor: [{ box: [45, 695, 60, 60], crop: [0, 0, 80, 240], flow: [0, -30] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 240] },
        glow: [{ box: [346, 400, 140, 140], crop: [168, 0, 64, 64] }],
        fire: [
          {
            box: [387, 437, 58, 56],
            flame: [304, 0, 58, 56],
            ground: [366, 0, 58, 56],
            light: { box: [356, 409, 120, 120], crop: [236, 0, 64, 64] },
          },
        ],
        vapor: [
          { box: [370, 564, 60, 53], crop: [0, 0, 80, 240], flow: [0, -27] },
          { box: [690, 645, 60, 60], crop: [84, 0, 80, 240], flow: [0, -30] },
        ],
      },
      shine: [[529, 704, 32, 34, 0.5]],
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [
          { box: [197, 328, 90, 90], crop: [0, 0, 64, 64] },
          { box: [426, 350, 90, 90], crop: [0, 0, 64, 64] },
          { box: [895, 325, 90, 90], crop: [0, 0, 64, 64] },
          { box: [374, 95, 80, 80], crop: [0, 0, 64, 64] },
          { box: [734, 92, 80, 80], crop: [68, 0, 64, 64] },
          { box: [1080, 305, 120, 120], crop: [0, 0, 64, 64] },
          { box: [982, 590, 220, 220], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 64] },
        glow: [
          { box: [93, 843, 90, 90], crop: [0, 0, 64, 64] },
          { box: [185, 815, 90, 90], crop: [0, 0, 64, 64] },
          { box: [293, 777, 90, 90], crop: [0, 0, 64, 64] },
          { box: [-10, 855, 90, 90], crop: [68, 0, 64, 64] },
          { box: [10, 1128, 80, 80], crop: [0, 0, 64, 64] },
          { box: [103, 1085, 90, 90], crop: [0, 0, 64, 64] },
          { box: [196, 1050, 90, 90], crop: [0, 0, 64, 64] },
          { box: [278, 1013, 90, 90], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 64] },
        glow: [
          { box: [136, 557, 60, 60], crop: [0, 0, 64, 64] },
          { box: [605, 665, 60, 60], crop: [68, 0, 64, 64] },
          { box: [602, 446, 60, 60], crop: [0, 0, 64, 64] },
          { box: [1095, 390, 60, 60], crop: [136, 0, 64, 64] },
          { box: [1093, 838, 64, 64], crop: [204, 0, 64, 64] },
          { box: [1143, 856, 64, 64], crop: [0, 0, 64, 64] },
          { box: [1103, 690, 60, 60], crop: [0, 0, 64, 64] },
          { box: [-3, 245, 56, 56], crop: [0, 0, 64, 64] },
          { box: [42, 257, 56, 56], crop: [0, 0, 64, 64] },
          { box: [38, 408, 60, 60], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 64] },
        glow: [{ box: [480, 215, 240, 240], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 64] },
        glow: [{ box: [400, 872, 240, 240], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 64] },
        glow: [{ box: [530, 655, 220, 220], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 240] },
        glow: [
          { box: [570, 437, 90, 90], crop: [84, 0, 64, 64] },
          { box: [111, 440, 120, 120], crop: [152, 0, 64, 64] },
        ],
        fire: [
          {
            box: [147, 476, 48, 47],
            flame: [288, 0, 48, 47],
            ground: [340, 0, 48, 47],
            light: { box: [120, 452, 102, 102], crop: [220, 0, 64, 64] },
          },
        ],
        vapor: [{ box: [355, 492, 80, 87], crop: [0, 0, 80, 240], flow: [0, -43] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [{ box: [517, 572, 110, 110], crop: [0, 0, 64, 64] }],
        fire: [
          {
            box: [152, 442, 36, 39],
            flame: [376, 0, 36, 39],
            ground: [416, 0, 36, 39],
            light: { box: [128, 422, 84, 84], crop: [68, 0, 64, 64] },
          },
          {
            box: [1020, 443, 34, 39],
            flame: [456, 0, 34, 39],
            ground: [494, 0, 34, 39],
            light: { box: [995, 423, 84, 84], crop: [136, 0, 64, 64] },
          },
          {
            box: [951, 628, 48, 47],
            flame: [272, 0, 48, 47],
            ground: [324, 0, 48, 47],
            light: { box: [924, 604, 102, 102], crop: [204, 0, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 64] },
        glow: [
          { box: [568, 552, 160, 160], crop: [0, 0, 64, 64] },
          { box: [100, 202, 120, 120], crop: [68, 0, 64, 64] },
          { box: [413, 10, 90, 90], crop: [136, 0, 64, 64] },
          { box: [1054, 345, 100, 100], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    18,
    {
      cutOuts: {
        sheet: { picture: sheet18, size: [600, 64] },
        glow: [
          { box: [939, 83, 100, 100], crop: [0, 0, 64, 64] },
          { box: [977, 230, 100, 100], crop: [68, 0, 64, 64] },
          { box: [830, 395, 70, 70], crop: [136, 0, 64, 64] },
          { box: [995, 435, 70, 70], crop: [0, 0, 64, 64] },
          { box: [1052, 137, 56, 56], crop: [204, 0, 64, 64] },
          { box: [750, 470, 70, 70], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 64] },
        glow: [
          { box: [89, 69, 76, 76], crop: [0, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [0, 0, 64, 64] },
          { box: [406, 261, 70, 70], crop: [0, 0, 64, 64] },
          { box: [820, 74, 50, 50], crop: [68, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [136, 0, 64, 64] },
          { box: [1072, 253, 56, 56], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 64] },
        glow: [
          { box: [89, 69, 76, 76], crop: [0, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [68, 0, 64, 64] },
          { box: [708, 274, 64, 64], crop: [0, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [68, 0, 64, 64] },
          { box: [953, 371, 64, 64], crop: [0, 0, 64, 64] },
          { box: [820, 74, 50, 50], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 148] },
        glow: [
          { box: [825, 130, 140, 140], crop: [488, 0, 64, 64] },
          { box: [89, 69, 76, 76], crop: [0, 84, 64, 64] },
          { box: [262, 158, 60, 60], crop: [68, 84, 64, 64] },
          { box: [406, 261, 70, 70], crop: [68, 84, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [0, 84, 64, 64] },
        ],
        vapor: [
          { box: [38, 370, 153, 80], crop: [0, 0, 240, 80], flow: [77, 0] },
          { box: [1034, 340, 133, 80], crop: [244, 0, 240, 80], flow: [67, 0] },
        ],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 64] },
        glow: [{ box: [443, 595, 160, 160], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [600, 64] },
        glow: [
          { box: [825, 130, 140, 140], crop: [0, 0, 64, 64] },
          { box: [89, 69, 76, 76], crop: [68, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [136, 0, 64, 64] },
          { box: [406, 261, 70, 70], crop: [136, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [204, 0, 64, 64] },
          { box: [695, 900, 180, 180], crop: [272, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [600, 64] },
        glow: [
          { box: [825, 130, 140, 140], crop: [0, 0, 64, 64] },
          { box: [89, 69, 76, 76], crop: [68, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [136, 0, 64, 64] },
          { box: [406, 261, 70, 70], crop: [68, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [136, 0, 64, 64] },
          { box: [637, 380, 140, 140], crop: [68, 0, 64, 64] },
          { box: [515, 735, 180, 180], crop: [204, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 64] },
        glow: [
          { box: [825, 130, 140, 140], crop: [0, 0, 64, 64] },
          { box: [89, 69, 76, 76], crop: [68, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [136, 0, 64, 64] },
          { box: [406, 261, 70, 70], crop: [204, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [136, 0, 64, 64] },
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
          { box: [825, 130, 140, 140], crop: [0, 0, 64, 64] },
          { box: [89, 69, 76, 76], crop: [68, 0, 64, 64] },
          { box: [262, 158, 60, 60], crop: [136, 0, 64, 64] },
          { box: [406, 261, 70, 70], crop: [136, 0, 64, 64] },
          { box: [1044, 108, 76, 76], crop: [68, 0, 64, 64] },
          { box: [1025, 540, 90, 90], crop: [204, 0, 64, 64] },
          { box: [804, 508, 70, 70], crop: [0, 0, 64, 64] },
          { box: [868, 487, 70, 70], crop: [0, 0, 64, 64] },
          { box: [939, 490, 70, 70], crop: [0, 0, 64, 64] },
          { box: [705, 575, 80, 80], crop: [68, 0, 64, 64] },
          { box: [1091, 515, 70, 70], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
