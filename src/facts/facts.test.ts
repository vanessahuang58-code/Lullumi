import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { ageGroups, readingLevels } from '@/stories/starter/types';
import { places } from '@/storyMaker/places';
import { seededRandom } from '@/storyMaker/random';
import { storyText } from '@/storyMaker/storyText';

import { factsOf, topics, wovenFor } from './library';
import { sourcesOf } from './sourcesOf';
import { topicIn } from './topicIn';
import { factPages, writeTrueBook } from './trueBook';

const facts = topics.flatMap(factsOf);

describe('the fact library', () => {
  it('names every fact once', () => {
    expect(new Set(facts.map((fact) => fact.id)).size).toBe(facts.length);
  });

  it('has a source page and its words behind every fact', () => {
    for (const { source, quotes } of facts) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(quotes.every((quote) => quote.length > 10)).toBe(true);
    }
  });

  it('hides facts only in places that stories go to, without teaching', () => {
    const known = new Set(places.map((place) => place.id.replace('place:', '')));
    for (const { woven } of facts) {
      if (!woven) continue;
      if (woven.when !== 'friend') {
        expect(woven.when.filter((place) => !known.has(place))).toEqual([]);
      }
      expect(`${woven.tiny} ${woven.core}`).not.toMatch(
        /did you know|fun fact|in real life|scientists/i,
      );
    }
  });

  it('finds the facts for a friend or a place, and none elsewhere', () => {
    const ids = (place: string, friend: string) =>
      wovenFor(`place:${place}`, friend).map(({ id }) => id);
    expect(ids('town-square', 'octopus')).toContain('octopuses:hearts');
    expect(ids('dino-valley', 'robot')).toContain('dinosaurs:triceratops');
    expect(ids('town-square', 'robot')).toEqual([]);
  });
});

it('names each source page apart from the others', () => {
  for (const topic of topics) {
    const labels = sourcesOf(topic).map(({ label }) => label);
    expect(new Set(labels).size).toBe(labels.length);
  }
});

describe('topicIn', () => {
  it.each([
    ['why do SHARKS have so many teeth?', 'sharks'],
    ['a butterfly', 'butterflies'],
    ['T-Rex!', 'dinosaurs'],
    ['octopuses and the moon', 'octopuses'],
    ['the moon and octopuses', 'moon'],
  ])('hears the topic in "%s"', (said, id) => {
    expect(topicIn(said, topics)?.id).toBe(id);
  });

  it.each(['', 'trains', 'mooning about'])('hears none in "%s"', (said) => {
    expect(topicIn(said, topics)).toBeUndefined();
  });
});

describe('a true book', () => {
  it.each(topics.map((topic) => [topic.id, topic] as const))(
    'about %s is full, kind and only says what the library says',
    (_, topic) => {
      const { story } = writeTrueBook(topic, [], seededRandom(1));
      for (const age of ageGroups) {
        for (const level of readingLevels) {
          expect(story.text[age][level]).toHaveLength(factPages + 2);
        }
      }
      const cores = new Set(factsOf(topic).map((fact) => fact.core));
      expect(story.scenes.slice(1, -1).every((page) => cores.has(page))).toBe(true);
      expect(findBlocked(storyText(story).join(' '))).toEqual([]);
      expect(storyText(story).join(' ')).not.toMatch(/\{(?!name\})/);
    },
  );

  it('starts with what the child asked, in the order they asked', () => {
    const topic = topics.find((one) => one.id === 'sharks')!;
    const [first, , , last] = topic.wonders;
    const { story } = writeTrueBook(topic, [last.id, first.id], seededRandom(1));
    expect(story.scenes[1]).toBe(last.facts[0].core);
    expect(story.scenes[1 + last.facts.length]).toBe(first.facts[0].core);
  });
});
