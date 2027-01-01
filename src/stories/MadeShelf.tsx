import { useSuspense } from '@data-client/react';

import { moodAt } from '@/modes/useMode';
import { getMadeStories, type MadeStory } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';

import { shelfBlurb, type Mood, type Story } from './catalog';
import { ShelfRow } from './ShelfRow';

/** The shelf a made story is kept on: by when it was made, or by its mood when that wasn't kept. */
const moodOf = ({ time, story }: MadeStory): Mood => (time ? moodAt[time] : story.mood);

/** The stories this family made, newest first, or only those of one mood. */
export function useMadeStories(mood?: Mood): readonly MadeStory[] {
  const made = useSuspense(getMadeStories);
  return mood ? made.filter((one) => moodOf(one) === mood) : made;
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

function onShelf(made: MadeStory): Story {
  const { title, scenes, blurb } = made.story;
  return {
    id: made.id,
    title,
    mood: moodOf(made),
    pages: scenes.length,
    cover: pictureOf(made),
    blurb: shelfBlurb(blurb),
  };
}
