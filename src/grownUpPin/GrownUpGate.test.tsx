import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUpGate } from './GrownUpGate';
import { forgetPin, resettingPin, setPin } from './pin';

const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => ({ replace: mockReplace }),
  usePathname: () => '/grown-ups',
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
    renderGate();
    typePin('1357');
    typePin('1358');
    expect(screen.getByText('Those didn’t match. Let’s start again.')).toBeTruthy();
    expect(screen.getByText('Pick your grown-up PIN')).toBeTruthy();
  });
});
