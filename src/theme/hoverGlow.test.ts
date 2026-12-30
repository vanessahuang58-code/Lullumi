import { describe, expect, it } from '@jest/globals';

import { glowHere, ownGlow } from '@/ui/glowMarks';

import { hoverGlowCss } from './hoverGlow';

describe('hoverGlowCss', () => {
  it('lights things only where a mouse can point, so no glow sticks after a tap', () => {
    expect(hoverGlowCss.startsWith('@media (hover:hover){')).toBe(true);
    const still = hoverGlowCss.split('@media (prefers-reduced-motion:reduce)')[1];
    expect(still).not.toContain('filter');
  });

  it('looks for the marks that views carry', () => {
    const names = [ownGlow, glowHere].flatMap((mark) => Object.keys(Object.values(mark)[0]));
    expect(names).toHaveLength(2);
    for (const name of names) {
      const attribute = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
      expect(hoverGlowCss).toContain(`[data-${attribute}]`);
    }
  });

  it('closes every block, so the styles after it still count', () => {
    const count = (mark: string) => hoverGlowCss.split(mark).length;
    expect(count('{')).toBe(count('}'));
    expect(count('(')).toBe(count(')'));
  });
});
