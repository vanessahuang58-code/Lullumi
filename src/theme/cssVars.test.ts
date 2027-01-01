import { describe, expect, it } from '@jest/globals';
import { createTheme } from '@reactive/silk-core';

import { cssVariableTheme } from './cssVars';

describe('cssVariableTheme', () => {
  const light = createTheme({ colorScheme: 'light' });
  const dark = createTheme({ colorScheme: 'dark' });
  const { theme, css } = cssVariableTheme(light, dark, 'test', 'late');

  it('replaces colors that differ between schemes with variables', () => {
    expect(theme.semantic.color.surface).toBe('var(--test-color-surface)');
    expect(theme.semantic.color.tones.accent.solid).toBe('var(--test-color-tones-accent-solid)');
    expect(css).toContain(`--test-color-surface:${light.semantic.color.surface};`);
    expect(css).toMatch(
      new RegExp(
        `prefers-color-scheme: dark\\)\\{:root\\{.*--test-color-surface:${dark.semantic.color.surface};`,
      ),
    );
  });

  it('goes dark for a page that opens at night, whatever the scheme', () => {
    expect(css).toMatch(
      new RegExp(`:root\\.late\\{.*--test-color-surface:${dark.semantic.color.surface};`),
    );
  });

  it('keeps values that are the same in both schemes', () => {
    expect(theme.semantic.space).toBe(light.semantic.space);
    expect(theme.semantic.typography).toBe(light.semantic.typography);
  });
});
