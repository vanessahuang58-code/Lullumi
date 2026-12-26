import { afterEach, expect, it, jest } from '@jest/globals';
import { render } from '@testing-library/react';
import { useEffect } from 'react';

import { narrateAs } from './recordedVoice';
import { useStoryteller } from './useStoryteller';

jest.mock('@data-client/react', () => ({ useController: () => ({}) }));
jest.mock('./recordedVoice', () => ({ narrateAs: jest.fn(), prepareNarration: jest.fn() }));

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
