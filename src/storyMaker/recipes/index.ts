import type { StoryKind } from '../types';

import { bedtime } from './bedtime';
import { galaxy } from './galaxy';
import { mystery } from './mystery';
import { silly } from './silly';
import { teamwork } from './teamwork';
import type { Recipe } from './types';

export const recipes: Readonly<Record<StoryKind, Recipe>> = {
  silly,
  mystery,
  teamwork,
  galaxy,
  bedtime,
};

export * from './shared';
export * from './types';
