import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { Pressable } from 'react-native';

import { Sky } from './Sky';
import { useWorldMood, WorldMoodProvider } from './worldMood';

function DayButton() {
  const [, pick] = useWorldMood();
  return <Pressable testID="day" onPress={() => pick('daytime')} />;
}

const opacity = (id: string) => getComputedStyle(screen.getByTestId(id)).opacity;

describe('Sky', () => {
  it('shows a world for good only once its vibe is picked', () => {
    render(
      <WorldMoodProvider>
        <Sky />
        <DayButton />
      </WorldMoodProvider>,
    );
    expect([opacity('picked-day'), opacity('picked-night')]).toEqual(['0', '0']);

    fireEvent.click(screen.getByTestId('day'));

    expect([opacity('picked-day'), opacity('picked-night')]).toEqual(['1', '0']);
  });
});
