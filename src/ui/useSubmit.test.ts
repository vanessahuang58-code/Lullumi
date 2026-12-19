import { describe, expect, it, jest } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';

import { useSubmit } from './useSubmit';

describe('useSubmit', () => {
  it('ignores presses while the action runs', async () => {
    let finish = () => {};
    const action = jest.fn(() => new Promise<void>((resolve) => (finish = resolve)));
    const { result } = renderHook(() => useSubmit(action));
    let first: Promise<void> = Promise.resolve();
    act(() => {
      first = result.current[0]();
      void result.current[0]();
    });
    expect(action).toHaveBeenCalledTimes(1);
    expect(result.current[1]).toBe(true);
    await act(async () => {
      finish();
      await first;
    });
    expect(result.current[1]).toBe(false);
  });

  it('says it failed, and runs again on the next press', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const action = jest.fn(() => Promise.reject(new Error('full')));
    const { result } = renderHook(() => useSubmit(action));
    await act(() => result.current[0]());
    expect(result.current[2]).toBe(true);
    await act(() => result.current[0]());
    expect(action).toHaveBeenCalledTimes(2);
  });
});
