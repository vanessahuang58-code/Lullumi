import { describe, expect, it } from '@jest/globals';

import { library } from '@/stories/library';

import listed from './bookTones.json';
import { toneOf } from './bookTones';

describe('toneOf', () => {
  it('has colors for every listed book, and gold for any other', () => {
    for (const story of Object.keys(listed)) expect(toneOf(story)).toBeDefined();
    expect(toneOf('a-story-a-child-made')).toBe(toneOf('another-one'));
  });

  it('gives mermaid books silver', () => {
    const mermaids = library.filter(({ title }) => title.includes('Mermaid'));
    expect(mermaids.length).toBeGreaterThan(0);
    for (const { id } of mermaids) expect(toneOf(id)).toBe(toneOf('mermaid-who-lost-her-voice'));
    expect(toneOf('mermaid-who-lost-her-voice')).not.toBe(toneOf('a-story-a-child-made'));
  });
});
