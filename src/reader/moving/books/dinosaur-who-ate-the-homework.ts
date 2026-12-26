// Made by scripts/moving/cut.py; do not edit.
import sheet5 from '@/assets/moving/dinosaur-who-ate-the-homework/page-05.webp';
import sheet6 from '@/assets/moving/dinosaur-who-ate-the-homework/page-06.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 80] },
        vapor: [{ box: [554, 80, 293, 110], crop: [0, 0, 240, 80], flow: [147, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [844, 60, 253, 110], crop: [0, 0, 240, 80], flow: [127, 0] }],
      },
      shine: [[985, 360, 215, 180, 0.1]],
    },
  ],
]);
export default pages;
