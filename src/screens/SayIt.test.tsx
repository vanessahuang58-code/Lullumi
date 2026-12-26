import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { Play } from './Play';

/** What the page does as another page opens over it, which keeps it mounted. */
let mockCover = () => {};
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
  useLocalSearchParams: () => ({ game: 'say-it' }),
  useFocusEffect: (effect: () => () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(() => {
      mockCover = effect();
      return mockCover;
    }, [effect]),
}));

jest.mock('@/reading/speech', () => ({
  say: () => {},
  hush: () => {},
  narrateAs: () => {},
  prepareNarration: () => {},
  getRecordings: {},
}));

let mockDownloaded: (ready: boolean) => void;
const mockCancel = jest.fn();
const mockListen = jest.fn(() => ({ stop: () => {}, cancel: mockCancel }));
jest.mock('@/reading/listen', () => ({
  mightHear: () => true,
  hearingSupport: async () => 'needs-download',
  prepareHearing: () => new Promise((resolve) => (mockDownloaded = resolve)),
  listen: () => mockListen(),
}));

async function sayIt() {
  render(
    <DataProvider>
      <ThemeRoot>
        <Play />
      </ThemeRoot>
    </DataProvider>,
  );
  fireEvent.click(await screen.findByRole('button', { name: /^Say / }));
}

describe('Say It!', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('never starts listening when the child left while the listener was downloading', async () => {
    await sayIt();
    act(() => mockCover());
    await act(async () => mockDownloaded(true));
    expect(mockListen).not.toHaveBeenCalled();
  });

  it('stops listening as another page opens over the game', async () => {
    await sayIt();
    await act(async () => mockDownloaded(true));
    expect(mockListen).toHaveBeenCalledTimes(1);
    expect(mockCancel).not.toHaveBeenCalled();
    act(() => mockCover());
    expect(mockCancel).toHaveBeenCalledTimes(1);
  });
});
