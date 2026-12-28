// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/little-lamp-diwali/page-02.webp';
import sheet3 from '@/assets/moving/little-lamp-diwali/page-03.webp';
import sheet4 from '@/assets/moving/little-lamp-diwali/page-04.webp';
import sheet6 from '@/assets/moving/little-lamp-diwali/page-06.webp';
import sheet7 from '@/assets/moving/little-lamp-diwali/page-07.webp';
import sheet8 from '@/assets/moving/little-lamp-diwali/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 208] },
        fire: [
          {
            box: [94, 556, 58, 77],
            flame: [66, 127, 58, 77],
            ground: [128, 127, 58, 77],
            light: { box: [40, 518, 165, 165], crop: [190, 127, 64, 64] },
          },
          {
            box: [212, 573, 62, 81],
            flame: [492, 0, 62, 81],
            ground: [0, 127, 62, 81],
            light: { box: [156, 532, 174, 174], crop: [258, 127, 64, 64] },
          },
          {
            box: [347, 593, 72, 95],
            flame: [340, 0, 72, 95],
            ground: [416, 0, 72, 95],
            light: { box: [281, 545, 204, 204], crop: [190, 127, 64, 64] },
          },
          {
            box: [500, 610, 76, 98],
            flame: [180, 0, 76, 98],
            ground: [260, 0, 76, 98],
            light: { box: [433, 562, 210, 210], crop: [326, 127, 64, 64] },
          },
          {
            box: [664, 635, 86, 123],
            flame: [0, 0, 86, 123],
            ground: [90, 0, 86, 123],
            light: { box: [575, 573, 264, 264], crop: [190, 127, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 145] },
        fire: [
          {
            box: [79, 546, 58, 77],
            flame: [0, 0, 58, 77],
            ground: [62, 0, 58, 77],
            light: { box: [26, 508, 165, 165], crop: [496, 0, 64, 64] },
          },
          {
            box: [211, 526, 58, 77],
            flame: [124, 0, 58, 77],
            ground: [186, 0, 58, 77],
            light: { box: [158, 488, 165, 165], crop: [496, 0, 64, 64] },
          },
          {
            box: [956, 526, 58, 77],
            flame: [248, 0, 58, 77],
            ground: [310, 0, 58, 77],
            light: { box: [902, 488, 165, 165], crop: [496, 0, 64, 64] },
          },
          {
            box: [1077, 553, 58, 77],
            flame: [372, 0, 58, 77],
            ground: [434, 0, 58, 77],
            light: { box: [1024, 515, 165, 165], crop: [0, 81, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 164] },
        vapor: [
          { box: [312, 170, 247, 100], crop: [0, 0, 240, 80], flow: [123, 0] },
          { box: [615, 260, 220, 100], crop: [244, 0, 240, 80], flow: [110, 0] },
          { box: [226, 890, 187, 110], crop: [0, 84, 240, 80], flow: [93, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 151] },
        fire: [
          {
            box: [567, 677, 110, 151],
            flame: [0, 0, 110, 151],
            ground: [114, 0, 110, 151],
            light: { box: [460, 601, 324, 324], crop: [228, 0, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 206] },
        fire: [
          {
            box: [64, 717, 52, 54],
            flame: [356, 82, 52, 54],
            ground: [412, 82, 52, 54],
            light: { box: [33, 691, 114, 114], crop: [152, 82, 64, 64] },
          },
          {
            box: [140, 697, 52, 54],
            flame: [468, 82, 52, 54],
            ground: [524, 82, 52, 54],
            light: { box: [109, 671, 114, 114], crop: [220, 82, 64, 64] },
          },
          {
            box: [544, 830, 68, 76],
            flame: [288, 0, 68, 76],
            ground: [360, 0, 68, 76],
            light: { box: [497, 793, 162, 162], crop: [288, 82, 64, 64] },
          },
          {
            box: [676, 893, 62, 73],
            flame: [432, 0, 62, 73],
            ground: [498, 0, 62, 73],
            light: { box: [629, 857, 156, 156], crop: [152, 82, 64, 64] },
          },
          {
            box: [591, 932, 68, 78],
            flame: [0, 0, 68, 78],
            ground: [72, 0, 68, 78],
            light: { box: [541, 893, 168, 168], crop: [152, 82, 64, 64] },
          },
          {
            box: [502, 988, 68, 78],
            flame: [144, 0, 68, 78],
            ground: [216, 0, 68, 78],
            light: { box: [452, 949, 168, 168], crop: [220, 82, 64, 64] },
          },
          {
            box: [515, 863, 34, 45],
            flame: [192, 159, 34, 45],
            ground: [230, 159, 34, 45],
            light: { box: [484, 841, 96, 96], crop: [152, 82, 64, 64] },
          },
          {
            box: [397, 1040, 72, 73],
            flame: [0, 82, 72, 73],
            ground: [76, 82, 72, 73],
            light: { box: [355, 1004, 156, 156], crop: [220, 82, 64, 64] },
          },
          {
            box: [868, 682, 44, 45],
            flame: [268, 159, 44, 45],
            ground: [316, 159, 44, 45],
            light: { box: [842, 660, 96, 96], crop: [220, 82, 64, 64] },
          },
          {
            box: [915, 695, 44, 45],
            flame: [364, 159, 44, 45],
            ground: [412, 159, 44, 45],
            light: { box: [889, 673, 96, 96], crop: [288, 82, 64, 64] },
          },
          {
            box: [1058, 740, 44, 47],
            flame: [0, 159, 44, 47],
            ground: [48, 159, 44, 47],
            light: { box: [1029, 716, 102, 102], crop: [220, 82, 64, 64] },
          },
          {
            box: [1108, 754, 44, 47],
            flame: [96, 159, 44, 47],
            ground: [144, 159, 44, 47],
            light: { box: [1079, 730, 102, 102], crop: [220, 82, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 178] },
        glow: [
          { box: [318, 280, 110, 110], crop: [352, 0, 64, 64] },
          { box: [883, 310, 100, 100], crop: [420, 0, 64, 64] },
        ],
        fire: [
          {
            box: [197, 874, 72, 87],
            flame: [200, 0, 72, 87],
            ground: [276, 0, 72, 87],
            light: { box: [140, 831, 186, 186], crop: [488, 0, 64, 64] },
          },
          {
            box: [535, 872, 96, 110],
            flame: [0, 0, 96, 110],
            ground: [100, 0, 96, 110],
            light: { box: [466, 818, 234, 234], crop: [488, 0, 64, 64] },
          },
          {
            box: [71, 545, 38, 39],
            flame: [236, 114, 38, 39],
            ground: [278, 114, 38, 39],
            light: { box: [48, 525, 84, 84], crop: [352, 0, 64, 64] },
          },
          {
            box: [130, 530, 38, 42],
            flame: [68, 114, 38, 42],
            ground: [110, 114, 38, 42],
            light: { box: [104, 510, 90, 90], crop: [0, 114, 64, 64] },
          },
          {
            box: [303, 502, 38, 42],
            flame: [152, 114, 38, 42],
            ground: [194, 114, 38, 42],
            light: { box: [277, 482, 90, 90], crop: [0, 114, 64, 64] },
          },
          {
            box: [351, 500, 34, 39],
            flame: [320, 114, 34, 39],
            ground: [358, 114, 34, 39],
            light: { box: [326, 480, 84, 84], crop: [488, 0, 64, 64] },
          },
          {
            box: [928, 523, 34, 36],
            flame: [480, 114, 34, 36],
            ground: [518, 114, 34, 36],
            light: { box: [906, 504, 78, 78], crop: [488, 0, 64, 64] },
          },
          {
            box: [1106, 543, 38, 39],
            flame: [396, 114, 38, 39],
            ground: [438, 114, 38, 39],
            light: { box: [1083, 523, 84, 84], crop: [0, 114, 64, 64] },
          },
        ],
      },
    },
  ],
]);
export default pages;
