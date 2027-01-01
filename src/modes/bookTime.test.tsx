import { DataProvider } from '@data-client/react';
import { expect, it, jest } from '@jest/globals';
import { act, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { Text } from 'react-native';

import { save } from '@/storage/device';

import { useKeepTime } from './bookTime';
import type { TimeOfDay } from './time';
import { useTimeOfDay } from './useMode';

jest.mock('expo-router', () => ({
  useFocusEffect: (effect: () => () => void) =>
    jest.requireActual<{ useEffect: typeof useEffect }>('react').useEffect(effect, [effect]),
}));

function Now() {
  return <Text testID="now">{useTimeOfDay().mode}</Text>;
}
function Story({ time }: { readonly time?: TimeOfDay }) {
  useKeepTime(time);
  return null;
}

it('keeps the app in the time a story was made in while it shows, then goes back', async () => {
  save('mode-settings', { choice: 'day' });
  const app = (story: React.ReactNode) => (
    <DataProvider>
      <Now />
      {story}
    </DataProvider>
  );
  const { rerender } = render(app(<Story time="night" />));
  await act(async () => {});
  expect(screen.getByTestId('now').textContent).toBe('night');

  await act(async () => rerender(app(<Story />)));
  expect(screen.getByTestId('now').textContent).toBe('day');

  await act(async () => rerender(app(<Story time="night" />)));
  expect(screen.getByTestId('now').textContent).toBe('night');
  await act(async () => rerender(app(null)));
  expect(screen.getByTestId('now').textContent).toBe('day');
});
