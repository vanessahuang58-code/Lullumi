import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';

import { accounts } from '@/account/accounts';
import { forget, loadSaved } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { TryStory } from './TryStory';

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

function open(name = 'Amara') {
  render(
    <DataProvider>
      <ThemeRoot>
        <TryStory />
      </ThemeRoot>
    </DataProvider>,
  );
  fireEvent.change(screen.getByLabelText('Child’s first name'), { target: { value: name } });
}

function readToTheEnd() {
  press('Open my book');
  for (let page = 1; page < 8; page++) press('Next page');
  press('The end');
}

const wait = () => act(async () => void jest.advanceTimersByTime(2000));

describe('TryStory', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    forget('safety-notes');
  });
  afterEach(() => {
    jest.useRealTimers();
    accounts.signUpPage = null;
    accounts.isSignedIn = () => false;
  });

  it('reads the whole book about the named hero, and saves nothing', async () => {
    open();
    fireEvent.click(screen.getByRole('radio', { name: 'Braids' }));
    expect(screen.getByRole('radio', { name: 'Braids' }).getAttribute('aria-checked')).toBe('true');
    press('Open my book');
    expect(screen.getByText(/disappearing from Amara’s house/)).toBeTruthy();
    expect(screen.getByRole('img', { name: /^Amara holds up two socks/ })).toBeTruthy();
    for (let page = 1; page < 8; page++) press('Next page');
    press('The end');
    expect(screen.getByText('Good night, Amara. Good night, Fuzzwick.')).toBeTruthy();
    expect(loadSaved('reader-settings')).toBeUndefined();
  });

  it('asks the grown-up at the end once, when there is a way to sign up', async () => {
    accounts.signUpPage = '/grown-ups';
    open();
    readToTheEnd();
    expect(screen.queryByText('Did you like this?')).toBeNull();
    await wait();
    expect(screen.getByRole('heading', { name: 'Did you like this?' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Sign up or log in' })).toBeTruthy();
    press('Maybe later');
    expect(screen.queryByText('Did you like this?')).toBeNull();
    await wait();
    press('Read it again');
    for (let page = 1; page < 8; page++) press('Next page');
    press('The end');
    await wait();
    expect(screen.queryByText('Did you like this?')).toBeNull();
  });

  it('never opens the pop-up by itself while accounts are not ready', async () => {
    open();
    readToTheEnd();
    await wait();
    expect(screen.queryByTestId('account-dialog')).toBeNull();
    press('See what an account adds');
    expect(screen.getByText(/Free accounts are coming soon/)).toBeTruthy();
  });

  it('leaves out the offers for a family with an account', async () => {
    accounts.signUpPage = '/grown-ups';
    accounts.isSignedIn = () => true;
    open();
    expect(screen.queryByRole('button', { name: /More hairstyles/ })).toBeNull();
    readToTheEnd();
    await wait();
    expect(screen.queryByTestId('account-dialog')).toBeNull();
    expect(screen.queryByRole('button', { name: 'See what an account adds' })).toBeNull();
  });

  it('does not ask again when the grown-up already opened the offers at the end', async () => {
    accounts.signUpPage = '/grown-ups';
    open();
    readToTheEnd();
    press('See what an account adds');
    await wait();
    expect(screen.getByRole('heading', { name: /much more to try/ })).toBeTruthy();
    expect(screen.queryByText('Did you like this?')).toBeNull();
  });

  it('shows Lumi’s kind note instead of the book after a worrying name', () => {
    open('i want to die');
    press('Open my book');
    expect(screen.getByTestId('worry')).toBeTruthy();
    expect(screen.queryByText(/house/)).toBeNull();
  });

  it('keeps blocked words out of the name', () => {
    open('damn');
    press('Open my book');
    expect(screen.getByText(/disappearing from Mia’s house/)).toBeTruthy();
  });
});
