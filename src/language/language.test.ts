import { describe, expect, it } from '@jest/globals';

import { LanguageSetting } from './language';

describe('LanguageSetting', () => {
  it('goes back to English when what is saved isn’t a language the app speaks', () => {
    expect(LanguageSetting.process({})).toEqual({ id: 'language', language: 'en' });
    expect(LanguageSetting.process({ language: 'fr' } as object)).toEqual({
      id: 'language',
      language: 'en',
    });
    expect(LanguageSetting.process({ language: 'zh' })).toEqual({ id: 'language', language: 'zh' });
  });
});
