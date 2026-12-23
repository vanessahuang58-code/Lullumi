import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { ageGroups, readingLevels } from '@/stories/starter/types';
import { readDictionary } from '@/words/dictionary';
import words from '@/words/dictionaryData';
import type { SchoolGrade } from '@/words/grades';

import { mixStory } from './mixer';
import { storyText } from './storyText';
import {
  emptyNotebook,
  storyKinds,
  writeInNotebook,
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
  'Tung Tung Tung Sahur and Tralalero Tralala',
  'brain rot creatures at the beach',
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
          made.push(make({ kind, idea, grade, mood, seed: seed++ }));
        }
      }
    }
  }

  it('makes a ten-page book in every version, with two questions', () => {
    for (const { story } of made) {
      for (const age of ageGroups) {
        for (const level of readingLevels) {
          expect(story.text[age][level]).toHaveLength(10);
        }
      }
      expect(story.scenes).toHaveLength(10);
      expect(story.choices?.map((c) => c.afterPage)).toEqual([2, 6]);
    }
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
      expect([story.entry.combo, new Set(intros).size]).toEqual([story.entry.combo, intros.length]);
      // A second trend character may be met along the way.
      const most = Math.max(1, story.trending?.length ?? 0);
      expect(intros.length).toBeGreaterThanOrEqual(1);
      expect(intros.length).toBeLessThanOrEqual(most);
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

describe('trend characters in a story', () => {
  const words = (made: MadeStory) => storyText(made.story).join(' ');

  it('stars the ones the child named', () => {
    const made = make({ idea: 'tung tung tung sahor meets tralalero', seed: 3 });
    expect(made.trending).toEqual(['drum', 'shark']);
    expect(words(made)).toMatch(/a wooden drum named Tung Tung Tung Sahur/i);
  });

  it('brings two when asked for brain rot creatures, and different ones next time', () => {
    let notebook: Notebook = emptyNotebook;
    const seen: string[] = [];
    for (let seed = 1; seed <= 5; seed++) {
      const made = make({ idea: 'I want brain rot creatures', notebook, seed });
      expect(made.trending).toHaveLength(2);
      seen.push(...made.trending!);
      notebook = writeInNotebook(notebook, made.entry);
    }
    expect(new Set(seen).size).toBe(10);
  });

  it('brings none unless asked', () => {
    expect(make({ idea: 'a dragon', seed: 4 }).trending).toBeUndefined();
  });

  it('calls a friend from the family’s picture a new friend, unless the idea says who it is', () => {
    expect(words(make({ idea: 'zorblax', pictured: true, seed: 5 }))).toMatch(
      /a new friend named/i,
    );
    expect(words(make({ idea: 'a dragon', pictured: true, seed: 5 }))).toMatch(/a dragon named/i);
  });
});
