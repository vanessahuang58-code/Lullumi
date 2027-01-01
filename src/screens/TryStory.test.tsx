import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import type { ComponentProps } from 'react';

import { accounts } from '@/account/accounts';
import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { TryStory } from './TryStory';

let mockSession: { user: { email: string } } | null = null;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));
const signedIn = { user: { email: 'parent@example.com' } };

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

// Gone as soon as it closes: jsdom never ends the fade that would take it away.
jest.mock('@/account/AccountDialog', () => {
  const { AccountDialog } =
    jest.requireActual<typeof import('@/account/AccountDialog')>('@/account/AccountDialog');
  return {
    AccountDialog: (props: ComponentProps<typeof AccountDialog>) =>
      props.open ? <AccountDialog {...props} /> : null,
  };
});

function press(name: string | RegExp) {
  fireEvent.click(screen.getByRole('button', { name }));
}

async function open(name = 'Amara') {
  render(
    <DataProvider>
      <ThemeRoot>
        <TryStory />
      </ThemeRoot>
    </DataProvider>,
  );
  fireEvent.change(screen.getByLabelText('Child’s first name'), { target: { value: name } });
  // Who is signed in is read from the device first.
  await act(async () => {});
}

it('starts with the name a grown-up gave in setup', async () => {
  save('reader-settings', { name: 'Theo' });
  render(
    <DataProvider>
      <ThemeRoot>
        <TryStory />
      </ThemeRoot>
    </DataProvider>,
  );
  expect(await screen.findByDisplayValue('Theo')).toBeTruthy();
  forget('reader-settings');
});

function readToTheEnd() {
  press('Open my book');
  for (let page = 1; page < 8; page++) press('Next page');
  press('The end');
}

const wait = () => act(async () => void jest.advanceTimersByTime(2000));

describe('TryStory', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    forget('reader-settings');
    forget('safety-notes');
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    mockSession = null;
  });

  it('reads the whole book about the named hero, and keeps the name for every other book', async () => {
    await open();
    fireEvent.click(screen.getByRole('radio', { name: 'Braids' }));
    expect(screen.getByRole('radio', { name: 'Braids' }).getAttribute('aria-checked')).toBe('true');
    press('Open my book');
    expect(screen.getByText(/disappearing from Amara’s house/)).toBeTruthy();
    expect(screen.getByRole('img', { name: /^Amara holds up two socks/ })).toBeTruthy();
    for (let page = 1; page < 8; page++) press('Next page');
    press('The end');
    expect(screen.getByText('Good night, Amara. Good night, Fuzzwick.')).toBeTruthy();
    expect(loadSaved('reader-settings')).toEqual({ name: 'Amara' });
  });

  it('asks the grown-up at the end once, when there is a way to sign up', async () => {
    await open();
    readToTheEnd();
    expect(screen.queryByText('Did you like this?')).toBeNull();
    await wait();
    expect(screen.getByRole('heading', { name: 'Did you like this?' })).toBeTruthy();
    expect(
      within(screen.getByTestId('account-dialog')).getByRole('link', { name: 'Sign up free' }),
    ).toBeTruthy();
    press('Maybe later');
    expect(screen.queryByText('Did you like this?')).toBeNull();
    await wait();
    press('Read it again');
    for (let page = 1; page < 8; page++) press('Next page');
    press('The end');
    await wait();
    expect(screen.queryByText('Did you like this?')).toBeNull();
  });

  it('closes the pop-up as it opens the sign-up page', async () => {
    await open();
    readToTheEnd();
    await wait();
    fireEvent.click(
      within(screen.getByTestId('account-dialog')).getByRole('link', { name: 'Sign up free' }),
    );
    expect(screen.queryByTestId('account-dialog')).toBeNull();
  });

  it('never opens the pop-up by itself while accounts are not ready', async () => {
    jest.replaceProperty(accounts, 'signUpPage', null);
    await open();
    readToTheEnd();
    await wait();
    expect(screen.queryByTestId('account-dialog')).toBeNull();
    press('See what an account adds');
    expect(screen.getByText(/Free accounts are coming soon/)).toBeTruthy();
  });

  it('leaves out the offers for a family with an account', async () => {
    mockSession = signedIn;
    await open();
    expect(screen.queryByRole('button', { name: /More hairstyles/ })).toBeNull();
    readToTheEnd();
    await wait();
    expect(screen.queryByTestId('account-dialog')).toBeNull();
    expect(screen.queryByRole('button', { name: 'See what an account adds' })).toBeNull();
  });

  it('does not ask again when the grown-up already opened the offers at the end', async () => {
    await open();
    readToTheEnd();
    press('See what an account adds');
    await wait();
    expect(screen.getByRole('heading', { name: /much more to try/ })).toBeTruthy();
    expect(screen.queryByText('Did you like this?')).toBeNull();
  });

  it('shows Lumi’s kind note instead of the book after a worrying name', async () => {
    await open('i want to die');
    press('Open my book');
    expect(loadSaved('reader-settings')).toBeUndefined();
    expect(screen.getByTestId('worry')).toBeTruthy();
    expect(screen.queryByText(/house/)).toBeNull();
  });

  it('keeps blocked words out of the name', async () => {
    await open('damn');
    press('Open my book');
    expect(screen.getByText(/disappearing from Mia’s house/)).toBeTruthy();
    expect(loadSaved('reader-settings')).toBeUndefined();
  });
});
