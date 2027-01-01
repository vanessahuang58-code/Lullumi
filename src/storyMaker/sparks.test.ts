import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { isNeverCast } from '@/safety/neverCast';
import { readDictionary } from '@/words/dictionary';
import words from '@/words/dictionaryData';

import { isFriendlyName } from './ideas';
import { decks } from './ingredients';
import { mixStory } from './mixer';
import { recipes } from './recipes';
import { allSparks, newSpark, sparkWords, type Spark } from './sparks';
import { storyText } from './storyText';
import { emptyNotebook, storyKinds } from './types';

const dictionary = readDictionary(words);
const make = (spark: Spark, idea: string, seed = 1) =>
  mixStory({ idea, spark, mood: 'daytime', grade: 'K', notebook: emptyNotebook, seed }, dictionary);
const unicorn: Spark = {
  premise: 'first-day',
  kind: 'teamwork',
  text: '',
  friend: { kind: 'unicorn', name: 'Pip' },
};
const told = (made: ReturnType<typeof make>) => made.story.text['4-5'].simple.join(' ');

describe('sparks', () => {
  it('each start a plot that exists, in three or four kind sentences', () => {
    for (const { kind, premise, words: text } of allSparks) {
      expect(recipes[kind].premises.map((p) => p.id)).toContain(premise);
      expect(findBlocked(text)).toEqual([]);
    }
    for (let i = 0; i < 300; i++) {
      const { text } = newSpark(undefined, []);
      expect(text).not.toMatch(/[{}]|undefined/);
      const sentences = text.match(/[.!?]+”?(?= [A-Z“]|$)/g)!.length;
      expect(sentences).toBeGreaterThanOrEqual(3);
      expect(sentences).toBeLessThanOrEqual(5);
    }
  });

  it('are cast only from the hand-checked lists', () => {
    const listed = new Set(
      Object.values(decks)
        .flat()
        .map((item) => item.text.toLowerCase()),
    );
    const { friends, ...lists } = sparkWords;
    for (const word of [...friends.map(({ kind }) => kind), ...Object.values(lists).flat()]) {
      expect([word, listed.has(word), isNeverCast(word)]).toEqual([word, true, false]);
    }
    const names = friends.map(({ name }) => name);
    expect(names.filter((name) => !isFriendlyName(name))).toEqual([]);
    expect(new Set(names).size).toBe(names.length);
  });

  it('come in the picked kind, and not twice while others are left', () => {
    for (const kind of storyKinds) {
      const seen: Spark[] = [];
      for (let i = 0; i < 6; i++) {
        const spark = newSpark(kind, seen);
        expect(spark.kind).toBe(kind);
        seen.push(spark);
      }
      const different = (values: readonly (string | undefined)[]) =>
        new Set(values.filter(Boolean)).size === values.filter(Boolean).length;
      expect(different(seen.map((s) => s.premise))).toBe(true);
      // Easy to tell apart side by side.
      expect(different(seen.map((s) => s.friend?.name))).toBe(true);
      expect(different(seen.map((s) => s.friend?.kind))).toBe(true);
      expect(newSpark(kind, seen).premise).not.toBe(seen.at(-1)?.premise);
    }
  });
});

describe('a story built on a spark', () => {
  it('tells the family’s details about its friend', () => {
    const made = make(unicorn, 'Oh, the unicorn is blue and has a red horn. She loves pancakes!');
    const text = told(made);
    expect(text).toContain('A blue unicorn named Pip with a red horn who loved pancakes');
    expect(text).toContain('“I love your red horn,”');
    expect(text).toContain('first day at work');
    expect(made.heard).toEqual(expect.arrayContaining(['blue', 'red', 'horn', 'pancakes']));
  });

  it('lets a friend they add come along, with what they bring', () => {
    const text = told(make(unicorn, 'A snail named Rosie comes too, on a skateboard at the beach'));
    expect(text).toMatch(/a snail named Rosie/i);
    expect(text).toContain('skateboard');
    expect(text).toMatch(/a unicorn named Pip/i);
  });

  it('tells every thing they add, also beside the starter’s own', () => {
    const spark: Spark = { ...unicorn, premise: 'heavy-load', thing: 'teapot' };
    const made = make(
      spark,
      'We bring an umbrella, a kite and a drum. She has a red dress, big wings and a hat. We eat pizza',
    );
    const text = told(made);
    for (const added of ['teapot', 'an umbrella', 'kite', 'drum', 'pizza'])
      expect(text).toContain(added);
    expect(text).toContain('with a red dress, big wings and a hat');
    expect(text).toContain('“I love your red dress, big wings and hat,”');
  });

  it('changes who it is about when they ask', () => {
    const text = told(make(unicorn, 'make it a green dragon with big wings'));
    expect(text).toMatch(/a green dragon named Pip with big wings/i);
    expect(text).not.toContain('unicorn');
  });

  it('names its friend as they say', () => {
    expect(told(make(unicorn, 'She is named Rosie'))).toMatch(/a unicorn named Rosie/i);
    expect(told(make(unicorn, 'her name is Rosie'))).toMatch(/a unicorn named Rosie/i);
  });

  it('finds a friend of its own for a mystery when they name none', () => {
    const spark: Spark = { premise: 'glowing-trail', kind: 'mystery', text: '' };
    expect(told(make(spark, ''))).not.toContain('new friend');
    expect(told(make(spark, 'He has big feet'))).toContain('with big feet');
  });

  it('hides the friend they invent for a mystery until it is found', () => {
    const made = make(
      { premise: 'missing-thing', kind: 'mystery', text: '', thing: 'teapot' },
      'It’s a fuzzy raccoon with big feet',
    );
    const pages = made.story.text['4-5'].simple;
    expect(pages.slice(0, 6).join(' ')).not.toContain('raccoon');
    expect(pages.join(' ')).toMatch(/fuzzy raccoon named \w+ with big feet/);
    expect(pages.join(' ')).toContain('teapot');
  });

  it('never tells a word it doesn’t know, whatever is added', () => {
    for (const { kind, premise } of allSparks) {
      const made = make(
        { ...unicorn, kind, premise },
        'The unicorn is stupid and has a gun. Her name is Poison. She hates blood',
      );
      const text = storyText(made.story).join(' ');
      expect(text).not.toMatch(/stupid|\bgun\b|poison|blood|undefined|\s{2}|\s[.,!?]/i);
      expect(text.replaceAll('{name}', '')).not.toMatch(/[{}]/);
    }
  });
});
