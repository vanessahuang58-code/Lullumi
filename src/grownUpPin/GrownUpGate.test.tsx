import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { forgetSignIn, noteSignIn } from '@/account/freshSignIn';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUpGate, MakePin, withQuery } from './GrownUpGate';
import { forgetPin, pinHasOwner, resettingPin, setPin } from './pin';

const mockReplace = jest.fn();
let mockAccount: object | undefined;
jest.mock('@/account/useSignedIn', () => {
  const actual =
    jest.requireActual<typeof import('@/account/useSignedIn')>('@/account/useSignedIn');
  return { ...actual, useKnownAccount: () => mockAccount ?? actual.useKnownAccount() };
});
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => ({ replace: mockReplace, push: mockPush }),
  usePathname: () => '/grown-ups',
  useGlobalSearchParams: () => ({}),
}));

function renderGate(onPass = jest.fn()) {
  render(
    <DataProvider>
      <ThemeRoot>
        <GrownUpGate onPass={onPass} />
      </ThemeRoot>
    </DataProvider>,
  );
  return onPass;
}

function typePin(pin: string) {
  for (const digit of pin) fireEvent.click(screen.getByRole('button', { name: digit }));
}

describe('GrownUpGate', () => {
  beforeEach(() => {
    setPin('2468');
  });
  afterEach(() => {
    mockAccount = undefined;
    forgetSignIn();
    jest.restoreAllMocks();
    forgetPin();
  });

  it('shows dots, never the digits', () => {
    renderGate();
    typePin('24');
    expect(screen.getByLabelText('2 of 4 digits typed')).toBeTruthy();
    expect(screen.queryByText('24')).toBeNull();
  });

  it('opens with the PIN typed on a keyboard too', () => {
    const onPass = renderGate();
    for (const key of '2468') fireEvent.keyDown(globalThis.document, { key });
    expect(onPass).toHaveBeenCalled();
  });

  it('waits after five wrong tries', () => {
    const onPass = renderGate();
    for (let i = 0; i < 5; i++) typePin('0000');
    expect(screen.getByText('Too many tries. Try again in 30 seconds.')).toBeTruthy();
    typePin('2468');
    expect(onPass).not.toHaveBeenCalled();
  });

  it('sends a family without an account to sign up or log in when the PIN is forgotten', async () => {
    renderGate();
    fireEvent.click(screen.getByRole('button', { name: 'Forgot your PIN?' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Log in or sign up' }));
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/signup',
      params: { next: '/grown-ups' },
    });
    expect(resettingPin()).toBe(true);
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('starts again when the second PIN doesn’t match', () => {
    forgetPin();
    mockAccount = { signedIn: true, email: 'mom@example.com', hasPassword: true };
    noteSignIn('mom@example.com');
    render(
      <DataProvider>
        <ThemeRoot>
          <MakePin onDone={jest.fn()} />
        </ThemeRoot>
      </DataProvider>,
    );
    typePin('1357');
    typePin('1358');
    expect(screen.getByText('Those didn’t match. Let’s start again.')).toBeTruthy();
    expect(screen.getByText('Pick your grown-up PIN')).toBeTruthy();
  });

  it('never lets a pad left open replace a PIN picked since', async () => {
    forgetPin();
    const onDone = jest.fn();
    const pad = () => (
      <DataProvider>
        <ThemeRoot>
          <MakePin onDone={onDone} />
        </ThemeRoot>
      </DataProvider>
    );
    const { rerender } = render(pad());
    // Nobody signed in: no pad to pick one on.
    expect(await screen.findByRole('button', { name: 'Log in or sign up' })).toBeTruthy();
    setPin('2468');
    rerender(pad());
    expect(screen.queryByText('Pick your grown-up PIN')).toBeNull();
    typePin('2468');
    expect(onDone).toHaveBeenCalled();
  });

  it('speaks the book’s language', () => {
    render(
      <DataProvider>
        <ThemeRoot>
          <GrownUpGate onPass={jest.fn()} language="es" />
        </ThemeRoot>
      </DataProvider>,
    );
    expect(screen.getByText('Escribe tu PIN de adulto')).toBeTruthy();
    typePin('0000');
    expect(screen.getByText(/^No es ese\. Quedan 4 intentos/)).toBeTruthy();
  });

  it('has a device with no PIN sign in first, so a child can’t pick one', async () => {
    forgetPin();
    renderGate();
    fireEvent.click(await screen.findByRole('button', { name: 'Log in or sign up' }));
    expect(mockPush).toHaveBeenCalledWith({ pathname: '/signup', params: { next: '/grown-ups' } });
    expect(screen.queryByText('Pick your grown-up PIN')).toBeNull();
    expect(pinHasOwner()).toBe(false);
  });
});

describe('withQuery', () => {
  it('keeps the book a forgotten PIN was typed over', () => {
    expect(withQuery('/read', { book: 'night-bakery' })).toBe('/read?book=night-bakery');
    expect(withQuery('/learn', { book: 'a b', tag: ['x', 'y'], none: undefined })).toBe(
      '/learn?book=a+b&tag=x&tag=y',
    );
    expect(withQuery('/grown-ups', {})).toBe('/grown-ups');
  });
});
