import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/** The languages the app speaks, English first. Chinese is Mandarin, in simplified characters. */
export const languages = ['en', 'es', 'zh'] as const;
export type Language = (typeof languages)[number];

/** Each language by its own name, as a grown-up who reads it looks for it. */
export const languageNames: Readonly<Record<Language, string>> = {
  en: 'English',
  es: 'Español',
  zh: '中文',
};

const usualLanguage: Language = 'en';

/** The language a grown-up picked for the app and its books. One family per device for now. */
export class LanguageSetting extends Entity {
  readonly id = 'language';
  readonly language: Language = usualLanguage;

  static override key = 'LanguageSetting';

  /** Drops a saved language this version of the app doesn't speak. */
  static override process(input: Partial<LanguageSetting>): Partial<LanguageSetting> {
    const { language } = input;
    return {
      id: 'language',
      language: languages.includes(language as Language) ? language : usualLanguage,
    };
  }
}

const settingName = 'language';

function savedLanguage(): Language {
  return LanguageSetting.process({ ...loadSaved<{ language: Language }>(settingName) }).language!;
}

export const getLanguage = new Endpoint(
  async () => ({ id: 'language', language: savedLanguage() }),
  { schema: LanguageSetting, name: 'getLanguage' },
);

export const setLanguage = new Endpoint(
  async ({ language }: { language: Language }) => {
    save(settingName, { language });
    return { id: 'language', language };
  },
  { schema: LanguageSetting, name: 'setLanguage', sideEffect: true },
);
