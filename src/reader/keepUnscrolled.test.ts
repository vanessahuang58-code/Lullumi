import { describe, expect, it } from '@jest/globals';

import { keepUnscrolled } from './keepUnscrolled.web';

describe('keepUnscrolled (web)', () => {
  it('undoes a scroll of the pager frame, until it lets go', () => {
    const frame = document.createElement('div');
    const letGo = keepUnscrolled(frame);

    frame.scrollLeft = 38;
    frame.scrollTop = 12;
    frame.dispatchEvent(new Event('scroll'));
    expect(frame.scrollLeft).toBe(0);
    expect(frame.scrollTop).toBe(0);

    letGo?.();
    frame.scrollLeft = 38;
    frame.dispatchEvent(new Event('scroll'));
    expect(frame.scrollLeft).toBe(38);
  });

  it('does nothing without a frame', () => {
    expect(keepUnscrolled(null)).toBeUndefined();
  });
});
