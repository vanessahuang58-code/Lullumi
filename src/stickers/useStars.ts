import { useSuspense } from '@data-client/react';

import { getGoals, starsEarned } from '@/goals/goals';
import { getShop, spent } from '@/shop/shop';

import { getStickers } from './stickers';

/** The child's stars to spend: one for each full sticker page and those from goals, less the shop's. */
export function useStars(): number {
  const earned = starsEarned(useSuspense(getStickers), useSuspense(getGoals));
  return earned - spent(useSuspense(getShop).bought);
}
