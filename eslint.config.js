// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettier,
  {
    files: ['src/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...['Literal[regex.pattern=/\\(\\?<[=!]/]', 'TemplateElement[value.raw=/\\(\\?<[=!]/]'].map(
          (selector) => ({
            selector,
            message:
              'Safari before iOS 16.4 has no regex lookbehind: one stops the whole site there.',
          }),
        ),
      ],
    },
  },
  {
    ignores: [
      'dist/*',
      'vendor/*',
      '.expo/*',
      'test-results/*',
      'playwright-report/*',
      'public/name-listener/*',
    ],
  },
]);
