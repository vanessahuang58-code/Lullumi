// Jest can't run the translations' `import()`. With `jest.mock('@/stories/translations')`, each one
// is read from its file directly instead.
import { jest } from '@jest/globals';

import type * as Translations from '..';
import type { StoryTranslation } from '../types';

const actual = jest.requireActual<typeof Translations>('..');

const read = (language: string, id: string) => async () =>
  jest.requireActual<{ default: StoryTranslation }>(`../${language}/${id}`);

export const translations: typeof actual.translations = {
  es: Object.fromEntries(Object.keys(actual.translations.es).map((id) => [id, read('es', id)])),
  zh: Object.fromEntries(Object.keys(actual.translations.zh).map((id) => [id, read('zh', id)])),
};

export const translationOf: typeof actual.translationOf = (id, language) =>
  language === 'en' ? undefined : translations[language][id];

export const { inLanguage } = actual;
