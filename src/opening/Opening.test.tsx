import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { Opening } from './Opening';

let mockPath = '/';
let mockStill = false;
jest.mock('expo-router', () => ({ usePathname: () => mockPath }));
jest.mock('@reactive/silk-native', () => ({ useReducedMotion: () => mockStill }));

const wait = (ms: number) => act(async () => void jest.advanceTimersByTime(ms));

describe('Opening', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
    mockPath = '/';
    mockStill = false;
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('plays once its pictures are in, and then makes way', async () => {
    const { container } = render(<Opening />);
    container.querySelectorAll('img').forEach((picture) => fireEvent.load(picture));
    await wait(9500);
    expect(screen.queryByTestId('opening')).not.toBeNull();
    await wait(1000);
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('makes way when its pictures take too long, and plays the next time', async () => {
    const { unmount } = render(<Opening />);
    await wait(4000);
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
    unmount();
    render(<Opening />);
    expect(screen.queryByTestId('opening')).not.toBeNull();
  });

  it('ends at a tap', async () => {
    render(<Opening />);
    fireEvent.click(screen.getByLabelText('Skip the opening'));
    await wait(500);
    expect(screen.queryByTestId('opening')).toBeNull();
  });

  it('plays again only the next day', async () => {
    const { unmount } = render(<Opening />);
    fireEvent.click(screen.getByLabelText('Skip the opening'));
    unmount();
    const again = render(<Opening />);
    expect(screen.queryByTestId('opening')).toBeNull();
    again.unmount();
    await wait(24 * 60 * 60 * 1000);
    render(<Opening />);
    expect(screen.queryByTestId('opening')).not.toBeNull();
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
