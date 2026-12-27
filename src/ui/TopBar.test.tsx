import { DataProvider } from '@data-client/react';
import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, render, screen } from '@testing-library/react';

import { forget, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { TopBar } from './TopBar';

type User = { email: string; user_metadata?: { consentedAt: string } };
let mockSession: { user: User } | null = null;
/** A parent who signed up and gave their OK to the privacy promise. */
const parent: User = {
  email: 'sam.lee@example.com',
  user_metadata: { consentedAt: '2026-12-27T00:00:00Z' },
};
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));

async function renderBar() {
  render(
    <DataProvider>
      <ThemeRoot>
        <TopBar scrolled={false} />
      </ThemeRoot>
    </DataProvider>,
  );
  // Who is signed in is read from the device first.
  await act(async () => {});
}

const meter = '0 of 10 stickers until your next star. Open my stickers';
const links = () =>
  screen.getAllByRole('link').map((link) => link.getAttribute('aria-label') ?? link.textContent);

describe('TopBar', () => {
  afterEach(() => {
    mockSession = null;
    forget('reader-settings');
  });

  it('shows a visitor only music and the way to an account', async () => {
    await renderBar();
    expect(links()).toEqual(['Log in', 'Sign up free']);
    expect(screen.getByRole('switch', { name: 'Music' })).toBeTruthy();
  });

  it('shows a family with an account its sticker meter, settings and child’s first name', async () => {
    mockSession = { user: parent };
    save('reader-settings', { name: 'Mia Rose' });
    await renderBar();
    expect(links()).toEqual([meter, 'Settings', 'Mia, my character']);
    expect(screen.queryByText(/@|example/)).toBeNull();
  });

  it('shows the email up to the @ until there is a name', async () => {
    mockSession = { user: parent };
    await renderBar();
    expect(links()).toEqual([meter, 'Settings', 'sam.lee, my character']);
  });

  it('asks a parent who came through Google without an OK to finish signing up', async () => {
    mockSession = { user: { email: parent.email } };
    await renderBar();
    expect(links()).toEqual([meter, 'Settings', 'Finish signing up']);
  });
});
