import { expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { StarTap } from './StarTap.web';

it('brings every caught star back for another go', () => {
  render(<StarTap text="Opening the book…" />);
  const stars = screen.getAllByRole<HTMLInputElement>('checkbox');
  stars.forEach((star) => fireEvent.click(star));
  expect(stars.every((star) => star.checked)).toBe(true);
  // The styles hide it until the last round is won: see e2e/offline.spec.ts.
  fireEvent.click(screen.getByText('Again!'));
  expect(stars.some((star) => star.checked)).toBe(false);
});
