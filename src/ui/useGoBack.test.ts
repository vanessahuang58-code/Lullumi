import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { renderHook } from '@testing-library/react';

import { useGoBack } from './useGoBack';

const mockRouter = { canGoBack: jest.fn(), back: jest.fn(), replace: jest.fn() };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));

describe('going back', () => {
  let now = 0;
  const goBack = () => renderHook(() => useGoBack('/crew')).result.current();

  beforeEach(() => {
    jest.clearAllMocks();
    now += 10_000;
    jest.spyOn(performance, 'now').mockImplementation(() => now);
  });

  it('leads to the page the family was just on', () => {
    mockRouter.canGoBack.mockReturnValue(true);
    goBack();
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('leads to the fallback when the page was opened directly', () => {
    mockRouter.canGoBack.mockReturnValue(false);
    goBack();
    expect(mockRouter.replace).toHaveBeenCalledWith('/crew');
    expect(mockRouter.back).not.toHaveBeenCalled();
  });

  it('counts a double tap as one, even across two pages, and a later tap as another', () => {
    mockRouter.canGoBack.mockReturnValue(true);
    goBack();
    now += 200;
    goBack();
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    now += 1000;
    goBack();
    expect(mockRouter.back).toHaveBeenCalledTimes(2);
  });
});
