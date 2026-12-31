import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { HoldOpens } from './HoldOpens.web';
import { usePointed } from './usePointed.web';

function Galaxy({ onOpen }: { readonly onOpen: () => void }) {
  const { pointed, pointing } = usePointed();
  return (
    <div data-own-glow="" {...pointing}>
      <HoldOpens />
      <button onClick={onOpen}>{pointed ? 'big' : 'small'}</button>
    </div>
  );
}

/** What the finger is over, which the test page can't work out itself. */
let under: Element | null;
const finger = { pointerType: 'touch', bubbles: true };

describe('a finger on something that lights up', () => {
  const onOpen = jest.fn();
  const press = () => {
    const button = screen.getByRole('button');
    under = button;
    fireEvent.pointerEnter(button.parentElement!, finger);
    fireEvent.pointerDown(button, finger);
    return button;
  };
  beforeEach(() => {
    jest.useFakeTimers();
    onOpen.mockClear();
    document.elementFromPoint = () => under;
    render(<Galaxy onOpen={onOpen} />);
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('goes back and opens when a long hold ends, with no word from the browser that it left', () => {
    const button = press();
    expect(button.textContent).toBe('big');
    act(() => void jest.advanceTimersByTime(2000));
    fireEvent.pointerUp(button, finger);
    expect(button.textContent).toBe('small');
    act(() => void jest.advanceTimersByTime(500));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('leaves a quick tap to the browser', () => {
    const button = press();
    act(() => void jest.advanceTimersByTime(100));
    fireEvent.pointerUp(button, finger);
    act(() => void jest.advanceTimersByTime(500));
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('goes back and opens nothing when the finger slides off', () => {
    const button = press();
    act(() => void jest.advanceTimersByTime(1000));
    under = document.body;
    fireEvent.pointerMove(button, finger);
    expect(button.textContent).toBe('small');
    fireEvent.pointerUp(button, finger);
    act(() => void jest.advanceTimersByTime(500));
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('goes back when the phone takes the touch away', () => {
    const button = press();
    fireEvent.pointerCancel(button, finger);
    expect(button.textContent).toBe('small');
  });
});
