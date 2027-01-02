// Made by scripts/moving/cut.py; do not edit.
import sheet2 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-02.webp';
import sheet3 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-03.webp';
import sheet4 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-04.webp';
import sheet5 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-05.webp';
import sheet6 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-06.webp';
import sheet9 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-09.webp';
import sheet10 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-10.webp';
import sheet11 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-11.webp';
import sheet12 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-12.webp';
import sheet13 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-13.webp';
import sheet14 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-14.webp';
import sheet15 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-15.webp';
import sheet16 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-16.webp';
import sheet17 from '@/assets/moving/cousin-roz-only-brushes-on-race-day/page-17.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 64] },
        glow: [
          { box: [-22, 255, 180, 180], crop: [0, 0, 64, 64] },
          { box: [1035, 825, 220, 220], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [600, 64] },
        glow: [
          { box: [628, -5, 420, 420], crop: [0, 0, 64, 64] },
          { box: [-75, 55, 260, 260], crop: [68, 0, 64, 64] },
          { box: [185, 20, 220, 220], crop: [136, 0, 64, 64] },
          { box: [1030, 250, 200, 200], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        vapor: [{ box: [886, 90, 227, 90], crop: [0, 0, 240, 80], flow: [113, 0] }],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 80] },
        vapor: [{ box: [558, 70, 233, 100], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 80] },
        vapor: [{ box: [115, 110, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 64] },
        glow: [{ box: [445, -45, 320, 320], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 64] },
        glow: [{ box: [802, 143, 190, 190], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 64] },
        glow: [
          { box: [2, 40, 220, 220], crop: [0, 0, 64, 64] },
          { box: [1000, 25, 220, 220], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 64] },
        glow: [
          { box: [64, 180, 180, 180], crop: [0, 0, 64, 64] },
          { box: [907, 65, 200, 200], crop: [0, 0, 64, 64] },
          { box: [1026, 295, 180, 180], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 64] },
        glow: [
          { box: [435, 2, 340, 340], crop: [0, 0, 64, 64] },
          { box: [-11, 216, 120, 120], crop: [68, 0, 64, 64] },
          { box: [94, 255, 120, 120], crop: [68, 0, 64, 64] },
          { box: [206, 285, 120, 120], crop: [136, 0, 64, 64] },
          { box: [317, 292, 120, 120], crop: [204, 0, 64, 64] },
          { box: [426, 300, 120, 120], crop: [204, 0, 64, 64] },
          { box: [538, 300, 120, 120], crop: [204, 0, 64, 64] },
          { box: [638, 292, 120, 120], crop: [204, 0, 64, 64] },
          { box: [740, 280, 120, 120], crop: [204, 0, 64, 64] },
          { box: [1000, 236, 120, 120], crop: [68, 0, 64, 64] },
          { box: [1110, 185, 120, 120], crop: [204, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    14,
    {
      cutOuts: {
        sheet: { picture: sheet14, size: [600, 64] },
        glow: [
          { box: [-54, 285, 220, 220], crop: [0, 0, 64, 64] },
          { box: [1049, 295, 200, 200], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 240] },
        glow: [{ box: [450, 65, 280, 280], crop: [84, 0, 64, 64] }],
        vapor: [{ box: [130, 705, 130, 140], crop: [0, 0, 80, 240], flow: [0, -70] }],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [
          { box: [-66, 135, 180, 180], crop: [0, 0, 64, 64] },
          { box: [611, 574, 90, 90], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 64] },
        glow: [{ box: [440, -10, 320, 320], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
