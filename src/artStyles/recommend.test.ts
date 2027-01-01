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

  it.each([
    ['a mermaid under the sea', 'ocean'],
    ['a robot in space', 'space'],
    ['a snowman at christmas', 'holiday'],
    ['a princess in a castle', 'castle'],
  ])('shows what %s is about', (idea, topic) => {
    const { top } = recommend(idea, artStyles);
    const suiting = top.filter((r) => r.style.profile.topics.includes(topic));
    expect(suiting.length).toBeGreaterThanOrEqual(5);
  });

  it('brings other looks each time, that still fit', () => {
    const seen: (typeof artStyles)[] = [];
    for (let time = 0; time < 4; time++) {
      const { top } = recommend('a dragon who bakes cookies', artStyles, { seen });
      expect(top).toHaveLength(recommendedCount);
      expect(top.every((r) => r.score >= minimumFit)).toBe(true);
      seen.unshift(top.map((r) => r.style));
    }
    const [now = [], before = []] = seen;
    expect(now.filter((s) => before.includes(s))).toEqual([]);
    expect(new Set(seen.flat()).size).toBeGreaterThan(3 * recommendedCount);
  });
});
