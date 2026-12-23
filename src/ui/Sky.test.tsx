import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { Pressable } from 'react-native';

import { Sky } from './Sky';
import { SkyTimeProvider, useChooseSky } from './skyTime';

function DayButton() {
  const choose = useChooseSky();
  return <Pressable testID="day" onPress={() => choose('day')} />;
}

const opacity = (id: string) => getComputedStyle(screen.getByTestId(id)).opacity;

describe('Sky', () => {
  it('drifts on its own until a time of day is picked, then shows that world', () => {
    render(
      <SkyTimeProvider>
        <Sky />
        <DayButton />
      </SkyTimeProvider>,
    );
    expect([opacity('picked-day'), opacity('picked-night')]).toEqual(['0', '0']);

    fireEvent.click(screen.getByTestId('day'));

    expect([opacity('picked-day'), opacity('picked-night')]).toEqual(['1', '0']);
  });
});
