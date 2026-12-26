import type { MadeStory } from '@/storyMaker/endpoints';
import type { Random } from '@/storyMaker/random';
import {
  ageGroups,
  readingLevels,
  type AgeGroup,
  type ReadingLevel,
  type StarterStory,
} from '@/stories/starter/types';

import type { Fact, Topic } from './types';

/** Fact pages in a true book, between its hello and its goodbye. */
export const factPages = 8;

/** How much of a page each version reads. */
type Depth = 'tiny' | 'core' | 'more';

const depths: Readonly<Record<AgeGroup, Readonly<Record<ReadingLevel, Depth>>>> = {
  '2-3': { simple: 'tiny', harder: 'tiny', challenging: 'core' },
  '4-5': { simple: 'core', harder: 'core', challenging: 'core' },
  '6-7': { simple: 'core', harder: 'more', challenging: 'more' },
  '8-9': { simple: 'more', harder: 'more', challenging: 'more' },
};

const artStyle =
  'Lullumi Storybook Galaxy: soft watercolour and ink, warm light, gentle rounded shapes. True to life: real animals and places look the way they really do.';

/**
 * Writes a true book: the wonders the child picked first, then others until
 * the pages are full. Every sentence that states something is a checked fact
 * from the library, word for word; nothing is made up here.
 */
export function writeTrueBook(
  topic: Topic,
  picked: readonly string[],
  random: Random,
): Pick<MadeStory, 'kind' | 'heard' | 'place'> & { readonly story: Omit<StarterStory, 'id'> } {
  const facts = pickFacts(topic, picked, random);
  const read = (depth: Depth): readonly string[] => {
    const form = depth === 'tiny' ? 'tiny' : 'core';
    return [
      topic.hello[form],
      ...facts.map((fact) => (depth === 'more' ? `${fact.core} ${fact.more}` : fact[form])),
      topic.goodbye[form],
    ];
  };
  const text = Object.fromEntries(
    ageGroups.map((age) => [
      age,
      Object.fromEntries(readingLevels.map((level) => [level, read(depths[age][level])])),
    ]),
  ) as StarterStory['text'];
  const sources = [...new Set(facts.map((fact) => fact.source.name))];
  return {
    story: {
      title: topic.title,
      mood: 'daytime',
      blurb: `A true book about ${topic.name.toLowerCase()} for {name}. Every fact comes from ${listed(sources)}.`,
      lesson: `Everything in this book is true. The facts come from ${listed(sources)}; the links are in For grown-ups.`,
      artStyle,
      scenes: read('core'),
      text,
      choices: [{ afterPage: 1 + factPages / 2, ...topic.play }],
    },
    kind: 'true',
    heard: [topic.name],
    place: topic.place,
  };
}

/** The book's facts: a wonder's stay together, and the picked ones come first, in the order picked. */
function pickFacts(topic: Topic, picked: readonly string[], random: Random): readonly Fact[] {
  const asked = picked.flatMap((id) => topic.wonders.filter((wonder) => wonder.id === id));
  const others = shuffled(
    topic.wonders.filter((wonder) => !picked.includes(wonder.id)),
    random,
  );
  return [...asked, ...others].flatMap((wonder) => wonder.facts).slice(0, factPages);
}

function shuffled<T>(items: readonly T[], random: Random): readonly T[] {
  return items
    .map((item) => [random.next(), item] as const)
    .sort(([a], [b]) => a - b)
    .map(([, item]) => item);
}

/** "NASA", "NASA and NOAA", "NASA, NOAA and the Smithsonian". */
function listed(names: readonly string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
