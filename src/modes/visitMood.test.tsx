import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useLayoutEffect } from 'react';
import { Pressable, Text } from 'react-native';

import { loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';
import { useWorldMood } from '@/ui/worldMood';

import { ModeSettingsPanel } from './ModeSettingsPanel';
import { useClock, useMoodUntilTheClockTurns, useTimeOfDay } from './useMode';

beforeEach(() => {
  jest.useFakeTimers({ now: new Date(2026, 0, 5, 17, 58) });
  save('mode-settings', { choice: 'auto' });
});
afterEach(() => {
  jest.useRealTimers();
});

function Now() {
  useMoodUntilTheClockTurns();
  const { mode } = useTimeOfDay();
  const [, pick] = useWorldMood();
  return (
    <>
      <Text testID="now">{mode}</Text>
      <Pressable testID="adventure" onPress={() => pick('daytime')} />
      <Pressable testID="bed" onPress={() => pick('bedtime')} />
    </>
  );
}

async function open() {
  render(
    <DataProvider>
      <ThemeRoot>
        <Now />
        <ModeSettingsPanel />
      </ThemeRoot>
    </DataProvider>,
  );
  await act(async () => {});
}
const now = () => screen.getByTestId('now').textContent;
const minutes = (count: number) => act(async () => void jest.advanceTimersByTime(count * 60_000));

it('turns the app for this visit, until the clock turns', async () => {
  await open();
  expect(now()).toBe('day');
  fireEvent.click(screen.getByTestId('bed'));
  expect(now()).toBe('night');
  fireEvent.click(screen.getByTestId('adventure'));
  expect(now()).toBe('day');

  // 6 pm: Auto turns to Night, whatever was tapped before.
  await minutes(3);
  expect(now()).toBe('night');
  fireEvent.click(screen.getByTestId('adventure'));
  expect(now()).toBe('day');
  await minutes(3);
  expect(now()).toBe('day');
  expect(loadSaved('mode-settings')).toEqual({ choice: 'auto' });
});

it('follows a grown-up who sets Day or Night after a tap', async () => {
  await open();
  fireEvent.click(screen.getByTestId('adventure'));
  await act(async () => void fireEvent.click(screen.getByRole('radio', { name: /Night/ })));
  expect(now()).toBe('night');
  expect(loadSaved('mode-settings')).toEqual({ choice: 'night' });
});

it('reads the clock by new hours at once, never for a moment by the old ones or an old time', () => {
  const seen: string[] = [];
  const { rerender } = renderHook(
    ({ nightFrom }) => {
      const time = useClock((at) => (at.getHours() >= nightFrom ? 'night' : 'day'), `${nightFrom}`);
      // What shows: React throws away a render that sets its own state.
      useLayoutEffect(() => void seen.push(time));
    },
    { initialProps: { nightFrom: 18 } },
  );
  // 5:58 pm is day, until an early bedtime is read.
  rerender({ nightFrom: 17 });
  expect(seen).toEqual(['day', 'night']);

  // At 8 pm a bedtime moved to 7 pm is still night, though it wasn't when the page opened.
  jest.setSystemTime(new Date(2026, 0, 5, 20, 0));
  rerender({ nightFrom: 19 });
  expect(seen).toEqual(['day', 'night', 'night']);
});
