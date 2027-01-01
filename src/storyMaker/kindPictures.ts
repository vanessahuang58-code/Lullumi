import type { ImageProps } from 'expo-image';

import bedtime from '@/assets/story-kinds/bedtime.png';
import galaxy from '@/assets/story-kinds/galaxy.png';
import mystery from '@/assets/story-kinds/mystery.png';
import silly from '@/assets/story-kinds/silly.png';
import surprise from '@/assets/story-kinds/surprise.png';
import teamwork from '@/assets/story-kinds/teamwork.png';

import type { KindChoice } from './types';

/** The picture on each kind of story to pick, drawn by scripts/drawings/draw.mjs. */
export const kindPictures: Readonly<Record<KindChoice, ImageProps['source']>> = {
  silly,
  mystery,
  teamwork,
  galaxy,
  bedtime,
  surprise,
};
