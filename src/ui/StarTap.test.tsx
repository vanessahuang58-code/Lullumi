import { expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { StarTap } from './StarTap.web';

it('brings every caught star back for another go', () => {
  render(<StarTap text="Opening the book…" />);
  const stars = screen.getAllByRole<HTMLInputElement>('checkbox');
  stars.forEach((star) => fireEvent.click(star));
  expect(stars.every((star) => star.checked)).toBe(true);
  // The styles hide it until the last round is won: see e2e/starGame.spec.ts.
  fireEvent.click(screen.getByText('Again!'));
  expect(stars.some((star) => star.checked)).toBe(false);
});

it('goes on with the caught stars when another game takes its place', () => {
  const { rerender } = render(<StarTap key="page" text="Opening the book…" />);
  fireEvent.click(screen.getAllByRole('checkbox')[2]!);
  rerender(<StarTap key="app" text="Opening the book…" />);
  const caught = () =>
    screen.getAllByRole<HTMLInputElement>('checkbox').flatMap((star, n) => (star.checked ? n : []));
  expect(caught()).toEqual([2]);
});
