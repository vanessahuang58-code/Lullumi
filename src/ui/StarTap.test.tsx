import { expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { StarTap } from './StarTap.web';

it('brings every caught star back for another go', () => {
  render(<StarTap text="Opening the book…" />);
  const stars = screen.getAllByRole<HTMLInputElement>('checkbox');
  stars.forEach((star) => fireEvent.click(star));
  expect(stars.every((star) => star.checked)).toBe(true);
  // Hidden by the styles until every star is caught.
  fireEvent.click(screen.getByText('Again!'));
  expect(stars.some((star) => star.checked)).toBe(false);
});
