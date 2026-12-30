import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { ageGroups, readingLevels } from '@/stories/starter/types';
import { readDictionary } from '@/words/dictionary';
import words from '@/words/dictionaryData';
import { schoolGrades, type SchoolGrade } from '@/words/grades';

import { pagesFor } from './bookPages';
import { mixStory, skeletonOfCombo, skeletonsFor } from './mixer';
import { recipes } from './recipes';
import { scenes } from './scenes';
import { quirks, shapeSuits, twists, twistSuits } from './skeletons';
import { storyText } from './storyText';
import {
  bookLengths,
  emptyNotebook,
  storyKinds,
  writeInNotebook,
  type BookLength,
  type MadeStory,
  type Notebook,
  type StoryKind,
  type StoryRequest,
} from './types';

const dictionary = readDictionary(words);

const ideas = [
  '',
  'a dragon named Sparkle who loves pancakes',
  'an axolotl and lasagna at the beach',
  'my teddy bear can’t sleep',
  'a rocket ride to the moon with a robot',
  'a narwhal who can sing',
  'a lost kitten in the snow',
  'a stupid monster with a gun',
];
const grades: readonly SchoolGrade[] = ['pre', 'K', '2', '5'];

function make(request: Partial<StoryRequest> & { seed: number }): MadeStory {
  return mixStory(
    { idea: '', mood: 'daytime', grade: 'K', notebook: emptyNotebook, ...request },
    dictionary,
  );
}

describe('the Story mixer', () => {
  // Many stories of every kind, mood, grade and idea, checked as a reader would see them.
  const made: MadeStory[] = [];
  let seed = 1;
  for (const kind of storyKinds) {
    for (const idea of ideas) {
      for (const grade of grades) {
        for (const mood of ['daytime', 'bedtime'] as const) {
          const length = bookLengths[seed % bookLengths.length]!;
          made.push(make({ kind, idea, grade, mood, length, seed: seed++ }));
        }
      }
    }
  }

  it('keeps every detail of a whale who loves blueberry pancakes and a tiny red bus', () => {
    const idea = 'A sleepy whale who loves blueberry pancakes and a tiny red bus';
    for (const kind of storyKinds) {
      for (let seed = 1; seed < 25; seed++) {
        const text = make({ kind, idea, seed }).story.text['4-5'].simple.join(' ');
        expect(text).toContain('tiny red bus');
        expect(text).toContain('blueberry pancakes');
        expect(text).toMatch(/a sleepy whale named/i);
        expect(text).not.toMatch(/who loved blueberry pancakes, who/);
      }
    }
  });

  it('keeps a thing’s color where the plot makes it grow, and leaves its size to the plot', () => {
    const spark = { premise: 'giant-thing', kind: 'silly' as const, text: '' };
    const { story } = make({ idea: 'a tiny red kite', spark, seed: 4 });
    const text = story.text['4-5'].simple.join(' ');
    expect(text).toContain('a red kite on the path');
  });

  it('makes a ten-page book with two questions when no length is picked', () => {
    for (const kind of storyKinds) {
      const { story } = make({ kind, seed: 3 });
      expect(story.scenes).toHaveLength(10);
      expect(story.choices?.map((c) => c.afterPage)).toEqual([2, 6]);
    }
  });

  it('slips a true thing into a story that has a fit for it, once, then rests it', () => {
    const facts = (story: MadeStory) => story.entry.keys.filter((key) => key.startsWith('fact:'));
    const octopus = { kind: 'silly', idea: 'an octopus named Inky' } as const;
    let notebook = emptyNotebook;
    const seen: string[] = [];
    for (let i = 0; i < 4; i++) {
      const story = make({ ...octopus, notebook, seed: i });
      expect(facts(story)).toHaveLength(1);
      seen.push(...facts(story));
      notebook = writeInNotebook(notebook, story.entry);
    }
    expect(new Set(seen).size).toBe(4);
    expect(facts(make({ ...octopus, idea: 'a robot named Bolt at the farm', seed: 1 }))).toEqual(
      [],
    );
  });

  /** Two ideas and every grade, which together reach every number of pages a length allows. */
  const pagesOf = (length: BookLength) =>
    schoolGrades.flatMap((grade) =>
      ['', 'a shy blue dragon named Sparkle with a red kite who bakes pancakes at the beach'].map(
        (idea) => ({ grade, idea, length, pages: pagesFor(length, idea, grade) }),
      ),
    );

  it('makes every version as long as its pages, whatever the kind', () => {
    const lengths = bookLengths.map((length) => {
      const all = pagesOf(length);
      for (const { pages, ...request } of all) {
        for (const kind of storyKinds) {
          const { story } = make({ kind, ...request, seed: 11 });
          expect(story.scenes).toHaveLength(pages);
          for (const age of ageGroups) {
            for (const level of readingLevels) {
              expect(story.text[age][level]).toHaveLength(pages);
              expect(story.text[age][level].every((page) => page.trim())).toBe(true);
            }
          }
          // The questions come in order, with story left after the last.
          const asks = story.choices!.map((c) => c.afterPage);
          expect(asks).toEqual([...new Set(asks)].toSorted((a, b) => a - b));
          expect(asks.at(-1)).toBeLessThan(pages - 1);
        }
      }
      return [...new Set(all.map(({ pages }) => pages))].toSorted((a, b) => a - b);
    });
    expect(lengths).toEqual([
      [8, 9, 10],
      [10, 11, 12, 13, 14],
      [14, 15, 16, 17, 18],
    ]);
  });

  it('asks more in a longer book', () => {
    const asks = (length: BookLength, grade: SchoolGrade) =>
      make({ kind: 'silly', length, grade, seed: 5 }).story.choices?.map((c) => c.afterPage);
    expect(asks('short', 'pre')).toEqual([2, 4]);
    expect(asks('medium', '3')).toEqual([2, 6]);
    expect(asks('medium', '5')).toEqual([2, 8]);
    expect(asks('long', '5')).toEqual([2, 8, 12]);
  });

  it('tells more in a long book, saying no page twice', () => {
    for (let s = 0; s < 60; s++) {
      const kind = storyKinds[s % 5]!;
      const { story, entry } = make({ kind, length: 'long', grade: '5', seed: 400 + s });
      expect(entry.keys.filter((k) => k.startsWith('scene:'))).toHaveLength(3);
      const pages = story.text['4-5'].simple;
      expect(new Set(pages).size).toBe(pages.length);
    }
  });

  it('keeps a long book’s small adventures where the story is', () => {
    const ids = (kind: StoryKind, idea = '') =>
      Array.from({ length: 30 }, (_, s) =>
        make({ kind, idea, length: 'long', seed: 900 + s }),
      ).flatMap(({ entry }) =>
        entry.keys.filter((k) => k.startsWith('scene:')).map((k) => k.slice('scene:'.length)),
      );
    const where = (id: string) => scenes.find((scene) => scene.id === id)!.where;
    expect(ids('galaxy').map(where)).not.toContain('outdoors');
    expect(ids('galaxy').map(where)).not.toContain('cozy');
    expect(ids('bedtime').map(where)).not.toContain('outdoors');
    for (const kind of ['silly', 'teamwork', 'mystery'] as const) {
      expect(ids(kind).map(where)).not.toContain('cozy');
      // A place in space has space adventures, whatever the kind.
      const inSpace = ids(kind, 'a cat on the rings of saturn').map(where);
      expect(inSpace).toContain('space');
      expect(inSpace).not.toContain('outdoors');
    }
  });

  it('names only plots there are in what a small adventure would contradict', () => {
    const plots = storyKinds.flatMap((kind) => recipes[kind].premises.map((p) => p.id));
    for (const { notWith = [] } of scenes)
      expect(plots).toEqual(expect.arrayContaining([...notWith]));
  });

  it('has four small adventures left for every plot, at night too', () => {
    for (const kind of storyKinds) {
      for (const premise of recipes[kind].premises) {
        const spark = { premise: premise.id, kind, text: '' };
        const idea = 'shy blue sparkly fluffy funny kind clever gentle';
        const { entry } = make({
          ...{ kind, spark, idea, mood: 'bedtime', length: 'long', grade: '5', seed: 31 },
        });
        const told = entry.keys.filter((k) => k.startsWith('scene:'));
        expect(new Set(told).size).toBe(4);
      }
    }
  });

  it('uses no blocked word in any small adventure', () => {
    for (const { lines } of scenes) {
      for (const { tiny, core } of lines) expect(findBlocked(`${tiny} ${core}`)).toEqual([]);
    }
  });

  it('gives what the family added its own part of a long book', () => {
    const { story } = make({
      idea: 'a dragon with a tuba',
      kind: 'galaxy',
      length: 'long',
      seed: 21,
    });
    expect(story.text['4-5'].simple.join(' ')).toMatch(/took out a tuba and played/);
  });

  it('fills every slot, and leaves only the child’s name for the reader', () => {
    for (const story of made) {
      for (const text of storyText(story.story)) {
        expect(text.replaceAll('{name}', '')).not.toMatch(/[{}]/);
        expect(text).not.toMatch(/\s{2,}|\s[.,!?]|\bundefined\b/);
      }
    }
  });

  it('never uses a blocked word, even when the idea had one', () => {
    for (const story of made) {
      for (const text of storyText(story.story)) {
        expect(findBlocked(text.replaceAll('{name}', 'Mia'))).toEqual([]);
      }
    }
  });

  it('names each friend in full once, and never as "named Pip’s"', () => {
    for (const story of made) {
      for (const text of story.story.text['6-7'].harder) {
        expect(text).not.toMatch(/named \S+’s/);
      }
      const pages = story.story.text['6-7'].harder.join(' ');
      const intros = pages.match(/ named [A-Z]\w+/g) ?? [];
      // A mystery finds someone besides the friend the family's idea named.
      const friends = story.kind === 'mystery' && pages.includes('had come along') ? 2 : 1;
      expect([story.entry.combo, intros.length]).toEqual([story.entry.combo, friends]);
    }
  });

  it('writes longer pages for older readers', () => {
    for (const { story } of made.slice(0, 40)) {
      const length = (age: (typeof ageGroups)[number], level: (typeof readingLevels)[number]) =>
        story.text[age][level].join(' ').length;
      expect(length('2-3', 'simple')).toBeLessThan(length('4-5', 'simple'));
      expect(length('4-5', 'simple')).toBeLessThan(length('8-9', 'challenging'));
    }
  });

  it('uses the idea’s friend, name and food', () => {
    const story = make({
      idea: 'a dragon named Sparkle who loves pancakes',
      kind: 'silly',
      seed: 7,
    });
    const pages = story.story.text['4-5'].simple.join(' ');
    expect(pages).toMatch(/a dragon named Sparkle who loved pancakes/i);
    expect(story.heard).toEqual(expect.arrayContaining(['dragon', 'Sparkle', 'pancakes']));
  });

  it('says many things as many: "the pancakes were", never "the pancakes was"', () => {
    let saidMany = 0;
    for (const kind of ['silly', 'mystery', 'teamwork'] as const) {
      for (let s = 0; s < 40; s++) {
        const story = make({ idea: 'a dragon who loves pancakes', kind, seed: 1200 + s });
        const text = storyText(story.story).join(' ');
        if (/the pancakes (were|are)\b|pancakes everywhere/i.test(text)) saidMany++;
        // "a dragon who loved pancakes was walking" is fine: the dragon was walking.
        expect(text.match(/the pancakes (was|is)\b|much pancakes/i)).toBeNull();
      }
    }
    // The lines that say it come up, so the check above means something.
    expect(saidMany).toBeGreaterThan(0);
  });

  it('says a list thing like mittens as many, and a compass as one', () => {
    const said = { mittens: 0, compass: 0 };
    for (const kind of ['silly', 'mystery', 'teamwork'] as const) {
      for (let s = 0; s < 40; s++) {
        for (const thing of ['mittens', 'compass'] as const) {
          const story = make({
            idea: `a bunny who finds ${thing === 'compass' ? 'a compass' : 'mittens'}`,
            kind,
            seed: 1400 + s,
          });
          const text = storyText(story.story).join(' ');
          if (thing === 'mittens') {
            if (/the mittens (were|are)\b/i.test(text)) said.mittens++;
            expect(text.match(/the mittens (was|is)\b/i)).toBeNull();
          } else {
            if (/the compass (was|is)\b/i.test(text)) said.compass++;
            expect(text.match(/the compass (were|are)\b/i)).toBeNull();
          }
        }
      }
    }
    expect(said.mittens).toBeGreaterThan(0);
    expect(said.compass).toBeGreaterThan(0);
  });

  it('says it heard only words the story uses, as whole words', () => {
    for (let s = 0; s < 20; s++) {
      const story = make({ idea: 'a bunny and an ant with a kite and a drum', seed: 900 + s });
      // Padded, so each heard phrase must stand whole: " magnetic tiles " or " zebra's ".
      const said = ` ${storyText(story.story)
        .join(' ')
        .toLowerCase()
        .replace(/[^a-z'’]+/g, ' ')} `;
      for (const word of story.heard) {
        const phrase = word.toLowerCase();
        expect(
          [` ${phrase} `, ` ${phrase}'s `, ` ${phrase}’s `].some((p) => said.includes(p)),
        ).toBe(true);
      }
    }
    const zebra = make({ idea: "a Grevy's zebra", seed: 3 });
    expect(zebra.heard.map((w) => w.toLowerCase())).toContain("grevy's zebra");
  });

  it('meets ocean friends only by the water', () => {
    for (let s = 0; s < 30; s++) {
      const story = make({ idea: 'a narwhal', kind: 'teamwork', seed: 500 + s });
      expect(story.story.text['4-5'].simple[0]).toMatch(
        /sea|tide|kelp|ship|beach|iceberg|reef|harbo|lighthouse|ferry|submarine|island|underwater/i,
      );
      // Its pictures show the sea too.
      expect(story.place).toBe('ocean');
    }
  });

  it('makes a bedtime story calm, ending with goodnight', () => {
    for (let s = 0; s < 20; s++) {
      const { story } = make({ kind: 'bedtime', seed: 900 + s });
      expect(story.mood).toBe('bedtime');
      expect(story.text['4-5'].simple[9]).toMatch(/Goodnight\.$/);
    }
  });

  it('picks the kind from the idea when the family didn’t pick one', () => {
    expect(make({ idea: 'a rocket to the stars', seed: 3 }).kind).toBe('galaxy');
    expect(make({ idea: 'a sleepy bunny at bedtime', seed: 3 }).kind).toBe('bedtime');
  });

  it('makes the same story from the same seed, and different ones from others', () => {
    expect(make({ seed: 42 }).story).toEqual(make({ seed: 42 }).story);
    const titles = new Set(
      Array.from({ length: 40 }, (_, i) => make({ seed: i }).story.text['4-5'].simple.join()),
    );
    expect(titles.size).toBe(40);
  });

  /** Makes `count` stories in a row for one child, keeping the notebook like the app does. */
  function childStories(kind: StoryKind | undefined, count: number, idea = ''): MadeStory[] {
    let notebook: Notebook = emptyNotebook;
    const out: MadeStory[] = [];
    for (let i = 0; i < count; i++) {
      const story = make({ kind, idea, notebook, seed: 10_000 + i * 31 });
      notebook = writeInNotebook(notebook, story.entry);
      out.push(story);
    }
    return out;
  }

  /** The nouns, places and story parts a story used; names of mascots repeat on purpose. */
  const resting = (story: MadeStory) => story.entry.keys;

  it('brings a plot back only once most of the others have had a turn', () => {
    for (const kind of storyKinds) {
      const plots = childStories(kind, 60).map((story) =>
        story.entry.keys.find((key) => key.startsWith(`${kind}/`))!,
      );
      const kinds = new Set(plots).size;
      expect(kinds).toBeGreaterThan(4);
      for (let i = 1; i < plots.length; i++) {
        // A plot comes back only as one of the two heard longest ago.
        const since = plots.slice(Math.max(0, i - (kinds - 2)), i);
        expect(since).not.toContain(plots[i]);
      }
    }
  });

  it('rests every noun, place and story part for 10 stories', () => {
    for (const kind of [...storyKinds, undefined]) {
      const stories = childStories(kind, 40);
      for (let i = 0; i < stories.length; i++) {
        const recent = new Set(stories.slice(Math.max(0, i - 10), i).flatMap(resting));
        // Story parts with fewer than 11 choices can't all rest: only ingredients must.
        const repeats = resting(stories[i]!).filter(
          (key) =>
            recent.has(key) &&
            /^(friend|name|food|thing|toy|helper|ride|instrument|plant|game|sound|place):/.test(
              key,
            ),
        );
        expect(repeats).toEqual([]);
      }
    }
  });

  it('gives a child a new story skeleton every time, and rests its shape and twist', () => {
    for (const kind of storyKinds) {
      const stories = childStories(kind, 40);
      const ids = stories.map((s) => skeletonOfCombo(s.entry.combo));
      expect(new Set(ids).size).toBe(ids.length);
      // A twist rests for 10 stories. A plot that only a few shapes truly fit (a calm
      // bedtime plot most of all) may bring a shape back sooner, with a new twist, but in
      // fewer than one story in three. (Mystery and teamwork skip out-of-this-world twists,
      // and twists that need weather or building go only to plots that have them, so those
      // kinds have fewer skeletons to rest between.)
      let shapeRepeats = 0;
      for (let i = 0; i < stories.length; i++) {
        const recent = new Set(stories.slice(Math.max(0, i - 10), i).flatMap(resting));
        const repeats = resting(stories[i]!).filter((key) => recent.has(key));
        expect(repeats.filter((key) => key.startsWith('twist:'))).toEqual([]);
        shapeRepeats += repeats.filter((key) => key.startsWith('shape:')).length;
      }
      expect([kind, shapeRepeats <= 12]).toEqual([kind, true]);
    }
  });

  it('has skeletons that suit every plot, by day and at night', () => {
    for (const recipe of Object.values(recipes)) {
      for (const premise of recipe.premises) {
        for (const night of [false, true]) {
          const suiting = skeletonsFor(recipe.kind, night).filter(
            (s) => twistSuits(s.twist, premise.troubles) && shapeSuits(s.shape, premise.troubles),
          );
          expect([premise.id, night, suiting.length >= 5]).toEqual([premise.id, night, true]);
        }
      }
    }
  });

  it('keeps mysteries and teamwork down to earth, with no out-of-this-world twists', () => {
    for (const kind of ['mystery', 'teamwork'] as const) {
      for (const night of [false, true]) {
        const cosmic = skeletonsFor(kind, night).filter((s) => s.twist.wildness === 'cosmic');
        expect([kind, night, cosmic.length]).toEqual([kind, night, 0]);
      }
    }
  });

  it('settles a twist’s own muddle on page 9', () => {
    let settled = 0;
    for (const kind of storyKinds) {
      for (const story of childStories(kind, 40)) {
        const twistId = skeletonOfCombo(story.entry.combo).split('--')[1];
        const settles = twists.find((t) => t.id === twistId)?.settles;
        if (!settles) continue;
        settled++;
        expect(story.story.text['6-7'].harder[8]).toContain(settles.core);
      }
    }
    expect(settled).toBeGreaterThan(0);
  });

  it('hides who a mystery is about until the discovery on page 7', () => {
    for (let s = 0; s < 40; s++) {
      const idea = 'a snail named Sue and a dragon named Sparkle';
      const { story } = make({ idea, kind: 'mystery', seed: 1600 + s });
      for (const age of ageGroups) {
        for (const level of readingLevels) {
          const pages = story.text[age][level];
          // The friend the idea is about helps look from page 1; the other one is found.
          expect(pages[0]).toContain('Sue');
          expect(pages.slice(0, 6).join(' ')).not.toContain('Sparkle');
          expect(pages.slice(6).join(' ')).toContain('Sparkle');
        }
      }
    }
  });

  it('tells of both friends a family asks for, from the start, in every kind and length', () => {
    const idea = 'A shy bear and a snail who build a boat to reach the moon';
    for (const kind of storyKinds) {
      for (const length of bookLengths) {
        for (let seed = 1; seed < 15; seed++) {
          const made = make({ idea, kind, length, seed });
          const pages = made.story.text['4-5'].simple;
          expect(pages.slice(0, 4).join(' ')).toMatch(/a shy bear named/i);
          const [, snail] = pages.join(' ').match(/a snail named (\w+)/i) ?? [];
          expect(snail).toBeDefined();
          // Met again near the end, not only named once.
          expect(pages.slice(-4).join(' ')).toContain(snail);
          const shy = pages.join(' ').match(/a shy bear named (\w+)/i)?.[1];
          expect(pages.join(' ')).toContain(`my favorite shy friend,” {name} told ${shy}`);
          expect(pages.join(' ')).toMatch(/\bboat\b/);
          expect(made.heard).toEqual(expect.arrayContaining(['bear', 'snail', 'boat', 'moon']));
        }
      }
    }
  });

  it('tells only calm twists and quirks at bedtime', () => {
    const calm = new Set([
      ...twists.filter((t) => t.calm).map((t) => `twist:${t.id}`),
      ...quirks.filter((q) => q.calm).map((q) => `quirk:${q.id}`),
    ]);
    for (const story of made.filter((m) => m.story.mood === 'bedtime')) {
      for (const key of story.entry.keys.filter((k) => /^(twist|quirk):/.test(k))) {
        expect([key, calm.has(key)]).toEqual([key, true]);
      }
    }
  });

  it('never makes the same story shape twice for a child', () => {
    for (const kind of storyKinds) {
      const combos = childStories(kind, 150).map((s) => s.entry.combo);
      expect(new Set(combos).size).toBe(combos.length);
    }
  });

  it('brings back a word the child asks for, every time', () => {
    for (const story of childStories('silly', 12, 'a dragon who loves pancakes')) {
      expect(story.story.text['4-5'].simple.join(' ')).toMatch(/a dragon named/i);
      expect(story.entry.keys).toContain('food:pancakes');
    }
  });
});
