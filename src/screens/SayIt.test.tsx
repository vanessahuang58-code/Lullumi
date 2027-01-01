import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import type { ListenHandlers } from '@/reading/listenTypes';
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
}));

let mockDownloaded: (ready: boolean) => void;
let mockSupport = 'needs-download';
const mockCancel = jest.fn();
const mockListen = jest.fn((_handlers: ListenHandlers) => ({ stop: () => {}, cancel: mockCancel }));
jest.mock('@/reading/listen', () => ({
  mightHear: () => true,
  hearingSupport: async () => mockSupport,
  prepareHearing: () => new Promise((resolve) => (mockDownloaded = resolve)),
  listen: (handlers: ListenHandlers) => mockListen(handlers),
}));

async function sayIt() {
  open();
  fireEvent.click(await screen.findByRole('button', { name: /^Say / }));
}

function open() {
  render(
    <DataProvider>
      <ThemeRoot>
        <Play />
      </ThemeRoot>
    </DataProvider>,
  );
}

describe('Say It!', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSupport = 'needs-download';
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

  it('says the microphone is off and keeps the button off until trying again', async () => {
    await sayIt();
    await act(async () => mockDownloaded(true));
    act(() => mockListen.mock.calls[0]![0].onEnd('blocked'));
    expect(screen.getByText(/The microphone is off/)).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Say / })).toHaveProperty('disabled', true);
    fireEvent.click(screen.getByRole('button', { name: /Try again/ }));
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /^Say / })).toHaveProperty('disabled', false),
    );
    expect(screen.queryByText(/The microphone is off/)).toBeNull();
  });

  it('says so where the browser can never listen', async () => {
    mockSupport = 'unavailable';
    open();
    expect(await screen.findByText(/can’t hear you in this browser/)).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Say / })).toHaveProperty('disabled', true);
    expect(screen.queryByRole('button', { name: /Try again/ })).toBeNull();
  });
});
