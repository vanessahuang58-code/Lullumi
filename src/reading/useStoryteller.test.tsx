import { afterEach, expect, it, jest } from '@jest/globals';
import { render, renderHook, waitFor } from '@testing-library/react';
import { useEffect } from 'react';

import { narrateAs, partsOf, prepareName } from './recordedVoice';
import { useRecorded, useStoryteller } from './useStoryteller';

jest.mock('./recordedVoice', () => ({
  narrateAs: jest.fn(),
  partsOf: jest.fn(),
  prepareName: jest.fn(),
  prepareNarration: () => Promise.resolve(),
}));

afterEach(() => {
  jest.clearAllMocks();
});

function Page({ page }: { readonly page: number }) {
  useEffect(() => narrateAs({ time: 'night', name: 'Mia', page, pages: 9 }), [page]);
  return null;
}

function Screen() {
  useStoryteller('night', 'Mia');
  return <Page page={5} />;
}

it('leaves the page showing to say where the book is, and starts plain after', () => {
  const { unmount } = render(<Screen />);
  expect(narrateAs).toHaveBeenLastCalledWith({ time: 'night', name: 'Mia', page: 5, pages: 9 });
  unmount();
  expect(narrateAs).toHaveBeenLastCalledWith();
});

function Named({ name }: { readonly name: string }) {
  useStoryteller('day', name);
  return null;
}

it('gets the name ready once it is typed, not each name on the way to it', () => {
  jest.useFakeTimers();
  const { rerender } = render(<Named name="Al" />);
  jest.advanceTimersByTime(500);
  rerender(<Named name="Alexa" />);
  jest.advanceTimersByTime(900);
  expect(prepareName).not.toHaveBeenCalled();
  jest.advanceTimersByTime(100);
  expect(prepareName).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});

it('knows whether any of the words were recorded, once their lists are here', async () => {
  jest
    .mocked(partsOf)
    .mockImplementation((text) => [{ words: text, clips: text === 'Peek!' ? [] : undefined }]);
  const some = renderHook(() => useRecorded(['Hello, Zed.', 'Peek!']));
  expect(some.result.current).toBeUndefined();
  await waitFor(() => expect(some.result.current).toBe(true));
  const none = renderHook(() => useRecorded(['Hello, Zed.']));
  await waitFor(() => expect(none.result.current).toBe(false));
});
