// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/night-the-stars-fell-down/page-01.webp';
import sheet2 from '@/assets/moving/night-the-stars-fell-down/page-02.webp';
import sheet3 from '@/assets/moving/night-the-stars-fell-down/page-03.webp';
import sheet4 from '@/assets/moving/night-the-stars-fell-down/page-04.webp';
import sheet5 from '@/assets/moving/night-the-stars-fell-down/page-05.webp';
import sheet6 from '@/assets/moving/night-the-stars-fell-down/page-06.webp';
import sheet7 from '@/assets/moving/night-the-stars-fell-down/page-07.webp';
import sheet8 from '@/assets/moving/night-the-stars-fell-down/page-08.webp';
import sheet9 from '@/assets/moving/night-the-stars-fell-down/page-09.webp';
import sheet10 from '@/assets/moving/night-the-stars-fell-down/page-10.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [1061, 211] },
        water: [{ box: [0, 1073, 1061, 127], crop: [0, 0, 1061, 127], flow: [14, 0] }],
        vapor: [
          { box: [836, 380, 227, 90], crop: [0, 131, 240, 80], flow: [113, 0] },
          { box: [70, 330, 200, 100], crop: [244, 131, 240, 80], flow: [100, 0] },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 80] },
        glow: [{ box: [505, 875, 300, 300], crop: [488, 0, 64, 64] }],
        vapor: [
          { box: [184, 60, 253, 110], crop: [0, 0, 240, 80], flow: [127, 0] },
          { box: [755, 180, 220, 110], crop: [244, 0, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    3,
    {
      cutOuts: {
        sheet: { picture: sheet3, size: [1200, 193] },
        water: [{ box: [0, 1091, 1200, 109], crop: [0, 0, 1200, 109], flow: [14, 0] }],
        glow: [{ box: [803, 480, 180, 180], crop: [732, 113, 64, 64] }],
        vapor: [
          { box: [75, 230, 220, 90], crop: [0, 113, 240, 80], flow: [110, 0] },
          { box: [126, 550, 267, 90], crop: [244, 113, 240, 80], flow: [133, 0] },
          { box: [885, 330, 220, 90], crop: [488, 113, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 80] },
        glow: [
          { box: [112, 35, 180, 180], crop: [488, 0, 64, 64] },
          { box: [15, 365, 160, 160], crop: [488, 0, 64, 64] },
          { box: [858, 620, 140, 140], crop: [488, 0, 64, 64] },
        ],
        vapor: [
          { box: [695, 420, 220, 80], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [764, 900, 253, 90], crop: [244, 0, 240, 80], flow: [127, 0] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 232] },
        glow: [
          { box: [550, 607, 120, 120], crop: [488, 84, 64, 64] },
          { box: [567, 812, 150, 150], crop: [0, 168, 64, 64] },
        ],
        vapor: [
          { box: [90, 560, 200, 90], crop: [0, 0, 240, 80], flow: [100, 0] },
          { box: [75, 1000, 220, 110], crop: [244, 0, 240, 80], flow: [110, 0] },
          { box: [880, 1040, 240, 110], crop: [0, 84, 240, 80], flow: [120, 0] },
          { box: [626, 40, 267, 90], crop: [244, 84, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [1200, 203] },
        water: [{ box: [0, 1081, 1200, 119], crop: [0, 0, 1200, 119], flow: [14, 0] }],
        glow: [{ box: [250, 282, 140, 140], crop: [732, 123, 64, 64] }],
        vapor: [
          { box: [700, 20, 280, 90], crop: [0, 123, 240, 80], flow: [140, 0] },
          { box: [124, 520, 253, 80], crop: [244, 123, 240, 80], flow: [127, 0] },
          { box: [875, 380, 220, 90], crop: [488, 123, 240, 80], flow: [110, 0] },
        ],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [1061, 455] },
        water: [{ box: [0, 1073, 1061, 127], crop: [0, 244, 1061, 127], flow: [14, 0] }],
        glow: [{ box: [610, 705, 280, 280], crop: [488, 375, 64, 64] }],
        vapor: [
          { box: [296, 170, 267, 90], crop: [0, 375, 240, 80], flow: [133, 0] },
          { box: [875, 380, 220, 90], crop: [244, 375, 240, 80], flow: [110, 0] },
          { box: [620, 595, 90, 100], crop: [0, 0, 80, 240], flow: [0, -50] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 80] },
        glow: [
          { box: [622, 650, 340, 340], crop: [244, 0, 64, 64] },
          { box: [470, 70, 110, 110], crop: [244, 0, 64, 64] },
          { box: [875, 132, 110, 110], crop: [312, 0, 64, 64] },
        ],
        vapor: [{ box: [158, 320, 153, 80], crop: [0, 0, 240, 80], flow: [77, 0] }],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [1061, 211] },
        water: [{ box: [0, 1073, 1061, 127], crop: [0, 0, 1061, 127], flow: [14, 0] }],
        glow: [
          { box: [568, 475, 200, 200], crop: [732, 131, 64, 64] },
          { box: [413, 610, 140, 140], crop: [800, 131, 64, 64] },
        ],
        vapor: [
          { box: [80, 330, 200, 90], crop: [0, 131, 240, 80], flow: [100, 0] },
          { box: [860, 380, 240, 90], crop: [244, 131, 240, 80], flow: [120, 0] },
          { box: [626, 40, 267, 90], crop: [488, 131, 240, 80], flow: [133, 0] },
        ],
      },
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 64] },
        glow: [{ box: [552, 625, 200, 200], crop: [0, 0, 64, 64] }],
      },
    },
  ],
]);
export default pages;
