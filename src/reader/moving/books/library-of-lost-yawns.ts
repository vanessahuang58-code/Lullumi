// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/library-of-lost-yawns/page-01.webp';
import sheet2 from '@/assets/moving/library-of-lost-yawns/page-02.webp';
import sheet3 from '@/assets/moving/library-of-lost-yawns/page-03.webp';
import sheet4 from '@/assets/moving/library-of-lost-yawns/page-04.webp';
import sheet5 from '@/assets/moving/library-of-lost-yawns/page-05.webp';
import sheet6 from '@/assets/moving/library-of-lost-yawns/page-06.webp';
import sheet7 from '@/assets/moving/library-of-lost-yawns/page-07.webp';
import sheet8 from '@/assets/moving/library-of-lost-yawns/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 80] },
        glow: [
          { box: [303, 920, 220, 220], crop: [244, 0, 64, 64] },
          { box: [195, 200, 300, 300], crop: [312, 0, 64, 64] },
        ],
        vapor: [{ box: [236, 500, 267, 100], crop: [0, 0, 240, 80], flow: [133, 0] }],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 164] },
        glow: [{ box: [542, 520, 150, 150], crop: [244, 84, 64, 64] }],
        vapor: [
          { box: [286, 330, 227, 100], crop: [0, 0, 240, 80], flow: [113, 0] },
          { box: [738, 270, 233, 100], crop: [244, 0, 240, 80], flow: [117, 0] },
          { box: [610, 640, 200, 90], crop: [0, 84, 240, 80], flow: [100, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 80] },
        vapor: [
          { box: [520, 170, 280, 130], crop: [0, 0, 240, 80], flow: [140, 0] },
          { box: [560, 880, 320, 110], crop: [244, 0, 240, 80], flow: [160, 0] },
        ],
      },
      shine: [[415, 345, 85, 90, 0.3]],
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        glow: [{ box: [535, 680, 180, 180], crop: [488, 0, 64, 64] }],
        vapor: [
          { box: [305, 220, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [735, 220, 220, 100], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 324] },
        vapor: [
          { box: [840, 505, 130, 140], crop: [0, 0, 80, 240], flow: [0, -70] },
          { box: [216, 260, 227, 90], crop: [84, 0, 240, 80], flow: [113, 0] },
          { box: [784, 270, 173, 90], crop: [328, 0, 240, 80], flow: [87, 0] },
          { box: [118, 1070, 233, 90], crop: [0, 244, 240, 80], flow: [117, 0] },
        ],
      },
      shine: [
        [352, 720, 196, 280, 0.35],
        [582, 745, 178, 250, 0.35],
        [792, 710, 195, 290, 0.35],
      ],
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        glow: [{ box: [674, 165, 220, 220], crop: [488, 0, 64, 64] }],
        vapor: [
          { box: [215, 230, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [705, 340, 220, 90], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
      shine: [[728, 215, 112, 125, 0.35]],
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 164] },
        vapor: [
          { box: [255, 230, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [564, 560, 173, 110], crop: [244, 0, 240, 80], flow: [87, 0] },
          { box: [675, 790, 220, 100], crop: [0, 84, 240, 80], flow: [110, 0] },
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
          { box: [180, 195, 240, 240], crop: [488, 0, 64, 64] },
          { box: [402, 592, 150, 150], crop: [0, 84, 64, 64] },
        ],
        vapor: [
          { box: [226, 360, 187, 80], crop: [0, 0, 240, 80], flow: [93, 0] },
          { box: [222, 560, 167, 80], crop: [244, 0, 240, 80], flow: [83, 0] },
        ],
      },
    },
  ],
]);
export default pages;
