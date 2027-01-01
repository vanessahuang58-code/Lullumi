import { describe, expect, it } from '@jest/globals';

import { artStyle, artStyles } from './catalog';
import { styleForStory } from './forStory';
import { ideaDna } from './recommend';
import { picturedStyles } from './samples';
import { score } from './score';

const story = { title: 'The Kite', bedtime: false, scenes: ['A kite flies over a hill.'] };
const pictured = new Set(picturedStyles.map(({ number }) => number));

describe('styleForStory', () => {
  it('only gives a look that families are shown', () => {
    for (const { number } of artStyles.filter((s) => !pictured.has(s.number))) {
      const seen = picturedStyles.slice(0, 40);
      expect(pictured).toContain(styleForStory(`idea ${number}`, story, undefined, [seen]));
    }
  });

  it('swaps a daytime pick for a calm night look when the story turns out to be for bedtime', () => {
    const bedtime = { ...story, bedtime: true };
    const suits = (number: number, made: typeof story) =>
      !!score(ideaDna('a kite', made), artStyle(number)!);
    const day = picturedStyles.find((s) => suits(s.number, story) && !suits(s.number, bedtime))!;
    expect(styleForStory('a kite', story, day.number)).toBe(day.number);
    const night = styleForStory('a kite', bedtime, day.number);
    expect(suits(night, bedtime)).toBe(true);
  });
});
