import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { WhyBirthday, whyBirthday } from './WhyBirthday';

describe('WhyBirthday', () => {
  it('opens and closes the explanation', () => {
    render(
      <ThemeRoot>
        <WhyBirthday />
      </ThemeRoot>,
    );
    expect(screen.queryByText(whyBirthday[1])).toBeNull();
    fireEvent.click(screen.getByText('ⓘ Why we ask for birth month and year'));
    for (const line of whyBirthday) expect(screen.getByText(line)).toBeTruthy();
    fireEvent.click(screen.getByText('ⓘ Why we ask for birth month and year'));
    expect(screen.queryByText(whyBirthday[1])).toBeNull();
  });
});
