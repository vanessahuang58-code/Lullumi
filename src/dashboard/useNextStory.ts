import { useSuspense } from '@data-client/react';

import { galaxyStars, getStoriesRead } from '@/crew/storyGalaxy';

/** How far the child is in the Lumiverse, and the story that comes next, if one is painted. */
export function useNextStory() {
  const { read } = useSuspense(getStoriesRead);
  return {
    done: galaxyStars.filter(({ story }) => read.includes(story)).length,
    of: galaxyStars.length,
    next: galaxyStars.find(({ story, ready }) => ready && !read.includes(story)),
  };
}
