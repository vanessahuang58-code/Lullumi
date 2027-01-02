// Made by scripts/moving/cut.py; do not edit.
import sheet11 from '@/assets/moving/cowpoke-and-runaway-triceratops/page-11.webp';
import sheet12 from '@/assets/moving/cowpoke-and-runaway-triceratops/page-12.webp';
import sheet13 from '@/assets/moving/cowpoke-and-runaway-triceratops/page-13.webp';
import sheet14 from '@/assets/moving/cowpoke-and-runaway-triceratops/page-14.webp';
import sheet30 from '@/assets/moving/cowpoke-and-runaway-triceratops/page-30.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [990, 371] },
        water: [{ box: [118, 757, 990, 371], crop: [0, 0, 990, 371], flow: [0, 14] }],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 237] },
        water: [{ box: [637, 723, 563, 237], crop: [0, 0, 563, 237], flow: [14, 2] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 283] },
        water: [{ box: [711, 906, 489, 283], crop: [0, 0, 489, 283], flow: [3, 13] }],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [988, 171] },
        water: [{ box: [212, 1024, 988, 171], crop: [0, 0, 988, 171], flow: [14, 0] }],
      },
    },
  ],
  [
    30,
    {
      cutOuts: {
        sheet: { picture: sheet30, size: [600, 64] },
        glow: [{ box: [150, 284, 200, 200], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
