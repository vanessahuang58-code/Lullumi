import { useSuspense } from '@data-client/react';

import { getMadeStories, type MadeStory } from '@/storyMaker/endpoints';
import { pictureOf } from '@/storyMaker/pictures';

import { shelfBlurb, type Story } from './catalog';
import { EmptyShelf } from './EmptyShelf';
import type { WakesAt } from './OwnShelves';
import { ShelfRow } from './ShelfRow';

/** The stories this family made, newest first. */
export function MadeShelf({ wakesAt }: { readonly wakesAt: WakesAt }) {
  const made = useSuspense(getMadeStories);
  return (
    <ShelfRow
      name="✨ Stories I Made"
      books={made.map((one) => ({
        story: onShelf(one),
        href: { pathname: '/make', params: { story: one.id } },
        wakesAt: wakesAt(one.story),
      }))}
      empty={<EmptyShelf icon="✨" text="Make your first story!" href="/make" />}
    />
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
