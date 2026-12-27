import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { Opening } from './Opening';

let mockPath = '/';
let mockStill = false;
jest.mock('expo-router', () => ({ usePathname: () => mockPath }));
// Jest has no list of the pictures' addresses.
jest.mock('./FirstPicture', () => ({ FirstPicture: () => null }));
jest.mock('@reactive/silk-native', () => ({ useReducedMotion: () => mockStill }));

const wait = (ms: number) => act(async () => void jest.advanceTimersByTime(ms));

describe('Opening', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockPath = '/';
    mockStill = false;
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('plays and then makes way, even when its pictures never arrive', async () => {
    render(<Opening />);
    await wait(4000);
    await wait(8000);
    expect(screen.queryByTestId('opening')).not.toBeNull();
    await wait(1000);
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('ends at a tap', async () => {
    render(<Opening />);
    fireEvent.click(screen.getByLabelText('Skip the opening'));
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('leaves right away for people who ask for less motion', async () => {
    mockStill = true;
    render(<Opening />);
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('makes way for another page', async () => {
    const { rerender } = render(<Opening />);
    await wait(5000);
    mockPath = '/library';
    rerender(<Opening />);
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('only plays when the app opens on the front page', () => {
    mockPath = '/library';
    const { rerender } = render(<Opening />);
    mockPath = '/';
    rerender(<Opening />);
    expect(screen.queryByTestId('opening')).toBeNull();
  });
});
