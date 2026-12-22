import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { ClickStars } from './ClickStars.web';

describe('ClickStars', () => {
  it('showers stars on a click, but not on a keyboard press, and tidies up', () => {
    const animate = jest.fn(() => ({ onfinish: null }) as unknown as Animation);
    HTMLElement.prototype.animate = animate as typeof HTMLElement.prototype.animate;
    const { unmount } = render(<ClickStars />);
    const sky = screen.getByTestId('click-stars');

    fireEvent.click(document.body, { detail: 0 });
    expect(sky.childElementCount).toBe(0);

    fireEvent.click(document.body, { detail: 1, clientX: 40, clientY: 50 });
    expect(sky.childElementCount).toBeGreaterThan(5);

    // Fast clicking stops adding once enough are in the air.
    for (let i = 0; i < 30; i++) fireEvent.click(document.body, { detail: 1 });
    expect(sky.childElementCount).toBeLessThan(70);

    unmount();
    expect(screen.queryByTestId('click-stars')).toBeNull();
  });
});
