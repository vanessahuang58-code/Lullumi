import { DataProvider } from '@data-client/react';
import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { Pressable } from 'react-native';

import { Sky } from './Sky';
import { useWorldMood } from './worldMood';

function DayButton() {
  const [, pick] = useWorldMood();
  return <Pressable testID="day" onPress={() => pick('daytime')} />;
}

describe('Sky', () => {
  it('brings up the day once its vibe is picked, over the sky before it', () => {
    render(
      <DataProvider>
        <Sky />
        <DayButton />
      </DataProvider>,
    );
    expect(screen.queryByTestId('sky-from-daytime')).toBeNull();

    fireEvent.click(screen.getByTestId('day'));

    const skies = Array.from(screen.getByTestId('sky').children);
    expect(skies.map((sky) => sky.getAttribute('data-testid'))).toEqual([
      'sky-from-start',
      'sky-from-daytime',
    ]);
  });
});
