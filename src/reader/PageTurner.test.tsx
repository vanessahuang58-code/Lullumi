import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import * as silk from '@reactive/silk-native';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { turnMs } from './OpenBook';
import { PageTurner } from './PageTurner';

jest.mock('@reactive/silk-native', () => ({
  ...jest.requireActual<object>('@reactive/silk-native'),
  useReducedMotion: jest.fn(() => false),
}));

const onTurn = jest.fn();

/** Five steps, the third one a question, each saying which way its page is turning. */
const steps = (current: number) => (
  <PageTurner current={current} count={5} hasPage={(step) => step !== 2} onTurn={onTurn}>
    {(step, turn) => <Text>{`${step}${turn ? ` to the ${turn.to}, ${turn.other}` : ''}`}</Text>}
  </PageTurner>
);

const swipe = (from: [number, number], to: [number, number]) => {
  const step = screen.getByText(/^1/);
  const at = ([pageX, pageY]: [number, number]) => ({ pageX, pageY });
  fireEvent.touchStart(step, { touches: [at(from)], changedTouches: [at(from)] });
  fireEvent.touchEnd(step, { touches: [], changedTouches: [at(to)] });
};

describe('PageTurner', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    onTurn.mockClear();
    jest.mocked(silk.useReducedMotion).mockReturnValue(false);
  });
  afterEach(() => {
    cleanup();
    jest.useRealTimers();
  });

  it('turns the earlier step’s page, both ways, until it lands', () => {
    const { rerender } = render(steps(0));
    rerender(steps(1));
    expect(screen.getByText('0 to the left, 1')).toBeTruthy();
    act(() => void jest.advanceTimersByTime(turnMs));
    expect(screen.getByText('0')).toBeTruthy();
    rerender(steps(0));
    expect(screen.getByText('0 to the right, 1')).toBeTruthy();
  });

  it('turns nothing to or from a question, or when motion is reduced', () => {
    const { rerender } = render(steps(2));
    rerender(steps(3));
    expect(screen.queryByText(/to the/)).toBeNull();
    rerender(steps(2));
    expect(screen.queryByText(/to the/)).toBeNull();
    jest.mocked(silk.useReducedMotion).mockReturnValue(true);
    rerender(steps(4));
    expect(screen.queryByText(/to the/)).toBeNull();
  });

  it('asks for the next or last step on a swipe, and not on a scroll', () => {
    render(steps(1));
    swipe([200, 300], [90, 310]);
    expect(onTurn).toHaveBeenLastCalledWith(2);
    swipe([90, 300], [200, 310]);
    expect(onTurn).toHaveBeenLastCalledWith(0);
    swipe([200, 300], [140, 100]);
    swipe([200, 300], [190, 300]);
    expect(onTurn).toHaveBeenCalledTimes(2);
  });
});
