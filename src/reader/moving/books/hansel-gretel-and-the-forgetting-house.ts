// Made by scripts/moving/cut.py; do not edit.
import sheet1 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-01.webp';
import sheet2 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-02.webp';
import sheet3 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-03.webp';
import sheet4 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-04.webp';
import sheet5 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-05.webp';
import sheet6 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-06.webp';
import sheet7 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-07.webp';
import sheet8 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-08.webp';
import sheet9 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-09.webp';
import sheet10 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-10.webp';
import sheet11 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-11.webp';
import sheet12 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-12.webp';
import sheet13 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-13.webp';
import sheet14 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-14.webp';
import sheet15 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-15.webp';
import sheet16 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-16.webp';
import sheet17 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-17.webp';
import sheet18 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-18.webp';
import sheet19 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-19.webp';
import sheet20 from '@/assets/moving/hansel-gretel-and-the-forgetting-house/page-20.webp';

import type { MovingPages } from '../types';

const pages: MovingPages = new Map([
  [
    1,
    {
      cutOuts: {
        sheet: { picture: sheet1, size: [600, 65] },
        glow: [{ box: [655, 520, 180, 180], crop: [124, 0, 64, 64] }],
        fire: [
          {
            box: [716, 579, 58, 65],
            flame: [0, 0, 58, 65],
            ground: [62, 0, 58, 65],
            light: { box: [676, 547, 138, 138], crop: [192, 0, 64, 64] },
          },
        ],
      },
    },
  ],
  [
    2,
    {
      cutOuts: {
        sheet: { picture: sheet2, size: [600, 64] },
        glow: [
          { box: [350, 80, 220, 220], crop: [0, 0, 64, 64] },
          { box: [153, 440, 120, 120], crop: [68, 0, 64, 64] },
          { box: [264, 568, 90, 90], crop: [68, 0, 64, 64] },
          { box: [920, 480, 130, 130], crop: [68, 0, 64, 64] },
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
          { box: [686, 593, 60, 60], crop: [0, 0, 64, 64] },
          { box: [850, 645, 60, 60], crop: [0, 0, 64, 64] },
          { box: [957, 707, 70, 70], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    4,
    {
      cutOuts: {
        sheet: { picture: sheet4, size: [600, 64] },
        glow: [
          { box: [835, 640, 70, 70], crop: [0, 0, 64, 64] },
          { box: [1062, 696, 70, 70], crop: [68, 0, 64, 64] },
          { box: [950, 590, 140, 140], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    5,
    {
      cutOuts: {
        sheet: { picture: sheet5, size: [600, 64] },
        glow: [{ box: [1061, 655, 100, 100], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    6,
    {
      cutOuts: {
        sheet: { picture: sheet6, size: [600, 64] },
        glow: [{ box: [55, 410, 180, 180], crop: [0, 0, 64, 64] }],
      },
    },
  ],
  [
    7,
    {
      cutOuts: {
        sheet: { picture: sheet7, size: [600, 64] },
        glow: [
          { box: [766, 320, 120, 120], crop: [0, 0, 64, 64] },
          { box: [495, 720, 150, 150], crop: [68, 0, 64, 64] },
          { box: [1095, 810, 140, 140], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    8,
    {
      cutOuts: {
        sheet: { picture: sheet8, size: [600, 64] },
        glow: [
          { box: [575, 380, 140, 140], crop: [0, 0, 64, 64] },
          { box: [932, 380, 140, 140], crop: [0, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    9,
    {
      cutOuts: {
        sheet: { picture: sheet9, size: [600, 64] },
        glow: [
          { box: [537, 63, 90, 90], crop: [0, 0, 64, 64] },
          { box: [717, 39, 90, 90], crop: [68, 0, 64, 64] },
          { box: [905, 0, 90, 90], crop: [136, 0, 64, 64] },
          { box: [683, 471, 100, 100], crop: [204, 0, 64, 64] },
          { box: [947, 392, 100, 100], crop: [272, 0, 64, 64] },
          { box: [775, 930, 90, 90], crop: [340, 0, 64, 64] },
          { box: [956, 915, 90, 90], crop: [0, 0, 64, 64] },
          { box: [110, 137, 80, 80], crop: [0, 0, 64, 64] },
          { box: [12, 155, 80, 80], crop: [0, 0, 64, 64] },
          { box: [210, 128, 80, 80], crop: [0, 0, 64, 64] },
          { box: [28, 438, 80, 80], crop: [0, 0, 64, 64] },
          { box: [36, 802, 80, 80], crop: [0, 0, 64, 64] },
        ],
      },
      shine: [
        [596, 322, 174, 30, 0.3],
        [846, 302, 174, 36, 0.3],
      ],
    },
  ],
  [
    10,
    {
      cutOuts: {
        sheet: { picture: sheet10, size: [600, 64] },
        glow: [
          { box: [30, 380, 100, 100], crop: [0, 0, 64, 64] },
          { box: [372, 393, 100, 100], crop: [68, 0, 64, 64] },
          { box: [765, 393, 100, 100], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    11,
    {
      cutOuts: {
        sheet: { picture: sheet11, size: [600, 64] },
        glow: [
          { box: [104, 240, 140, 140], crop: [0, 0, 64, 64] },
          { box: [340, 620, 180, 180], crop: [68, 0, 64, 64] },
        ],
        fire: [
          {
            box: [306, 473, 28, 36],
            flame: [272, 0, 28, 36],
            ground: [304, 0, 28, 36],
            light: { box: [281, 454, 78, 78], crop: [136, 0, 64, 64] },
          },
          {
            box: [331, 473, 28, 36],
            flame: [336, 0, 28, 36],
            ground: [368, 0, 28, 36],
            light: { box: [306, 454, 78, 78], crop: [204, 0, 64, 64] },
          },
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
          { box: [490, 70, 240, 240], crop: [0, 0, 64, 64] },
          { box: [113, 380, 130, 130], crop: [68, 0, 64, 64] },
          { box: [978, 380, 130, 130], crop: [68, 0, 64, 64] },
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
          { box: [200, 265, 100, 100], crop: [0, 0, 64, 64] },
          { box: [982, 290, 120, 120], crop: [68, 0, 64, 64] },
          { box: [533, 205, 130, 130], crop: [136, 0, 64, 64] },
          { box: [133, 360, 100, 100], crop: [204, 0, 64, 64] },
          { box: [125, 515, 140, 140], crop: [272, 0, 64, 64] },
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
          { box: [203, 395, 120, 120], crop: [0, 0, 64, 64] },
          { box: [920, 395, 90, 90], crop: [68, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    15,
    {
      cutOuts: {
        sheet: { picture: sheet15, size: [600, 164] },
        glow: [
          { box: [675, 122, 130, 130], crop: [244, 84, 64, 64] },
          { box: [800, 280, 150, 150], crop: [312, 84, 64, 64] },
          { box: [400, 375, 110, 110], crop: [380, 84, 64, 64] },
          { box: [290, 620, 160, 160], crop: [448, 84, 64, 64] },
        ],
        vapor: [
          { box: [305, 130, 220, 90], crop: [0, 0, 240, 80], flow: [110, 0] },
          { box: [948, 360, 193, 90], crop: [244, 0, 240, 80], flow: [97, 0] },
          { box: [562, 300, 167, 90], crop: [0, 84, 240, 80], flow: [83, 0] },
        ],
      },
    },
  ],
  [
    16,
    {
      cutOuts: {
        sheet: { picture: sheet16, size: [600, 64] },
        glow: [
          { box: [264, 315, 110, 110], crop: [0, 0, 64, 64] },
          { box: [775, 315, 110, 110], crop: [68, 0, 64, 64] },
          { box: [200, 257, 80, 80], crop: [136, 0, 64, 64] },
          { box: [743, 145, 70, 70], crop: [204, 0, 64, 64] },
          { box: [957, 737, 70, 70], crop: [272, 0, 64, 64] },
          { box: [192, 650, 60, 60], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    17,
    {
      cutOuts: {
        sheet: { picture: sheet17, size: [600, 64] },
        glow: [
          { box: [740, 390, 180, 180], crop: [0, 0, 64, 64] },
          { box: [755, 205, 120, 120], crop: [68, 0, 64, 64] },
          { box: [935, 565, 120, 120], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    18,
    {
      cutOuts: {
        sheet: { picture: sheet18, size: [600, 64] },
        glow: [
          { box: [306, 935, 130, 130], crop: [0, 0, 64, 64] },
          { box: [614, 807, 110, 110], crop: [68, 0, 64, 64] },
          { box: [80, 652, 120, 120], crop: [136, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    19,
    {
      cutOuts: {
        sheet: { picture: sheet19, size: [600, 64] },
        glow: [
          { box: [200, 770, 130, 130], crop: [0, 0, 64, 64] },
          { box: [620, 330, 80, 80], crop: [68, 0, 64, 64] },
          { box: [741, 413, 80, 80], crop: [136, 0, 64, 64] },
          { box: [1013, 625, 100, 100], crop: [204, 0, 64, 64] },
          { box: [145, 288, 40, 40], crop: [68, 0, 64, 64] },
          { box: [242, 292, 40, 40], crop: [136, 0, 64, 64] },
          { box: [468, 292, 40, 40], crop: [272, 0, 64, 64] },
          { box: [725, 187, 40, 40], crop: [204, 0, 64, 64] },
          { box: [852, 267, 40, 40], crop: [204, 0, 64, 64] },
          { box: [925, 318, 40, 40], crop: [204, 0, 64, 64] },
          { box: [238, 564, 40, 40], crop: [204, 0, 64, 64] },
        ],
      },
    },
  ],
  [
    20,
    {
      cutOuts: {
        sheet: { picture: sheet20, size: [600, 64] },
        glow: [
          { box: [120, 540, 220, 220], crop: [0, 0, 64, 64] },
          { box: [750, 890, 150, 150], crop: [68, 0, 64, 64] },
          { box: [125, 83, 40, 40], crop: [136, 0, 64, 64] },
          { box: [78, 190, 40, 40], crop: [204, 0, 64, 64] },
          { box: [105, 203, 40, 40], crop: [204, 0, 64, 64] },
        ],
      },
    },
  ],
]);
export default pages;
