import { bees } from './topics/bees';
import { butterflies } from './topics/butterflies';
import { dinosaurs } from './topics/dinosaurs';
import { moon } from './topics/moon';
import { octopuses } from './topics/octopuses';
import { penguins } from './topics/penguins';
import { planets } from './topics/planets';
import { sharks } from './topics/sharks';
import { volcanoes } from './topics/volcanoes';
import { whales } from './topics/whales';
import type { Fact, Topic, Woven } from './types';

/**
 * Lullumi's own fact library. A person or an agent read each fact on its
 * source's page and kept the words that say so (`quotes`); the app never looks
 * anything up or makes anything up. `README.md` here says how to add a topic.
 */
export const topics: readonly Topic[] = [
  dinosaurs,
  sharks,
  whales,
  octopuses,
  penguins,
  bees,
  butterflies,
  moon,
  planets,
  volcanoes,
];

export const factsOf = (topic: Topic): readonly Fact[] =>
  topic.wonders.flatMap((wonder) => wonder.facts);

/** A fact as a made-up story can show it, by the fact's id. */
export interface WovenFact {
  readonly id: string;
  readonly line: Woven;
}

/** The facts that fit a made-up story, by its place's id and its new friend's kind. */
export function wovenFor(place: string, friend: string): readonly WovenFact[] {
  return topics.flatMap((topic) =>
    factsOf(topic).flatMap(({ id, woven }) => {
      if (!woven) return [];
      const fits =
        woven.when === 'friend'
          ? topic.friends?.test(friend)
          : woven.when.some((placeId) => place === `place:${placeId}`);
      return fits ? [{ id, line: woven }] : [];
    }),
  );
}
