// Made by scripts/moving/cut.py; do not edit.
import sheet9 from '@/assets/moving/aliens-who-came-for-the-weekend/page-09.webp';
import sheet12 from '@/assets/moving/aliens-who-came-for-the-weekend/page-12.webp';
import sheet13 from '@/assets/moving/aliens-who-came-for-the-weekend/page-13.webp';
import sheet17 from '@/assets/moving/aliens-who-came-for-the-weekend/page-17.webp';
import sheet19 from '@/assets/moving/aliens-who-came-for-the-weekend/page-19.webp';
import sheet20 from '@/assets/moving/aliens-who-came-for-the-weekend/page-20.webp';
import sheet21 from '@/assets/moving/aliens-who-came-for-the-weekend/page-21.webp';
import sheet22 from '@/assets/moving/aliens-who-came-for-the-weekend/page-22.webp';
import sheet24 from '@/assets/moving/aliens-who-came-for-the-weekend/page-24.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [2, { shine: [[1025, 428, 65, 52, 0.6]] }],
  [8, { shine: [[148, 609, 166, 166, 1]] }],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 64] },
        glow: [{ box: [975, 240, 74, 74], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    12,
    {
      cutOuts: {
        sheet: { picture: sheet12, size: [600, 64] },
        glow: [{ box: [646, 969, 82, 82], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    13,
    {
      cutOuts: {
        sheet: { picture: sheet13, size: [600, 64] },
        glow: [{ box: [932, 1043, 82, 82], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 240] },
        vapor: [{ box: [526, 559, 46, 55], crop: [0, 0, 80, 240], flow: [0, -28] }],
      },
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 64] },
        glow: [
          { box: [654, 78, 96, 96], crop: [0, 0, 64, 64] },
          { box: [451, 50, 66, 66], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 64] },
        glow: [{ box: [548, 50, 104, 104], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    21,
    {
      cutOuts: {
        sheet: { picture: sheet21, size: [600, 64] },
        glow: [
          { box: [847, 114, 96, 96], crop: [0, 0, 64, 64] },
          { box: [1002, 73, 82, 82], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    22,
    {
      cutOuts: {
        sheet: { picture: sheet22, size: [600, 80] },
        vapor: [{ box: [852, 646, 234, 83], crop: [0, 0, 240, 80], flow: [117, 0] }],
      },
    },
  ],
  [
    24,
    {
      cutOuts: {
        sheet: { picture: sheet24, size: [600, 64] },
        glow: [
          { box: [489, 365, 82, 82], crop: [0, 0, 64, 64] },
          { box: [818, 317, 148, 148], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [26, { shine: [[151, 410, 48, 41, 0.3]] }],
]);
export default pages;
