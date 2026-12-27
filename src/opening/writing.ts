// Written by scripts/opening/paint.py. Never edit by hand.
import piece0 from '@/assets/brand/opening/writing/0.webp';
import piece1 from '@/assets/brand/opening/writing/1.webp';
import piece2 from '@/assets/brand/opening/writing/2.webp';
import piece3 from '@/assets/brand/opening/writing/3.webp';
import piece4 from '@/assets/brand/opening/writing/4.webp';
import piece5 from '@/assets/brand/opening/writing/5.webp';
import piece6 from '@/assets/brand/opening/writing/6.webp';
import piece7 from '@/assets/brand/opening/writing/7.webp';
import piece8 from '@/assets/brand/opening/writing/8.webp';
import piece9 from '@/assets/brand/opening/writing/9.webp';
import piece10 from '@/assets/brand/opening/writing/10.webp';
import piece11 from '@/assets/brand/opening/writing/11.webp';
import piece12 from '@/assets/brand/opening/writing/12.webp';
import piece13 from '@/assets/brand/opening/writing/13.webp';
import piece14 from '@/assets/brand/opening/writing/14.webp';
import piece15 from '@/assets/brand/opening/writing/15.webp';
import piece16 from '@/assets/brand/opening/writing/16.webp';
import piece17 from '@/assets/brand/opening/writing/17.webp';
import piece18 from '@/assets/brand/opening/writing/18.webp';
import piece19 from '@/assets/brand/opening/writing/19.webp';
import piece20 from '@/assets/brand/opening/writing/20.webp';
import piece21 from '@/assets/brand/opening/writing/21.webp';
import piece22 from '@/assets/brand/opening/writing/22.webp';
import piece23 from '@/assets/brand/opening/writing/23.webp';
import piece24 from '@/assets/brand/opening/writing/24.webp';
import piece25 from '@/assets/brand/opening/writing/25.webp';
import piece26 from '@/assets/brand/opening/writing/26.webp';
import piece27 from '@/assets/brand/opening/writing/27.webp';
import piece28 from '@/assets/brand/opening/writing/28.webp';
import piece29 from '@/assets/brand/opening/writing/29.webp';
import piece30 from '@/assets/brand/opening/writing/30.webp';
import piece31 from '@/assets/brand/opening/writing/31.webp';
import piece32 from '@/assets/brand/opening/writing/32.webp';
import piece33 from '@/assets/brand/opening/writing/33.webp';

/** The gold word in pieces, as a pen writes them: picture, left, top, width, height. */
export const pieces = [
  [piece0, 259, 114, 165, 228],
  [piece1, 192, 111, 232, 176],
  [piece2, 160, 201, 136, 212],
  [piece3, 45, 332, 188, 177],
  [piece4, 25, 310, 158, 199],
  [piece5, 146, 318, 214, 150],
  [piece6, 281, 306, 191, 162],
  [piece7, 394, 269, 113, 116],
  [piece8, 427, 324, 143, 144],
  [piece9, 490, 270, 122, 128],
  [piece10, 541, 299, 119, 163],
  [piece11, 589, 241, 164, 206],
  [piece12, 684, 106, 136, 213],
  [piece13, 651, 106, 169, 203],
  [piece14, 637, 238, 107, 230],
  [piece15, 647, 297, 207, 172],
  [piece16, 775, 190, 174, 179],
  [piece17, 816, 110, 169, 165],
  [piece18, 774, 171, 119, 211],
  [piece19, 774, 309, 177, 159],
  [piece20, 872, 216, 157, 221],
  [piece21, 946, 216, 86, 249],
  [piece22, 946, 269, 172, 196],
  [piece23, 1048, 225, 87, 186],
  [piece24, 1055, 288, 153, 177],
  [piece25, 1135, 216, 132, 151],
  [piece26, 1164, 288, 107, 168],
  [piece27, 1243, 233, 109, 144],
  [piece28, 1271, 246, 124, 171],
  [piece29, 1348, 202, 131, 170],
  [piece30, 1375, 301, 181, 144],
  [piece31, 1472, 212, 205, 204],
  [piece32, 1543, 210, 137, 244],
  [piece33, 1543, 301, 214, 157],
] as const;

/** Where the pen is, in even steps from its start to its end. */
export const pen: readonly (readonly [number, number])[] = [
  [283, 293],
  [307, 270],
  [333, 248],
  [355, 223],
  [363, 191],
  [348, 162],
  [316, 165],
  [290, 186],
  [271, 214],
  [256, 244],
  [243, 275],
  [230, 306],
  [216, 337],
  [203, 368],
  [187, 398],
  [168, 425],
  [141, 445],
  [108, 446],
  [89, 421],
  [103, 392],
  [133, 377],
  [167, 373],
  [200, 376],
  [233, 383],
  [266, 392],
  [298, 400],
  [332, 402],
  [365, 395],
  [396, 382],
  [422, 361],
  [444, 335],
  [462, 307],
  [475, 288],
  [461, 318],
  [451, 351],
  [459, 383],
  [486, 400],
  [515, 384],
  [537, 359],
  [556, 331],
  [573, 302],
  [585, 284],
  [571, 314],
  [558, 345],
  [561, 378],
  [588, 395],
  [618, 381],
  [644, 359],
  [668, 337],
  [690, 311],
  [711, 285],
  [734, 260],
  [757, 235],
  [774, 206],
  [769, 176],
  [737, 174],
  [714, 198],
  [698, 228],
  [687, 259],
  [678, 292],
  [672, 325],
  [672, 358],
  [686, 389],
  [716, 402],
  [748, 394],
  [776, 374],
  [800, 351],
  [822, 326],
  [845, 301],
  [868, 276],
  [892, 252],
  [912, 226],
  [924, 194],
  [905, 170],
  [875, 183],
  [855, 210],
  [839, 240],
  [827, 271],
  [819, 304],
  [817, 337],
  [823, 371],
  [844, 396],
  [876, 401],
  [907, 388],
  [934, 368],
  [956, 342],
  [975, 314],
  [994, 286],
  [988, 299],
  [973, 329],
  [966, 362],
  [980, 392],
  [1010, 397],
  [1035, 375],
  [1055, 348],
  [1074, 319],
  [1094, 292],
  [1100, 291],
  [1085, 321],
  [1072, 353],
  [1081, 384],
  [1111, 394],
  [1138, 374],
  [1161, 349],
  [1179, 321],
  [1194, 290],
  [1218, 269],
  [1242, 290],
  [1233, 321],
  [1218, 352],
  [1207, 383],
  [1218, 366],
  [1233, 336],
  [1250, 307],
  [1271, 281],
  [1300, 267],
  [1326, 287],
  [1320, 320],
  [1316, 353],
  [1336, 341],
  [1353, 312],
  [1374, 285],
  [1401, 266],
  [1425, 284],
  [1429, 317],
  [1428, 351],
  [1442, 381],
  [1473, 377],
  [1502, 360],
  [1532, 344],
  [1559, 324],
  [1583, 301],
  [1606, 276],
  [1613, 287],
  [1600, 318],
  [1592, 351],
  [1599, 383],
  [1626, 399],
  [1659, 391],
  [1687, 373],
];
