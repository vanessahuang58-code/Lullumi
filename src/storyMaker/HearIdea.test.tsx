import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { HearIdea } from './HearIdea';

jest.mock('expo-router', () => ({ useFocusEffect: () => {} }));
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
  getAvailableVoicesAsync: jest.fn(async () => []),
}));

const { speak, getAvailableVoicesAsync } = jest.requireMock<{
  speak: jest.Mock;
  getAvailableVoicesAsync: jest.Mock;
}>('expo-speech');

async function renderButton(idea: string, localService = true) {
  getAvailableVoicesAsync.mockImplementation(async () => [
    { identifier: 'english', language: 'en-US', localService },
  ]);
  render(
    <ThemeRoot>
      <HearIdea idea={idea} />
    </ThemeRoot>,
  );
  await act(async () => {});
  return screen.getByRole<HTMLButtonElement>('button', { name: /^🔊 Read my idea to me/ });
}

describe('HearIdea', () => {
  beforeEach(() => {
    speak.mockClear();
  });

  it("reads the child's idea only when tapped, without a blocked word, even one split by a picture", async () => {
    const button = await renderButton('a dragon 🐉 with a gu🐉n');
    expect(speak).not.toHaveBeenCalled();
    fireEvent.click(button);
    expect(speak.mock.calls).toEqual([
      ['a dragon with a', expect.objectContaining({ voice: 'english' })],
    ]);
  });

  it('rests while there is no idea', async () => {
    expect((await renderButton(' ')).disabled).toBe(true);
  });

  it('rests, and says why, when every voice would send the idea away', async () => {
    expect((await renderButton('a dragon', false)).disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'About: Read my idea to me' })).toBeTruthy();
  });

  it('says why when the browser never lists its voices', async () => {
    jest.useFakeTimers();
    try {
      getAvailableVoicesAsync.mockImplementation(() => new Promise(() => {}));
      render(
        <ThemeRoot>
          <HearIdea idea="a dragon" />
        </ThemeRoot>,
      );
      await act(async () => {
        jest.advanceTimersByTime(3000);
      });
      expect(screen.getByRole('button', { name: 'About: Read my idea to me' })).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });
});
