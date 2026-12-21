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

export const recipes = { ...r1, ...r2, ...r3, ...r4, ...r5, ...r6, ...r7, ...r8, ...r9, ...r10 };
