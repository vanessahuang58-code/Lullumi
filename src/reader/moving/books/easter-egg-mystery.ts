// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/easter-egg-mystery/page-01.webp';
import sheet2 from '@/assets/moving/easter-egg-mystery/page-02.webp';
import sheet4 from '@/assets/moving/easter-egg-mystery/page-04.webp';
import sheet5 from '@/assets/moving/easter-egg-mystery/page-05.webp';
import sheet6 from '@/assets/moving/easter-egg-mystery/page-06.webp';
import sheet7 from '@/assets/moving/easter-egg-mystery/page-07.webp';
import sheet8 from '@/assets/moving/easter-egg-mystery/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 164] },
        glow: [{ box: [655, 275, 260, 260], crop: [244, 84, 64, 64] }],
        vapor: [
          { box: [86, 190, 267, 90], crop: [0, 0, 240, 80], flow: [133, 0] },
          { box: [950, 180, 200, 90], crop: [244, 0, 240, 80], flow: [100, 0] },
          { box: [424, 220, 173, 80], crop: [0, 84, 240, 80], flow: [87, 0] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 164] },
        glow: [{ box: [655, 275, 260, 260], crop: [244, 84, 64, 64] }],
        vapor: [
          { box: [86, 190, 267, 90], crop: [0, 0, 240, 80], flow: [133, 0] },
          { box: [950, 180, 200, 90], crop: [244, 0, 240, 80], flow: [100, 0] },
          { box: [424, 220, 173, 80], crop: [0, 84, 240, 80], flow: [87, 0] },
        ],
      },
      shine: [[530, 645, 75, 80, 1]],
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [
          { box: [80, 170, 240, 90], crop: [0, 0, 240, 80], flow: [120, 0] },
          { box: [322, 220, 167, 80], crop: [244, 0, 240, 80], flow: [83, 0] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 164] },
        vapor: [
          { box: [64, 110, 173, 80], crop: [0, 0, 240, 80], flow: [87, 0] },
          { box: [64, 620, 173, 80], crop: [244, 0, 240, 80], flow: [87, 0] },
          { box: [1000, 680, 160, 80], crop: [0, 84, 240, 80], flow: [80, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [{ box: [537, 263, 110, 110], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 80] },
        vapor: [
          { box: [84, 150, 213, 90], crop: [0, 0, 240, 80], flow: [107, 0] },
          { box: [328, 230, 193, 90], crop: [244, 0, 240, 80], flow: [97, 0] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        vapor: [{ box: [410, 220, 120, 70], crop: [0, 0, 240, 80], flow: [60, 0] }],
      },
    },
  ],
]);
export default pages;
