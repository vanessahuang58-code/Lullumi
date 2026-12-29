import { describe, expect, it } from '@jest/globals';

import { hardWords, newWords } from './words';

const pages = [
  'Mia found a lantern in the garden. “Hello,” said Tansy.',
  'The lantern was glowing. Goodnight, moon.',
  'Up we go!',
];
const said = (words: readonly { readonly say: string }[]) => words.map(({ say }) => say);

describe('hardWords', () => {
  it('picks a few on a page, never a name, and each word once in the book', () => {
    const [first, second, third] = hardWords(pages, 'Mia').map(said);
    expect(first).toEqual(['lantern', 'garden']);
    expect(second).not.toContain('lantern');
    expect(second!.length).toBeGreaterThan(0);
    expect(third).toEqual([]);
  });

  it('knows where each word is on its page', () => {
    expect(hardWords(pages, 'Mia')[0]!.map(({ at }) => at)).toEqual([3, 6]);
  });
});

describe('newWords', () => {
  it('teaches at most one word a page, each with a meaning, in reading order', () => {
    const fresh = newWords(pages, 'Mia');
    expect(fresh.every(({ base }) => base !== undefined)).toBe(true);
    const at = fresh.map(({ page }) => page);
    expect(at).toEqual([...new Set(at)].sort());
    expect(at.length).toBeGreaterThan(0);
  });
});
