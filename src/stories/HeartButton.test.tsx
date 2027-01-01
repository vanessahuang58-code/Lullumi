import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import * as silk from '@reactive/silk-native';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { HeartButton } from './HeartButton';

jest.mock('@/avatar/Sparkles', () => ({ Sparkles: () => 'sparkles' }));
jest.mock('@reactive/silk-native', () => ({
  ...jest.requireActual<object>('@reactive/silk-native'),
  useReducedMotion: jest.fn(() => false),
}));

async function show() {
  render(
    <DataProvider>
      <ThemeRoot>
        <HeartButton story="moon" label="Keep in My Library" night={false} />
      </ThemeRoot>
    </DataProvider>,
  );
  await act(async () => {});
  return screen.getByRole('switch', { name: 'Keep in My Library' });
}
const tap = (heart: HTMLElement) => act(async () => void fireEvent.click(heart));

describe('HeartButton', () => {
  beforeEach(() => void jest.mocked(silk.useReducedMotion).mockReturnValue(false));
  afterEach(() => forget('favorites'));

  it('keeps the book and shines when given, and takes both back', async () => {
    const heart = await show();
    expect(screen.queryByText('sparkles')).toBeNull();
    await tap(heart);
    expect(heart.getAttribute('aria-checked')).toBe('true');
    expect(loadSaved('favorites')).toEqual({ books: ['moon'] });
    expect(screen.getByText('sparkles')).toBeTruthy();
    await tap(heart);
    expect(loadSaved('favorites')).toEqual({ books: [] });
    expect(screen.queryByText('sparkles')).toBeNull();
  });

  it('opens a book loved before without the shine', async () => {
    save('favorites', { books: ['moon'] });
    expect((await show()).getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByText('sparkles')).toBeNull();
  });

  it('keeps still when the device asks for reduced motion', async () => {
    jest.mocked(silk.useReducedMotion).mockReturnValue(true);
    const heart = await show();
    await tap(heart);
    expect(heart.getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByText('sparkles')).toBeNull();
  });
});
