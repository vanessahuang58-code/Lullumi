import { describe, expect, it, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { policy, privacyEmail } from '@/privacy/policy';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Privacy } from './Privacy';

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Stack: { Screen: () => null },
}));

describe('Privacy', () => {
  it('shows every section and how to reach us', () => {
    render(
      <ThemeRoot>
        <Privacy />
      </ThemeRoot>,
    );
    for (const section of policy) expect(screen.getByText(section.title)).toBeTruthy();
    expect(screen.getAllByText(new RegExp(privacyEmail)).length).toBeGreaterThan(0);
  });

  it('has no blanks left to fill in', () => {
    expect(JSON.stringify(policy)).not.toMatch(/\[[A-Z]/);
  });
});
