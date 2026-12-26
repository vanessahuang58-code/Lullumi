import { describe, expect, it } from '@jest/globals';

import { difficulty } from '@/reading/vocab';

import { pictureChoices, pictureRound, topics } from './categories';

/** The same "random" numbers every run, so tests don't flicker. */
function seeded(seed = 11) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

describe('topics', () => {
  it('gives every word a picture, and every topic enough words for a round', () => {
    for (const topic of topics) {
      expect(topic.words.length).toBeGreaterThanOrEqual(8);
      for (const { word, picture } of topic.words) {
        expect(word).toMatch(/^[a-z]+$/);
        expect(picture).toBeTruthy();
      }
      expect(new Set(topic.words.map((entry) => entry.word)).size).toBe(topic.words.length);
    }
  });
});

describe('pictureRound', () => {
  const animals = topics.find((topic) => topic.id === 'animals')!;

  it('puts the answer among choices that each have their own picture', () => {
    for (const topic of topics) {
      for (const question of pictureRound(topic, 3, new Set(), seeded())) {
        expect(question.choices).toHaveLength(pictureChoices);
        expect(question.choices).toContain(question.answer);
        const pictures = question.choices.map((choice) => choice.picture);
        expect(new Set(pictures).size).toBe(pictures.length);
      }
    }
  });

  it('asks easy animals at the bottom level and harder ones higher up', () => {
    const easy = pictureRound(animals, 0, new Set(), seeded());
    const hard = pictureRound(animals, 6, new Set(), seeded());
    const average = (round: typeof easy) =>
      round.reduce((sum, q) => sum + difficulty(q.answer.word), 0) / round.length;
    expect(average(hard)).toBeGreaterThan(average(easy) + 2);
  });
});
