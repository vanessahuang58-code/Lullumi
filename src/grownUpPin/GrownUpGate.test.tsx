import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUpGate } from './GrownUpGate';
import { checkPin, forgetPin, setPin } from './pin';

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => ({ replace: jest.fn() }),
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
    jest.spyOn(Math, 'random').mockReturnValue(0);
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

  it('lets a family without an account pick a new PIN after a harder question', async () => {
    const onPass = renderGate();
    fireEvent.click(screen.getByRole('button', { name: 'Forgot your PIN?' }));
    // With Math.random at 0, the factors are 12 and 12.
    expect(await screen.findByText('What is 12 × 12?')).toBeTruthy();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '144' } });
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    typePin('1357');
    typePin('1357');
    expect(onPass).toHaveBeenCalled();
    expect(checkPin('1357')).toEqual({ ok: true });
  });

  it('starts again when the second PIN doesn’t match', () => {
    forgetPin();
    renderGate();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '36' } });
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    typePin('1357');
    typePin('1358');
    expect(screen.getByText('Those didn’t match. Let’s start again.')).toBeTruthy();
    expect(screen.getByText('Pick your grown-up PIN')).toBeTruthy();
  });
});
