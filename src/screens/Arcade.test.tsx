import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { loadSaved } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Arcade } from './Arcade';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'here', name: 'Here', language: 'en-US', localService: true },
  ]),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function renderIn(children: ReactNode) {
  render(
    <DataProvider>
      <ThemeRoot>{children}</ThemeRoot>
    </DataProvider>,
  );
}

describe('Arcade', () => {
  beforeEach(() => localStorage.clear());

  it('shows the games for the picked grade', async () => {
    renderIn(<Arcade />);
    expect(await screen.findByText('Sound Pop')).toBeTruthy();
    expect(screen.queryByText('Meaning Match')).toBeNull();
    fireEvent.click(screen.getByRole('radio', { name: '4' }));
    expect(await screen.findByText('Meaning Match')).toBeTruthy();
    expect(screen.queryByText('Sound Pop')).toBeNull();
    expect(loadSaved<{ grade: number }>('arcade')?.grade).toBe(4);
  });
});
