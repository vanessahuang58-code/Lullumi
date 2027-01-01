import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { HomeSlides, slides } from './HomeSlides';

function renderSlides() {
  render(
    <ThemeRoot>
      <HomeSlides />
    </ThemeRoot>,
  );
}

const loaded = () =>
  slides.filter(({ label }) => screen.queryByRole('img', { name: label, hidden: true })).length;
const wait = (ms: number) => act(() => jest.advanceTimersByTime(ms));

describe('HomeSlides', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('moves on by itself, loading each picture one turn early, and holds while paused', () => {
    jest.useFakeTimers();
    renderSlides();
    expect(loaded()).toBe(2);
    // The opening film can't play here, so the next slide comes once it has had its time.
    wait(12_000);
    expect(loaded()).toBe(3);
    fireEvent.click(screen.getByRole('button', { name: 'Pause the pictures' }));
    wait(30_000);
    expect(loaded()).toBe(3);
    fireEvent.click(screen.getByRole('button', { name: 'Next picture' }));
    expect(loaded()).toBe(4);
  });

  it('moves on when its film ends, and only for the film that shows', () => {
    renderSlides();
    const [builder, wand] = document.querySelectorAll('video');
    fireEvent.ended(wand);
    expect(loaded()).toBe(2);
    fireEvent.ended(builder);
    expect(loaded()).toBe(3);
  });

  it('describes every picture differently and opens on the first', () => {
    expect(new Set(slides.map((slide) => slide.label)).size).toBe(slides.length);
    renderSlides();
    expect(screen.getByRole('img', { name: slides[0].label })).toBeTruthy();
  });

  it('lets a grown-up pause and play the pictures', () => {
    renderSlides();
    fireEvent.click(screen.getByRole('button', { name: 'Pause the pictures' }));
    fireEvent.click(screen.getByRole('button', { name: 'Play the pictures' }));
    expect(screen.getByRole('button', { name: 'Pause the pictures' })).toBeTruthy();
  });
});
