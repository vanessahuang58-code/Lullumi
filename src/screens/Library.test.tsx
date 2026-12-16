import { describe, expect, it, jest } from '@jest/globals';
import { DataProvider } from '@data-client/react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { save } from '@/storage/device';
import { stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Library } from './Library';

const mockParams: { mood?: string } = {};
const mockSetParams = jest.fn();

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ setParams: mockSetParams }),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function renderLibrary(mood?: string) {
  mockParams.mood = mood;
  render(
    <ThemeRoot>
      <Library />
    </ThemeRoot>,
  );
}

describe('Library', () => {
  it('shows every story on the shelf', () => {
    renderLibrary();
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    expect(screen.getByRole('radio', { name: /All/ }).getAttribute('aria-checked')).toBe('true');
  });

  it('shows only bedtime stories when asked', () => {
    renderLibrary('bedtime');
    const bedtime = stories.filter((s) => s.mood === 'bedtime');
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(bedtime.length);
    expect(screen.getByRole('radio', { name: /Bedtime/ }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it.each(['spooky', 'toString', '__proto__'])(
    'shows everything for an unknown kind (%s)',
    (mood) => {
      renderLibrary(mood);
      expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    },
  );

  it('puts the chosen kind in the address', () => {
    renderLibrary();
    fireEvent.click(screen.getByRole('radio', { name: /Daytime/ }));
    expect(mockSetParams).toHaveBeenLastCalledWith({ mood: 'daytime' });
    fireEvent.click(screen.getByRole('radio', { name: /All/ }));
    expect(mockSetParams).toHaveBeenLastCalledWith({ mood: undefined });
  });

  it('opens on the bedtime shelf in Night mode', async () => {
    save('mode-settings', { choice: 'night' });
    mockParams.mood = undefined;
    render(
      <DataProvider>
        <ThemeRoot>
          <Library />
        </ThemeRoot>
      </DataProvider>,
    );
    await waitFor(() =>
      expect(screen.getByRole('radio', { name: /Bedtime/ }).getAttribute('aria-checked')).toBe(
        'true',
      ),
    );
    save('mode-settings', {});
  });
});
