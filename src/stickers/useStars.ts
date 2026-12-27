import { useSuspense } from '@data-client/react';

import { getGoals } from '@/goals/goals';
import { getShop, spent } from '@/shop/shop';

import { getStickers, pageStars } from './stickers';

/** The child's stars to spend: one for each full sticker page and those from goals, less the shop's. */
export function useStars(): number {
  const earned = pageStars(useSuspense(getStickers).stickers) + useSuspense(getGoals).stars;
  return earned - spent(useSuspense(getShop).bought);
}
