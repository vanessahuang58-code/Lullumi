import { describe, expect, it } from '@jest/globals';

import { hoverGlowCss } from './hoverGlow';

describe('hoverGlowCss', () => {
  it('lights things only where a mouse can point, so no glow sticks after a tap', () => {
    expect(hoverGlowCss.startsWith('@media (hover:hover){')).toBe(true);
    const still = hoverGlowCss.split('@media (prefers-reduced-motion:reduce)')[1];
    expect(still).not.toContain('filter');
  });

  it('closes every block, so the styles after it still count', () => {
    const count = (mark: string) => hoverGlowCss.split(mark).length;
    expect(count('{')).toBe(count('}'));
    expect(count('(')).toBe(count(')'));
  });
});
