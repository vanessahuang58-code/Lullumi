import { afterEach, expect, it, jest } from '@jest/globals';
import { render } from '@testing-library/react';
import { useEffect } from 'react';

import { narrateAs, prepareName } from './recordedVoice';
import { useStoryteller } from './useStoryteller';

jest.mock('./recordedVoice', () => ({ narrateAs: jest.fn(), prepareName: jest.fn() }));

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
