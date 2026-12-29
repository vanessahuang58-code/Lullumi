// Every style's in-depth picture recipe, by style number (see 001-020.mjs for the fields).
import { recipes as r1 } from './001-020.mjs';
import { recipes as r2 } from './021-040.mjs';
import { recipes as r3 } from './041-060.mjs';
import { recipes as r4 } from './061-080.mjs';
import { recipes as r5 } from './081-100.mjs';
import { recipes as r6 } from './101-120.mjs';
import { recipes as r7 } from './121-140.mjs';
import { recipes as r8 } from './141-160.mjs';
import { recipes as r9 } from './161-185.mjs';
import { recipes as r10 } from './186-212.mjs';
import { recipes as r11 } from './228-232.mjs';
import { recipes as r12 } from './235-239.mjs';

import { craft as c1 } from './craft-021-080.mjs';
import { craft as c2 } from './craft-081-140.mjs';
import { craft as c3 } from './craft-141-212.mjs';

const base = {
  ...r1,
  ...r2,
  ...r3,
  ...r4,
  ...r5,
  ...r6,
  ...r7,
  ...r8,
  ...r9,
  ...r10,
  ...r11,
  ...r12,
};
const craft = { ...c1, ...c2, ...c3 };
// craft = hands-on "how it is made" notes (styles 1-20 carry them inside their own fields).
export const recipes = Object.fromEntries(
  Object.entries(base).map(([n, r]) => [n, craft[n] ? { ...r, craft: craft[n] } : r]),
);
