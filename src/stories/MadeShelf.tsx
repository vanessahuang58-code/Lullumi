import { useSuspense } from '@data-client/react';

import { getMadeStories, type MadeStory } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';

import { shelfBlurb, type Mood, type Story } from './catalog';
import { ShelfRow } from './ShelfRow';

/** The stories this family made, newest first, or only those of one mood. */
export function useMadeStories(mood?: Mood): readonly MadeStory[] {
  const made = useSuspense(getMadeStories);
  return mood ? made.filter(({ story }) => story.mood === mood) : made;
}

/** Their row; none until there is one. */
export function MadeShelf({ made }: { readonly made: readonly MadeStory[] }) {
  if (made.length === 0) return null;
  return (
    <ShelfRow
      name="✨ Stories You Made"
      books={made.map((one) => ({
        story: onShelf(one),
        href: { pathname: '/make', params: { story: one.id } },
      }))}
    />
  );
}

/** A made story as the shelves show books. */
export function onShelf(made: MadeStory): Story {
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
