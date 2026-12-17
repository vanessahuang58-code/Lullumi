import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';

import { places } from '../places';
import { storyText } from '../storyText';
import { fill, Mentions, type Cast, type Mention } from '../template';

import { recipes } from './index';
import * as shared from './shared';

const someone = (name: string, kind: string): Mention => ({
  first: `a ${kind} named ${name}`,
  later: name,
  kind,
});

/** A cast with every slot filled, so any template can be written out. */
const cast: Cast = {
  buddy: someone('Lumi', 'fox'),
  pal: someone('Nova', 'cat'),
  friend: someone('Pip', 'narwhal'),
  thing: someone('Key', 'golden key'),
  toy: someone('Top', 'spinning top'),
  helper: someone('Sam', 'baker'),
  ride: someone('Zip', 'red wagon'),
  instrument: someone('Bo', 'drum'),
  food: 'pancakes',
  place: { at: 'at a coral reef', see: 'shells', hear: 'waves', smell: 'salt', food: 'kelp' },
  sound: 'splash',
  game: 'tag',
  plant: 'sea grass',
  weather: 'The sun was warm.',
  feeling: 'happy',
  worry: 'worried',
  problem: 'the moon was stuck',
  goal: 'free the moon',
  fixed: 'the moon was free',
};

/** Every hand-written line in every recipe and shared list, with its slots still in. */
const templates = storyText({ recipes, shared }).filter((text) => text.includes('{'));

describe('the hand-written story parts', () => {
  it('only use slots the story mixer can fill', () => {
    // About 410 today: a guard that the walk finds the lists at all.
    expect(templates.length).toBeGreaterThan(400);
    for (const template of templates) {
      expect(() => fill(template, cast, Mentions.everyoneMet())).not.toThrow();
    }
  });

  it('never use a blocked word, and nor do the places', () => {
    for (const text of storyText({ recipes, shared, places })) {
      expect([text, findBlocked(text.replace(/\{[^}]*\}/g, ''))]).toEqual([text, []]);
    }
  });
});
