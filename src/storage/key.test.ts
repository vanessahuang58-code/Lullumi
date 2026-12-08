import { describe, expect, it } from '@jest/globals';

import { storageKey } from './key';

describe('storageKey', () => {
  it('prefixes keys with the app name', () => {
    expect(storageKey('stories', '')).toBe('lullumi:stories');
  });

  it('keeps a preview apart from the live app', () => {
    expect(storageKey('stories', '12')).toBe('lullumi:pr-12:stories');
  });
});
