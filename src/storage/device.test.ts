import { afterEach, describe, expect, it, jest } from '@jest/globals';

import { forget, loadSaved, save } from './device';
import { storageKey } from './key';

describe('device storage', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    forget('list');
  });

  it('sees what another tab saved after this one did', () => {
    save('list', ['a']);
    localStorage.setItem(storageKey('list'), '["b","a"]');
    expect(loadSaved('list')).toEqual(['b', 'a']);
  });

  it('keeps a save the browser refused until the page closes', () => {
    save('list', ['a']);
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full');
    });
    save('list', ['b', 'a']);
    expect(loadSaved('list')).toEqual(['b', 'a']);
    jest.restoreAllMocks();
    save('list', ['c']);
    expect(localStorage.getItem(storageKey('list'))).toBe('["c"]');
    expect(loadSaved('list')).toEqual(['c']);
  });
});
