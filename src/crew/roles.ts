import type { mainIds } from './friends';

/** What each main friend is to the crew, in a few words. */
export const mainRoles: Readonly<Record<(typeof mainIds)[number], string>> = {
  lumi: 'The explorer',
  luna: 'The night guide',
  dream: 'The heart of the crew',
  nova: 'The scout',
};
