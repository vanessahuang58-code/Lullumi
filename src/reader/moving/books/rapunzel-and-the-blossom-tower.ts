// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-02.webp';
import sheet3 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-03.webp';
import sheet9 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-09.webp';
import sheet11 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-11.webp';
import sheet14 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-14.webp';
import sheet15 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-15.webp';
import sheet16 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-16.webp';
import sheet17 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-17.webp';
import sheet18 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-18.webp';
import sheet19 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-19.webp';
import sheet20 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-20.webp';
import sheet21 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-21.webp';
import sheet22 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-22.webp';
import sheet23 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-23.webp';
import sheet24 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-24.webp';
import sheet25 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-25.webp';
import sheet26 from '@/assets/moving/rapunzel-and-the-blossom-tower/page-26.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 164] },
        vapor: [
          { box: [50, 400, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] },
          { box: [610, 400, 200, 90], crop: [244, 0, 240, 80], flow: [100, 0] },
          { box: [284, 320, 213, 90], crop: [0, 84, 240, 80], flow: [107, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [{ box: [654, 695, 80, 80], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [8, { shine: [[560, 900, 130, 130, 0.2]] }],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 80] },
        vapor: [
          { box: [615, 190, 220, 100], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [920, 330, 200, 90], crop: [244, 0, 240, 80], flow: [100, 0] },
        ],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 64] },
        glow: [{ box: [427, 610, 120, 120], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 80] },
        vapor: [{ box: [930, 160, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 80] },
        glow: [{ box: [813, 975, 60, 60], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [815, 200, 220, 100], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 164] },
        glow: [{ box: [715, 115, 200, 200], crop: [244, 84, 64, 64] }],
        vapor: [
          { box: [224, 350, 213, 100], crop: [0, 0, 240, 80], flow: [107, 0] },
          { box: [524, 320, 173, 100], crop: [244, 0, 240, 80], flow: [87, 0] },
          { box: [884, 720, 133, 90], crop: [0, 84, 240, 80], flow: [67, 0] },
        ],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 80] },
        glow: [{ box: [720, 410, 56, 56], crop: [488, 0, 64, 64] }],
        vapor: [
          { box: [384, 190, 213, 100], crop: [0, 0, 240, 80], flow: [107, 0] },
          { box: [386, 400, 227, 90], crop: [244, 0, 240, 80], flow: [113, 0] },
        ],
      },
    },
  ],
  [
    18,
    {
      cutOuts: {
        sheet: { picture: sheet18, size: [600, 80] },
        vapor: [
          { box: [206, 330, 187, 100], crop: [0, 0, 240, 80], flow: [93, 0] },
          { box: [268, 680, 153, 100], crop: [244, 0, 240, 80], flow: [77, 0] },
        ],
      },
      shine: [[285, 930, 130, 120, 0.3]],
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 80] },
        vapor: [
          { box: [220, 390, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] },
          { box: [242, 690, 87, 100], crop: [244, 0, 240, 80], flow: [43, 0] },
        ],
      },
      shine: [[175, 900, 130, 150, 0.2]],
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 164] },
        glow: [
          { box: [535, 410, 60, 60], crop: [244, 84, 64, 64] },
          { box: [548, 630, 60, 60], crop: [312, 84, 64, 64] },
          { box: [570, 870, 60, 60], crop: [380, 84, 64, 64] },
        ],
        vapor: [
          { box: [220, 290, 200, 80], crop: [0, 0, 240, 80], flow: [100, 0] },
          { box: [494, 250, 173, 80], crop: [244, 0, 240, 80], flow: [87, 0] },
          { box: [864, 740, 133, 90], crop: [0, 84, 240, 80], flow: [67, 0] },
        ],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 64] },
        glow: [
          { box: [428, 536, 60, 60], crop: [0, 0, 64, 64] },
          { box: [455, 627, 56, 56], crop: [68, 0, 64, 64] },
          { box: [767, 512, 56, 56], crop: [0, 0, 64, 64] },
          { box: [692, 572, 56, 56], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 148] },
        glow: [
          { box: [10, 810, 100, 100], crop: [488, 0, 64, 64] },
          { box: [430, 1045, 100, 100], crop: [488, 0, 64, 64] },
          { box: [205, 885, 90, 90], crop: [488, 0, 64, 64] },
          { box: [655, 1070, 90, 90], crop: [488, 0, 64, 64] },
          { box: [910, 885, 100, 100], crop: [0, 84, 64, 64] },
        ],
        vapor: [
          { box: [284, 210, 213, 90], crop: [0, 0, 240, 80], flow: [107, 0] },
          { box: [540, 330, 240, 90], crop: [244, 0, 240, 80], flow: [120, 0] },
        ],
      },
    },
  ],
  [
    23,
    {
      cutOuts: {
        sheet: { picture: sheet23, size: [600, 80] },
        glow: [{ box: [652, 790, 100, 100], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [220, 380, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] }],
      },
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [600, 64] },
        glow: [{ box: [890, 790, 100, 100], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    25,
    {
      cutOuts: {
        sheet: { picture: sheet25, size: [600, 64] },
        glow: [
          { box: [908, 890, 100, 100], crop: [0, 0, 64, 64] },
          { box: [390, 170, 260, 260], crop: [68, 0, 64, 64] },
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
          { box: [948, 710, 80, 80], crop: [0, 0, 64, 64] },
          { box: [345, 735, 110, 110], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
