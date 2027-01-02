// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/collected-clouds/page-02.webp';
import sheet3 from '@/assets/moving/collected-clouds/page-03.webp';
import sheet4 from '@/assets/moving/collected-clouds/page-04.webp';
import sheet5 from '@/assets/moving/collected-clouds/page-05.webp';
import sheet6 from '@/assets/moving/collected-clouds/page-06.webp';
import sheet7 from '@/assets/moving/collected-clouds/page-07.webp';
import sheet8 from '@/assets/moving/collected-clouds/page-08.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      shine: [
        [763, 300, 98, 115, 0.3],
        [878, 335, 52, 70, 0.4],
        [940, 285, 72, 118, 0.3],
        [765, 478, 100, 125, 0.3],
        [882, 472, 138, 130, 0.9],
        [763, 660, 112, 132, 0.3],
        [890, 660, 135, 140, 0.8],
        [768, 850, 98, 125, 0.3],
        [875, 870, 100, 122, 0.3],
      ],
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 240] },
        vapor: [
          { box: [690, 454, 130, 133], crop: [0, 0, 80, 240], flow: [0, -67] },
          { box: [214, 270, 173, 130], crop: [84, 0, 240, 80], flow: [87, 0] },
        ],
      },
      shine: [
        [763, 300, 98, 115, 0.3],
        [878, 335, 52, 70, 0.4],
        [940, 285, 72, 118, 0.3],
        [882, 472, 138, 130, 0.9],
        [890, 660, 135, 140, 0.8],
        [768, 850, 98, 125, 0.3],
        [875, 870, 100, 122, 0.3],
      ],
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 158] },
        water: [
          { box: [745, 999, 205, 53], crop: [392, 84, 205, 53], flow: [24, 3] },
          { box: [903, 1066, 252, 74], crop: [0, 84, 252, 74], flow: [24, 3] },
        ],
        glow: [
          { box: [830, 320, 200, 200], crop: [256, 84, 64, 64] },
          { box: [925, 80, 200, 200], crop: [324, 84, 64, 64] },
        ],
        vapor: [
          { box: [630, 90, 280, 150], crop: [0, 0, 240, 80], flow: [140, 0] },
          { box: [905, 250, 220, 120], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 248] },
        vapor: [
          { box: [104, 190, 293, 120], crop: [0, 0, 240, 80], flow: [147, 0] },
          { box: [890, 270, 240, 110], crop: [244, 0, 240, 80], flow: [120, 0] },
          { box: [72, 750, 207, 120], crop: [0, 84, 240, 80], flow: [103, 0] },
          { box: [906, 930, 227, 120], crop: [244, 84, 240, 80], flow: [113, 0] },
          { box: [384, 1060, 333, 110], crop: [0, 168, 240, 80], flow: [167, 0] },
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
          { box: [550, 290, 280, 100], crop: [0, 0, 240, 80], flow: [140, 0] },
          { box: [846, 850, 267, 120], crop: [244, 0, 240, 80], flow: [133, 0] },
          { box: [114, 1080, 333, 110], crop: [0, 84, 240, 80], flow: [167, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 198] },
        water: [
          { box: [770, 971, 97, 30], crop: [0, 168, 97, 30], flow: [8, 1] },
          { box: [875, 1001, 108, 34], crop: [488, 84, 108, 34], flow: [8, 1] },
        ],
        vapor: [
          { box: [146, 170, 267, 90], crop: [0, 0, 240, 80], flow: [133, 0] },
          { box: [795, 220, 300, 100], crop: [244, 0, 240, 80], flow: [150, 0] },
          { box: [104, 760, 173, 110], crop: [0, 84, 240, 80], flow: [87, 0] },
          { box: [490, 60, 280, 90], crop: [244, 84, 240, 80], flow: [140, 0] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 285] },
        water: [{ box: [960, 800, 136, 201], crop: [0, 0, 136, 201], flow: [-12, 36] }],
        vapor: [
          { box: [676, 560, 227, 140], crop: [140, 0, 240, 80], flow: [113, 0] },
          { box: [58, 330, 153, 110], crop: [0, 205, 240, 80], flow: [77, 0] },
          { box: [260, 1070, 320, 110], crop: [244, 205, 240, 80], flow: [160, 0] },
        ],
      },
      shine: [[563, 700, 85, 105, 0.3]],
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 164] },
        vapor: [
          { box: [140, 330, 320, 110], crop: [0, 0, 240, 80], flow: [160, 0] },
          { box: [814, 380, 293, 110], crop: [244, 0, 240, 80], flow: [147, 0] },
          { box: [444, 70, 173, 90], crop: [0, 84, 240, 80], flow: [87, 0] },
        ],
      },
      shine: [
        [515, 1035, 75, 95, 0.3],
        [625, 1070, 70, 90, 0.3],
      ],
    },
  ],
]);
export default pages;
