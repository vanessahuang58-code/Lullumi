import { useSuspense } from '@data-client/react';

import { getGoals } from '@/goals/goals';

import { getStickers, pageStars } from './stickers';

/** The child's stars: one for each full sticker page, and those from goals. */
export function useStars(): number {
  return pageStars(useSuspense(getStickers).stickers) + useSuspense(getGoals).stars;
}
