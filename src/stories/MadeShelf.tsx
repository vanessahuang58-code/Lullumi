import { useSuspense } from '@data-client/react';

import { getMadeStories, type MadeStory } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';

import { shelfBlurb, type Mood, type Story } from './catalog';
import { ShelfRow } from './ShelfRow';
import { StoryCard } from './StoryCard';

/** The stories this family made, newest first, or only those of one mood; no row until there is one. */
export function MadeShelf({ mood }: { readonly mood?: Mood }) {
  const made = useSuspense(getMadeStories);
  const shown = mood ? made.filter(({ story }) => story.mood === mood) : made;
  if (shown.length === 0) return null;
  return (
    <ShelfRow name="✨ Stories You Made" count={shown.length}>
      {shown.map((one) => (
        <StoryCard
          key={one.id}
          story={onShelf(one)}
          href={{ pathname: '/make', params: { story: one.id } }}
        />
      ))}
    </ShelfRow>
  );
}

function onShelf(made: MadeStory): Story {
  const { title, mood, scenes, blurb } = made.story;
  return {
    id: made.id,
    title,
    mood,
    pages: scenes.length,
    cover: pictureOf(made),
    blurb: shelfBlurb(blurb),
  };
}
