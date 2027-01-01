import { expect, it, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { Contact } from './Contact';

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

it('opens an email to us, and writes the address out', () => {
  render(
    <ThemeRoot>
      <Contact />
    </ThemeRoot>,
  );
  expect(screen.getByText('support@lullumi.app')).toBeTruthy();
  expect(screen.getByRole('link', { name: /Email us/ }).getAttribute('href')).toBe(
    'mailto:support@lullumi.app',
  );
});
