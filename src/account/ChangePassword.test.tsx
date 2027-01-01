import { DataProvider } from '@data-client/react';
import { beforeEach, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { ChangePassword } from './ChangePassword';

const mockAuth = {
  getSession: jest.fn<() => Promise<unknown>>(),
  signInWithPassword: jest.fn<() => Promise<unknown>>(),
  updateUser: jest.fn<() => Promise<unknown>>(),
};

jest.mock('./config', () => ({
  supabaseUrl: 'https://example.supabase.co',
  supabasePublishableKey: 'sb_publishable_test',
}));
jest.mock('@supabase/supabase-js', () => ({ createClient: () => ({ auth: mockAuth }) }));

const user = { email: 'parent@example.com' };

beforeEach(() => {
  mockAuth.getSession.mockResolvedValue({ data: { session: { user } } });
  mockAuth.signInWithPassword.mockResolvedValue({ data: { user }, error: null });
  render(
    <DataProvider>
      <ThemeRoot>
        <ChangePassword onClose={() => {}} />
      </ThemeRoot>
    </DataProvider>,
  );
});

function type(label: string | RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function save() {
  fireEvent.click(screen.getByRole('button', { name: 'Save new password' }));
}

it('says what is missing before it sends anything', () => {
  save();
  expect(screen.getByTestId('password-problem').textContent).toContain('the password you have now');
  type('The password you have now', 'moonbeam');
  expect(screen.queryByTestId('password-problem')).toBeNull();
  type(/^New password/, 'abc');
  save();
  expect(screen.getByTestId('password-problem').textContent).toContain('at least');
  expect(mockAuth.signInWithPassword).not.toHaveBeenCalled();
});

it('says so when the new password is the old one, then when it is changed', async () => {
  mockAuth.updateUser.mockResolvedValueOnce({
    data: { user: null },
    error: { message: 'New password should be different', code: 'same_password' },
  });
  type('The password you have now', 'moonbeam');
  type(/^New password/, 'moonbeam');
  save();
  expect((await screen.findByTestId('password-problem')).textContent).toContain('pick a new one');

  mockAuth.updateUser.mockResolvedValueOnce({ data: { user }, error: null });
  type(/^New password/, 'starlight');
  save();
  expect(await screen.findByText('✓ Your password is changed.')).toBeTruthy();
});
