// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/lunar-new-year-dragon/page-01.webp';
import sheet2 from '@/assets/moving/lunar-new-year-dragon/page-02.webp';
import sheet3 from '@/assets/moving/lunar-new-year-dragon/page-03.webp';
import sheet4 from '@/assets/moving/lunar-new-year-dragon/page-04.webp';
import sheet5 from '@/assets/moving/lunar-new-year-dragon/page-05.webp';
import sheet6 from '@/assets/moving/lunar-new-year-dragon/page-06.webp';
import sheet7 from '@/assets/moving/lunar-new-year-dragon/page-07.webp';
import sheet8 from '@/assets/moving/lunar-new-year-dragon/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 80] },
        vapor: [{ box: [235, 60, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        vapor: [
          { box: [192, 90, 247, 90], crop: [0, 0, 240, 80], flow: [123, 0] },
          { box: [725, 130, 300, 90], crop: [244, 0, 240, 80], flow: [150, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 148] },
        glow: [
          { box: [440, 930, 120, 120], crop: [488, 0, 64, 64] },
          { box: [515, 995, 120, 120], crop: [0, 84, 64, 64] },
          { box: [540, 1060, 120, 120], crop: [0, 84, 64, 64] },
          { box: [645, 1080, 130, 130], crop: [488, 0, 64, 64] },
          { box: [920, 1090, 90, 90], crop: [488, 0, 64, 64] },
        ],
        vapor: [
          { box: [215, 90, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [735, 110, 220, 90], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [
          { box: [96, 130, 267, 90], crop: [0, 0, 240, 80], flow: [133, 0] },
          { box: [476, 180, 267, 90], crop: [244, 0, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [750, 504] },
        water: [{ box: [450, 745, 750, 420], crop: [0, 0, 750, 420], flow: [37, 8] }],
        vapor: [
          { box: [992, 240, 167, 90], crop: [0, 424, 240, 80], flow: [83, 0] },
          { box: [365, 340, 180, 80], crop: [244, 424, 240, 80], flow: [90, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [
          { box: [305, 140, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [242, 290, 247, 90], crop: [244, 0, 240, 80], flow: [123, 0] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 80] },
        vapor: [
          { box: [90, 260, 280, 90], crop: [0, 0, 240, 80], flow: [140, 0] },
          { box: [735, 150, 220, 90], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 148] },
        glow: [
          { box: [530, 755, 110, 110], crop: [488, 0, 64, 64] },
          { box: [132, 777, 110, 110], crop: [0, 84, 64, 64] },
          { box: [802, 1072, 120, 120], crop: [68, 84, 64, 64] },
          { box: [225, -2, 240, 240], crop: [136, 84, 64, 64] },
          { box: [445, 115, 170, 170], crop: [204, 84, 64, 64] },
          { box: [810, 15, 210, 210], crop: [272, 84, 64, 64] },
          { box: [585, 10, 160, 160], crop: [340, 84, 64, 64] },
        ],
        vapor: [
          { box: [775, 150, 220, 80], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [306, 240, 147, 80], crop: [244, 0, 240, 80], flow: [73, 0] },
        ],
      },
    },
  ],
]);
export default pages;
