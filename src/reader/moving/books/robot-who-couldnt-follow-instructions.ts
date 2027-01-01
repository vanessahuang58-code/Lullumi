// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-01.webp';
import sheet2 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-02.webp';
import sheet3 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-03.webp';
import sheet4 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-04.webp';
import sheet5 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-05.webp';
import sheet7 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-07.webp';
import sheet8 from '@/assets/moving/robot-who-couldnt-follow-instructions/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 64] },
        glow: [
          { box: [675, 467, 90, 90], crop: [0, 0, 64, 64] },
          { box: [757, 467, 90, 90], crop: [68, 0, 64, 64] },
        ],
      },
      shine: [[692, 440, 235, 180, 0.7]],
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 64] },
        glow: [
          { box: [713, 485, 90, 90], crop: [0, 0, 64, 64] },
          { box: [790, 477, 76, 76], crop: [0, 0, 64, 64] },
        ],
      },
      shine: [
        [625, 450, 215, 180, 0.7],
        [545, 940, 390, 160, 0.3],
      ],
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 806] },
        water: [
          { box: [622, 270, 39, 791], crop: [52, 0, 39, 791], flow: [0, 18] },
          { box: [743, 265, 48, 806], crop: [0, 0, 48, 806], flow: [0, 18] },
        ],
        glow: [
          { box: [811, 133, 64, 64], crop: [339, 0, 64, 64] },
          { box: [848, 130, 64, 64], crop: [339, 0, 64, 64] },
        ],
        vapor: [{ box: [438, 120, 153, 110], crop: [95, 0, 240, 80], flow: [77, 0] }],
      },
      shine: [[812, 110, 140, 120, 0.8]],
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 64] },
        glow: [
          { box: [330, 535, 90, 90], crop: [0, 0, 64, 64] },
          { box: [425, 535, 90, 90], crop: [68, 0, 64, 64] },
        ],
      },
      shine: [[285, 490, 235, 190, 0.7]],
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 64] },
        glow: [
          { box: [874, 722, 76, 76], crop: [0, 0, 64, 64] },
          { box: [937, 722, 76, 76], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 80] },
        glow: [
          { box: [360, 563, 84, 84], crop: [244, 0, 64, 64] },
          { box: [438, 563, 84, 84], crop: [244, 0, 64, 64] },
        ],
        vapor: [{ box: [990, 80, 160, 100], crop: [0, 0, 240, 80], flow: [80, 0] }],
      },
      shine: [[325, 510, 210, 170, 0.7]],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        glow: [{ box: [722, 680, 76, 76], crop: [244, 0, 64, 64] }],
        vapor: [{ box: [906, 80, 227, 100], crop: [0, 0, 240, 80], flow: [113, 0] }],
      },
      shine: [
        [465, 625, 165, 150, 0.1],
        [500, 550, 110, 85, 0.4],
        [708, 650, 158, 120, 0.7],
        [730, 330, 50, 50, 1],
      ],
    },
  ],
]);
export default pages;
