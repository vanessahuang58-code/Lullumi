// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/bell-under-the-lake-1/page-01.webp';
import sheet2 from '@/assets/moving/bell-under-the-lake-1/page-02.webp';
import sheet3 from '@/assets/moving/bell-under-the-lake-1/page-03.webp';
import sheet4 from '@/assets/moving/bell-under-the-lake-1/page-04.webp';
import sheet5 from '@/assets/moving/bell-under-the-lake-1/page-05.webp';
import sheet6 from '@/assets/moving/bell-under-the-lake-1/page-06.webp';
import sheet7 from '@/assets/moving/bell-under-the-lake-1/page-07.webp';
import sheet8 from '@/assets/moving/bell-under-the-lake-1/page-08.webp';
import sheet9 from '@/assets/moving/bell-under-the-lake-1/page-09.webp';
import sheet10 from '@/assets/moving/bell-under-the-lake-1/page-10.webp';
import sheet11 from '@/assets/moving/bell-under-the-lake-1/page-11.webp';
import sheet12 from '@/assets/moving/bell-under-the-lake-1/page-12.webp';
import sheet13 from '@/assets/moving/bell-under-the-lake-1/page-13.webp';
import sheet14 from '@/assets/moving/bell-under-the-lake-1/page-14.webp';
import sheet15 from '@/assets/moving/bell-under-the-lake-1/page-15.webp';
import sheet16 from '@/assets/moving/bell-under-the-lake-1/page-16.webp';
import sheet17 from '@/assets/moving/bell-under-the-lake-1/page-17.webp';
import sheet18 from '@/assets/moving/bell-under-the-lake-1/page-18.webp';
import sheet19 from '@/assets/moving/bell-under-the-lake-1/page-19.webp';
import sheet20 from '@/assets/moving/bell-under-the-lake-1/page-20.webp';
import sheet21 from '@/assets/moving/bell-under-the-lake-1/page-21.webp';
import sheet22 from '@/assets/moving/bell-under-the-lake-1/page-22.webp';
import sheet23 from '@/assets/moving/bell-under-the-lake-1/page-23.webp';
import sheet24 from '@/assets/moving/bell-under-the-lake-1/page-24.webp';
import sheet25 from '@/assets/moving/bell-under-the-lake-1/page-25.webp';
import sheet26 from '@/assets/moving/bell-under-the-lake-1/page-26.webp';
import sheet27 from '@/assets/moving/bell-under-the-lake-1/page-27.webp';
import sheet28 from '@/assets/moving/bell-under-the-lake-1/page-28.webp';
import sheet29 from '@/assets/moving/bell-under-the-lake-1/page-29.webp';
import sheet30 from '@/assets/moving/bell-under-the-lake-1/page-30.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 763] },
        water: [{ box: [932, 431, 268, 763], crop: [0, 0, 268, 763], flow: [14, 0] }],
        glow: [
          { box: [708, 559, 168, 168], crop: [440, 0, 64, 64] },
          { box: [736, 792, 112, 112], crop: [508, 0, 64, 64] },
        ],
        vapor: [
          { box: [341, 25, 84, 99], crop: [272, 0, 80, 240], flow: [0, -50] },
          { box: [1109, 106, 75, 87], crop: [356, 0, 80, 240], flow: [0, -43] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 64] },
        glow: [{ box: [201, 386, 168, 168], crop: [0, 0, 64, 64] }],
      },
      shine: [[937, 693, 84, 71, 0.8]],
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [{ box: [833, 158, 94, 94], crop: [0, 0, 64, 64] }],
        fire: [
          {
            box: [584, 421, 40, 63],
            flame: [136, 0, 40, 63],
            ground: [180, 0, 40, 63],
            light: { box: [536, 389, 135, 135], crop: [68, 0, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [983, 219] },
        water: [{ box: [211, 1043, 983, 151], crop: [0, 0, 983, 151], flow: [14, 0] }],
        glow: [
          { box: [779, -11, 90, 90], crop: [0, 155, 64, 64] },
          { box: [764, 773, 150, 150], crop: [68, 155, 64, 64] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [1200, 251] },
        water: [{ box: [0, 1011, 1200, 183], crop: [0, 0, 1200, 183], flow: [14, 0] }],
        glow: [{ box: [307, 689, 410, 410], crop: [0, 187, 64, 64] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [
          { box: [646, 162, 68, 68], crop: [0, 0, 64, 64] },
          { box: [1004, 180, 68, 68], crop: [0, 0, 64, 64] },
          { box: [935, 860, 68, 68], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [1200, 656] },
        water: [{ box: [0, 0, 1200, 588], crop: [0, 0, 1200, 588], flow: [12, 0] }],
        glow: [
          { box: [130, 633, 94, 94], crop: [0, 592, 64, 64] },
          { box: [1017, 798, 82, 82], crop: [68, 592, 64, 64] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 269] },
        water: [{ box: [413, 30, 543, 201], crop: [0, 0, 543, 201], flow: [12, 0] }],
        glow: [{ box: [629, 829, 150, 150], crop: [0, 205, 64, 64] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 265] },
        water: [{ box: [294, 23, 594, 197], crop: [0, 0, 594, 197], flow: [12, 0] }],
        glow: [
          { box: [287, 293, 104, 104], crop: [0, 201, 64, 64] },
          { box: [490, 550, 44, 44], crop: [68, 201, 64, 64] },
          { box: [939, 544, 68, 68], crop: [136, 201, 64, 64] },
        ],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 238] },
        water: [{ box: [540, 0, 390, 238], crop: [0, 0, 390, 238], flow: [12, 0] }],
        glow: [{ box: [816, 746, 130, 130], crop: [394, 0, 64, 64] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 220] },
        water: [{ box: [437, 1032, 409, 152], crop: [0, 0, 409, 152], flow: [14, 0] }],
        glow: [{ box: [583, 179, 82, 82], crop: [489, 0, 64, 64] }],
        fire: [
          {
            box: [618, 536, 34, 67],
            flame: [413, 0, 34, 67],
            ground: [451, 0, 34, 67],
            light: { box: [563, 502, 144, 144], crop: [0, 156, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 351] },
        water: [{ box: [1001, 461, 159, 351], crop: [0, 0, 159, 351], flow: [0, 12] }],
        glow: [{ box: [455, 853, 82, 82], crop: [163, 0, 64, 64] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 366] },
        water: [{ box: [867, 234, 192, 366], crop: [0, 0, 192, 366], flow: [0, 12] }],
        glow: [{ box: [186, 736, 94, 94], crop: [196, 0, 64, 64] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [763, 289] },
        water: [{ box: [437, 973, 763, 221], crop: [0, 0, 763, 221], flow: [14, 0] }],
        glow: [{ box: [698, 792, 94, 94], crop: [0, 225, 64, 64] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [1200, 595] },
        water: [
          { box: [0, 877, 1200, 317], crop: [0, 0, 1200, 317], flow: [14, 0] },
          { box: [0, 0, 1200, 206], crop: [0, 321, 1200, 206], flow: [12, 0] },
        ],
        glow: [{ box: [939, 591, 104, 104], crop: [0, 531, 64, 64] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 533] },
        water: [
          { box: [393, 104, 393, 177], crop: [0, 356, 393, 177], flow: [12, 0] },
          { box: [643, 842, 557, 352], crop: [0, 0, 557, 352], flow: [14, 0] },
        ],
        glow: [{ box: [954, 605, 94, 94], crop: [397, 356, 64, 64] }],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 164] },
        vapor: [
          { box: [78, 158, 236, 93], crop: [0, 0, 240, 80], flow: [118, 0] },
          { box: [410, 354, 223, 93], crop: [244, 0, 240, 80], flow: [112, 0] },
          { box: [767, 615, 236, 102], crop: [0, 84, 240, 80], flow: [118, 0] },
        ],
      },
    },
  ],
  [
    18,
    {
      cutOuts: {
        sheet: { picture: sheet18, size: [708, 320] },
        water: [{ box: [492, 0, 708, 236], crop: [0, 0, 708, 236], flow: [12, 0] }],
        glow: [{ box: [568, 437, 94, 94], crop: [244, 240, 64, 64] }],
        vapor: [{ box: [714, 783, 249, 93], crop: [0, 240, 240, 80], flow: [124, 0] }],
      },
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [1200, 438] },
        water: [{ box: [0, 0, 1200, 370], crop: [0, 0, 1200, 370], flow: [12, 0] }],
        glow: [{ box: [770, 41, 130, 130], crop: [0, 374, 64, 64] }],
      },
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 64] },
        glow: [{ box: [969, 578, 112, 112], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 64] },
        glow: [{ box: [1062, 950, 112, 112], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 64] },
        glow: [{ box: [31, 764, 94, 94], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [600, 206] },
        water: [{ box: [366, 92, 351, 206], crop: [0, 0, 351, 206], flow: [12, 0] }],
        glow: [
          { box: [1086, 754, 94, 94], crop: [355, 0, 64, 64] },
          { box: [375, 673, 52, 52], crop: [423, 0, 64, 64] },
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
          { box: [907, 680, 94, 94], crop: [0, 0, 64, 64] },
          { box: [885, 140, 130, 130], crop: [68, 0, 64, 64] },
        ],
      },
      shine: [[326, 503, 280, 280, 0.5]],
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [1200, 619] },
        water: [
          { box: [0, 0, 1200, 444], crop: [0, 0, 1200, 444], flow: [12, 0] },
          { box: [499, 1018, 494, 171], crop: [0, 448, 494, 171], flow: [14, 0] },
        ],
        glow: [
          { box: [844, 742, 82, 82], crop: [498, 448, 64, 64] },
          { box: [935, 525, 68, 68], crop: [566, 448, 64, 64] },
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
          { box: [534, 59, 68, 68], crop: [0, 0, 64, 64] },
          { box: [857, 131, 74, 74], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    27,
    {
      cutOuts: {
        sheet: { picture: sheet27, size: [600, 64] },
        glow: [{ box: [556, 397, 156, 156], crop: [0, 0, 64, 64] }],
      },
      shine: [[555, 102, 102, 112, 0.4]],
    },
  ],
  [
    28,
    {
      cutOuts: {
        sheet: { picture: sheet28, size: [600, 64] },
        glow: [{ box: [134, 680, 150, 150], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    29,
    {
      cutOuts: {
        sheet: { picture: sheet29, size: [600, 240] },
        glow: [{ box: [540, 115, 142, 142], crop: [84, 0, 64, 64] }],
        vapor: [{ box: [417, 248, 41, 59], crop: [0, 0, 80, 240], flow: [0, -30] }],
      },
    },
  ],
  [
    30,
    {
      cutOuts: {
        sheet: { picture: sheet30, size: [1191, 432] },
        water: [{ box: [0, 252, 1191, 364], crop: [0, 0, 1191, 364], flow: [14, 0] }],
        glow: [{ box: [662, 414, 104, 104], crop: [0, 368, 64, 64] }],
      },
    },
  ],
]);
export default pages;
