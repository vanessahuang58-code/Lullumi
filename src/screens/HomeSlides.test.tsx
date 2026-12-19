import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { HomeSlides, slides } from './HomeSlides';

function renderSlides() {
  render(
    <ThemeRoot>
      <HomeSlides />
    </ThemeRoot>,
  );
}

describe('HomeSlides', () => {
  it('has eight different pictures and opens on the first', () => {
    expect(new Set(slides.map((slide) => slide.label)).size).toBe(8);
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
