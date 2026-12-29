import { describe, expect, it } from '@jest/globals';

import { artStyles } from './catalog';
import { minimumFit, recommend, recommendedCount } from './recommend';

describe('recommend', () => {
  it('picks a varied best 12 that fit well, best first, and keeps the rest for See more', () => {
    const { top, more } = recommend('a puppy and I find treasure at the beach', artStyles);
    expect(top).toHaveLength(recommendedCount);
    expect(top.every((r) => r.score >= minimumFit)).toBe(true);
    expect(top.map((r) => r.score)).toEqual(top.map((r) => r.score).sort((a, b) => b - a));
    const shown = [...top, ...more].map((r) => r.style.number);
    expect(new Set(shown).size).toBe(shown.length);
    // No more than half the picks from one group of looks.
    const groups = top.map((r) => r.style.group);
    for (const g of groups) expect(groups.filter((x) => x === g).length).toBeLessThanOrEqual(6);
  });

  it('shows only styles calm enough for a bedtime story', () => {
    const { top, more } = recommend('a dragon who is scared of the dark', artStyles, {
      bedtime: true,
    });
    expect(top.length).toBeGreaterThan(0);
    expect([...top, ...more].every((r) => r.style.when !== 'day')).toBe(true);
  });

  it('keeps a culture’s own styles for stories set there', () => {
    const tied = artStyles.filter((s) => s.profile.culture);
    expect(tied.length).toBeGreaterThan(0);
    const { top, more } = recommend('a pizza party on the moon', artStyles);
    const shown = new Set([...top, ...more].map((r) => r.style));
    expect(tied.some((s) => shown.has(s))).toBe(false);
  });

  it('never offers a style that is switched off', () => {
    expect(artStyles.some((s) => s.profile.off)).toBe(false);
    expect(artStyles.map((s) => s.number)).not.toContain(75);
  });

  it('offers the fairy tale looks for princess, Renaissance and magic forest ideas', () => {
    const names = (idea: string) => recommend(idea, artStyles).top.map((r) => r.style.name);
    expect(names('a princess in a tower')).toContain('Blossom Tower Pastel');
    expect(names('a renaissance painter')).toContain('Flower Crown Watercolour');
    expect(names('a kind witch in a mushroom cottage')).toContain('Candy Cottage Twilight');
    expect(names('a swan princess who dances')).toContain('Moonlit Swan Ballet');
  });
});
